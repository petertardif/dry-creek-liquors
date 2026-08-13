"use client";

import Image from "next/image";
import { useId, useState } from "react";

import type { SiteSettings } from "@/sanity/types";

type Status = { state: "idle" | "sending" | "ok" | "error"; message?: string };

export function SignupBand({ settings }: { settings: SiteSettings }) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function handleSubmit(formEvent: React.FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    if (status.state === "sending") return;

    setStatus({ state: "sending" });

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus({
          state: "error",
          message: payload.message ?? "That didn't go through. Please try again.",
        });
        return;
      }

      setStatus({ state: "ok", message: payload.message ?? "You're on the list." });
      setEmail("");
    } catch {
      setStatus({
        state: "error",
        message: "Couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  return (
    <section
      id="signup"
      aria-labelledby="signup-heading"
      className="scroll-mt-4 bg-cream px-5 py-14 text-center sm:px-8 lg:px-12 lg:py-16"
    >
      <h2
        id="signup-heading"
        className="display mx-auto max-w-[560px] text-[clamp(1.375rem,3.4vw,28px)] uppercase text-espresso"
      >
        {settings.signupHeading}
      </h2>
      <p className="mx-auto mt-3 max-w-[520px] text-[15px] text-mud">{settings.signupBody}</p>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-6 flex max-w-[440px] flex-col justify-center gap-2.5 sm:flex-row sm:max-w-none"
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@email.com"
          value={email}
          onChange={(changeEvent) => setEmail(changeEvent.target.value)}
          aria-describedby={status.message ? `${inputId}-status` : undefined}
          aria-invalid={status.state === "error" || undefined}
          className="w-full rounded-[2px] border border-oat bg-paper px-4 py-3.5 text-left text-[14px] text-espresso placeholder:text-mud-dim sm:w-[280px] sm:flex-none"
        />
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="chrome rounded-[2px] bg-ink px-6 py-3.5 text-[13.5px] font-bold uppercase text-gold disabled:opacity-60"
        >
          {status.state === "sending" ? "Signing up…" : "Sign me up"}
        </button>
      </form>

      {/* aria-live so the result is announced without moving focus. */}
      <p
        id={`${inputId}-status`}
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-[1.25rem] text-[13.5px] ${
          status.state === "error" ? "text-[#9d3b23]" : "text-mud"
        }`}
      >
        {status.message ?? ""}
      </p>

      <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[color:rgba(34,26,16,0.12)] bg-paper py-2 pl-2.5 pr-5">
        <Image
          src="/assets/logo-shield-gold.png"
          alt=""
          width={30}
          height={30}
          className="h-[30px] w-[30px] object-contain"
        />
        <span className="text-left text-[13.5px] font-semibold text-espresso">
          {settings.rewardsBlurb}
        </span>
      </div>
    </section>
  );
}
