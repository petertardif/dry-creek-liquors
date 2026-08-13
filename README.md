# Dry Creek Liquors

A new website for the neighborhood liquor store that's been on South University Blvd since 1986.

It's built to do the two things a store like this actually needs from a website: help people find
you, and give them a reason to stop in. Someone searching "liquor store near me" gets your hours,
your address, and one tap to directions. Someone who already knows you gets to see what landed on
the shelf this week and what's pouring at the next tasting.

Everything on it is yours to change without calling a developer.

---

## What's on the homepage

**A storefront hero** with your hours, address, and a directions button that opens straight into
Maps.

**Five shelves** — Wine, Spirits & Bourbon, Beer & Kegs, Non-Alcoholic, and Vape — each with its
own photo.

**New arrivals & restocks.** Four bottles with a short note each. This is the part worth updating
weekly; it's the reason people come back to the site.

**Your Instagram**, pulled in live so the homepage refreshes itself every time you post.

**Cocktail of the month and upcoming tastings.** Past events drop off on their own, so the
calendar never looks abandoned.

**An email signup** for restock alerts, wired to Mailchimp.

The site is fast, works properly on phones, and tells Google exactly what kind of business you are
and when you're open — which is what gets you into the map results.

It's a brochure site, not a store. There's no cart or checkout anywhere, by design.

---

## Changing your own content

Go to **`/studio`** on your site and sign in. You'll find:

| Section | What you can change |
| --- | --- |
| **Site settings** | The gold banner at the top, hero headline and photo, opening hours, signup wording |
| **New arrivals** | The four bottles on the homepage — name, note, photo |
| **Events** | Tastings and in-store events. Past ones disappear automatically |
| **Cocktail of the month** | Publish a new one and it takes over the homepage |
| **Categories** | The five shelf tiles and their photos |

Changes appear on the site within about five minutes. Nothing you do in there can break the
page — if a section is left empty, the site quietly falls back to what's there now.

One thing to know: the store's **name, address, phone number, and regular hours** live in the code
rather than the studio. That's deliberate. Google cross-checks those against your Google Business
Profile, and if the two drift apart it costs you search ranking. Ask your developer to change them
so they get updated in both places at once.

---

## For developers

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Sanity · Mailchimp · Instagram Graph API

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. **No environment variables needed to start** — every CMS-backed
section falls back to real content, so a fresh clone renders the finished homepage. The
integrations light up as you configure them.

| Command | |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run instagram:refresh` | Renew the Instagram token — see below |
| `npm run favicons` | Rebuild the favicon set from the logo |

### Where things live

```
src/app/(site)/          the public site
src/app/studio/          Sanity Studio, mounted at /studio
src/components/          one component per homepage section
src/lib/site.ts          name, address, phone, hours → feeds the LocalBusiness JSON-LD
src/sanity/schemaTypes/  what the owner sees in the studio
src/sanity/fallbacks.ts  content shown when Sanity is unset or unreachable
```

Every CMS read goes through `query()` in `src/sanity/client.ts`, which falls back when Sanity
isn't configured, the request fails, or the result is empty. A CMS outage degrades to
stale-but-correct, never to a blank page.

---

## Connecting the services

### Sanity

1. Create a project at <https://sanity.io/manage>. The free tier covers a site this size
   comfortably.
2. Copy `.env.local.example` to `.env.local` and set:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
3. Add `http://localhost:3000` and the production domain under **API → CORS origins**.
4. Visit `/studio`, sign in, and create the **Site settings** document first.

The studio is mounted inside this app, so there's only one thing to deploy and one URL to
bookmark. It's `noindex` and excluded in `robots.ts`.

### Mailchimp

```
MAILCHIMP_API_KEY=abc123...-us21
MAILCHIMP_AUDIENCE_ID=a1b2c3d4e5
```

The `-us21` suffix on the key is the datacenter and is parsed out automatically. The key is read
only inside `src/app/api/subscribe/route.ts` and never reaches the browser.

Signups use **double opt-in** — Mailchimp sends a confirmation email before adding anyone. Set
`MAILCHIMP_DOUBLE_OPT_IN=false` for single opt-in, after checking the audience's compliance
settings agree.

Email only. Text-message alerts would need an SMS provider plus A2P 10DLC carrier registration,
which is a multi-week filing the business has to make itself.

### Instagram — not connected yet

The feed is waiting on access to the store's Instagram business account. Until a token exists the
grid shows a "follow us on Instagram" card instead, which is fine to launch with, and the server
logs `[instagram] INSTAGRAM_ACCESS_TOKEN is not set`.

<details>
<summary><strong>Full setup walkthrough</strong> — for when the account is available</summary>

The grid reads the six most recent posts from `graph.instagram.com/me/media` via the
[Instagram API with Instagram Login](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/).
Implementation is `src/lib/instagram.ts`.

**Before you start.** The Instagram account must be **Business or Creator** — personal accounts
can't use this API. Switch it in the app under Settings → Account type and tools, before
authorizing. No Facebook Page is needed; ignore any guide that says otherwise, as that's the older
Facebook Login flow.

**1. Create a Meta app** at [developers.facebook.com](https://developers.facebook.com) → My Apps →
Create App. For the use case pick **"Manage messages and content on Instagram."**

Not the oEmbed option — oEmbed returns embed HTML for one post at a time and can't list an
account's recent media, which is what the grid needs.

**2. Request one permission: `instagram_business_basic`.** Skip
`instagram_business_content_publish`, `instagram_business_manage_messages`, and
`instagram_business_manage_comments`. The site never writes to Instagram, and every extra
permission widens what App Review scrutinizes.

(Older guides mention a bare `business_basic` scope — that name was deprecated in January 2025.)

**3. Set up Instagram Login** and add an OAuth redirect URI. It must be HTTPS and match exactly
what you send next. It doesn't need to serve a real page; you only read the `?code=` parameter off
the URL it lands on.

**4. Get a long-lived token.** Check the dashboard's Instagram API-setup section first — it can
generate one directly and skip the OAuth flow entirely. Meta renames these panels often, so look
for "Generate access token" or "Add account."

Otherwise, three hops:

```
https://www.instagram.com/oauth/authorize
  ?client_id=<APP_ID>
  &redirect_uri=<REDIRECT_URI>
  &scope=instagram_business_basic
  &response_type=code
```

```bash
# code → short-lived token
curl -X POST https://api.instagram.com/oauth/access_token \
  -F client_id=<APP_ID> \
  -F client_secret=<APP_SECRET> \
  -F grant_type=authorization_code \
  -F redirect_uri=<REDIRECT_URI> \
  -F code=<CODE>

# short-lived → long-lived (60 days)
curl -G https://graph.instagram.com/access_token \
  -d grant_type=ig_exchange_token \
  -d client_secret=<APP_SECRET> \
  -d access_token=<SHORT_LIVED_TOKEN>
```

**5. Set `INSTAGRAM_ACCESS_TOKEN`** in `.env.local` and in the host's environment variables, then
redeploy.

**⚠️ The token expires every 60 days and an expired one can't be renewed** — you'd redo the whole
flow. Run `npm run instagram:refresh` inside each window; it prints a replacement to paste into
both places. Worth a calendar reminder or a scheduled job. This is the most likely reason the feed
goes quiet months from now.

| Symptom | Cause |
| --- | --- |
| `INSTAGRAM_ACCESS_TOKEN is not set` | No token configured |
| `OAuthException` code 190 | Token expired or revoked — redo step 4 |
| Authorization rejects the account | Still a Personal account |
| Empty `data`, no error | Token works; the account has no media |
| Images fail to load | Check `**.cdninstagram.com` in `next.config.ts` `remotePatterns` |

Nothing here can take the page down — every failure path returns an empty list and the fallback
card renders.

</details>

### Before going live

```
NEXT_PUBLIC_SITE_URL=https://therealdomain.com
```

Without it, canonical tags and `sitemap.xml` point at a preview URL.

---

## What's next

Honest list of what isn't finished:

- **The Instagram feed**, waiting on account access. Everything else is built.
- **A sharper hero photo.** The storefront shot is 640×640. It holds up on an ordinary monitor,
  where the slot is 686px wide, but on a phone or a Retina laptop the browser asks for roughly
  double that and it goes noticeably soft. A larger photo of the storefront — 1600px across or
  better — is the single biggest visual improvement available, and it drops straight into the
  studio under Site settings.
- **The inner pages.** Categories, Events, Recipes, Rewards, and Contact exist so no menu link
  leads nowhere, but only the homepage has been fully designed. Contact already carries the real
  address, phone, and hours.
- **No age gate.** A deliberate call — they cost search ranking and turn visitors away — but easy
  to add if you'd rather have one.
