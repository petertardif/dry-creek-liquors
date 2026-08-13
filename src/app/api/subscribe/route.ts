import { createHash } from "node:crypto";

import { NextResponse } from "next/server";

/**
 * Email signup → Mailchimp.
 *
 * Uses the REST API directly rather than @mailchimp/mailchimp_marketing: this is
 * one endpoint, and the SDK is a CommonJS package that pulls in a lot for very
 * little. The API key never leaves the server.
 *
 * Subscribers are created with status "pending", which triggers Mailchimp's
 * confirmation email — double opt-in. That is the defensible default for a
 * business collecting addresses from a public form, and it keeps the list clean
 * of typos and bots. To switch to single opt-in, set MAILCHIMP_DOUBLE_OPT_IN=false
 * and be sure the audience's compliance settings agree.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(status: number, message: string) {
  return NextResponse.json({ message }, { status });
}

export async function POST(request: Request) {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const listId = process.env.MAILCHIMP_AUDIENCE_ID;

  // The API key looks like "abc123...-us21"; the suffix is the datacenter and
  // is part of the hostname.
  const serverPrefix = apiKey?.split("-").pop();

  if (!apiKey || !listId || !serverPrefix) {
    console.error(
      "[subscribe] MAILCHIMP_API_KEY and MAILCHIMP_AUDIENCE_ID must both be set; refusing signup.",
    );
    return json(503, "Signups are temporarily unavailable. Please try again later.");
  }

  let email: unknown;
  try {
    ({ email } = (await request.json()) as { email?: unknown });
  } catch {
    return json(400, "Please enter a valid email address.");
  }

  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    return json(400, "Please enter a valid email address.");
  }

  const normalized = email.trim().toLowerCase();
  // Mailchimp addresses members by the MD5 of the lowercased email. Using PUT on
  // that path makes the request idempotent — resubmitting the same address
  // updates rather than erroring.
  const subscriberHash = createHash("md5").update(normalized).digest("hex");
  const doubleOptIn = process.env.MAILCHIMP_DOUBLE_OPT_IN !== "false";

  try {
    const response = await fetch(
      `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${listId}/members/${subscriberHash}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: normalized,
          // status_if_new only applies to addresses Mailchimp hasn't seen, so an
          // existing unsubscribed member is never silently resubscribed — doing
          // that would be a CAN-SPAM problem, not just a bug.
          status_if_new: doubleOptIn ? "pending" : "subscribed",
          tags: ["homepage-signup"],
        }),
      },
    );

    if (!response.ok) {
      const detail = (await response.json().catch(() => ({}))) as {
        title?: string;
        detail?: string;
      };

      // Mailchimp rejects addresses that previously unsubscribed or were flagged
      // for compliance. Only they can re-opt in, via the link in an old campaign.
      if (response.status === 400 && detail.title === "Member In Compliance State") {
        return json(
          400,
          "This address was unsubscribed previously. Reply to any past email from us to rejoin.",
        );
      }

      console.error(
        `[subscribe] Mailchimp ${response.status}: ${detail.title ?? ""} ${detail.detail ?? ""}`,
      );
      return json(502, "Something went wrong signing you up. Please try again.");
    }

    return NextResponse.json({
      message: doubleOptIn
        ? "Almost there — check your inbox for a confirmation email."
        : "You're on the list. Watch for restock alerts.",
    });
  } catch (error) {
    console.error("[subscribe] request to Mailchimp failed:", error);
    return json(502, "Something went wrong signing you up. Please try again.");
  }
}
