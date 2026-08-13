#!/usr/bin/env node
/**
 * Refresh the long-lived Instagram access token.
 *
 * Instagram long-lived tokens expire 60 days after they are issued, and a token
 * that has already expired cannot be refreshed — you have to redo the OAuth flow
 * by hand. So this must run at least once inside every 60-day window.
 *
 * Run it locally with the current token in .env.local:
 *   npm run instagram:refresh
 *
 * It prints a new token; paste that into .env.local AND into the hosting
 * provider's environment variables, then redeploy.
 *
 * If you would rather not diary this, move it to a monthly scheduled job that
 * writes the new value back via your host's API. Until then it is a manual task
 * with a hard deadline — see README.
 */

import { readFileSync } from "node:fs";

function tokenFromEnvFile() {
  try {
    const contents = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
    const match = contents.match(/^INSTAGRAM_ACCESS_TOKEN\s*=\s*(.+)$/m);
    return match?.[1]?.trim().replace(/^["']|["']$/g, "");
  } catch {
    return undefined;
  }
}

const token = process.env.INSTAGRAM_ACCESS_TOKEN ?? tokenFromEnvFile();

if (!token) {
  console.error(
    "No INSTAGRAM_ACCESS_TOKEN found in the environment or .env.local.\n" +
      "Set it first — see the Instagram section of the README.",
  );
  process.exit(1);
}

const url = new URL("https://graph.instagram.com/refresh_access_token");
url.searchParams.set("grant_type", "ig_refresh_token");
url.searchParams.set("access_token", token);

const response = await fetch(url);
const body = await response.json();

if (!response.ok) {
  console.error(`Refresh failed (HTTP ${response.status}):`);
  console.error(JSON.stringify(body, null, 2));
  console.error(
    "\nIf this says the token is expired or invalid, the 60-day window has closed.\n" +
      "You will need to re-authorize the app in the Meta developer console to get a new one.",
  );
  process.exit(1);
}

const days = Math.round((body.expires_in ?? 0) / 86400);
console.log("New long-lived token:\n");
console.log(body.access_token);
console.log(`\nValid for about ${days} days (until ${new Date(Date.now() + (body.expires_in ?? 0) * 1000).toDateString()}).`);
console.log("\nUpdate .env.local and your hosting provider's env vars, then redeploy.");
