# WAYFARER

*Go beyond the expected.* A portfolio website for a fictional premium travel company, in French (default), English and Arabic (right-to-left).

## Run it

Requires Node.js 20.9 or later (developed on Node 26).

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Checks:

```bash
npx next typegen && npx tsc --noEmit
npm run lint
```

The site runs without any environment variables. In that case the inquiry form says that email delivery is not configured and does not report success.

## Environment variables

Copy `.env.example` to `.env.local` and restart the server.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key. Server only. |
| `RESEND_FROM_EMAIL` | Sender, for example `WAYFARER <inquiries@yourdomain.com>`. |
| `WAYFARER_INQUIRY_EMAIL` | Inbox that receives inquiries. |
| `NEXT_PUBLIC_SITE_URL` | Optional. Public URL used in canonical and Open Graph tags. Set before building. |

## Configure Resend

1. Create an account at [resend.com](https://resend.com).
2. **Verify a sending domain** (Domains → Add Domain) and add the DNS records Resend shows. Resend only sends from a verified domain.
   For a first test without a domain, set `RESEND_FROM_EMAIL=onboarding@resend.dev`. Resend then only delivers to the email address of your own Resend account, so `WAYFARER_INQUIRY_EMAIL` must be that address.
3. Create an API key (API Keys → Create).
4. Put the three values in `.env.local` (or in your host's environment settings), restart, and send a test inquiry.

If Resend rejects a message, the visitor sees an error and the server log shows the reason.

The inquiry email is written in English, with the package's English name and the visitor's site language. Replying to it replies to the visitor.

## Deployment

The site is hosted on Vercel at https://wayfarer-sable-phi.vercel.app, connected to the GitHub repository.

- Production deploys from the `main` branch: every push to `main` updates the live site. Other branches get preview deployments, which require a Vercel login.
- Environment variables are set in Vercel → Project → Settings → Environment Variables. `NEXT_PUBLIC_SITE_URL` is set for production; the three Resend variables are not set yet, so the live form reports that email is not configured.
- After changing an environment variable, redeploy for it to take effect.

## Structure

```
src/
  app/[locale]/        six pages, root layout, not-found, error
  app/api/inquiry/     Route Handler for the form
  components/          layout, navigation, home, experiences, destinations,
                       journal, contact, motion, ui
  content/             brand, navigation, images, packages/, journal/,
                       destinations, team, types
  i18n/                locale routing and message loading
  messages/            interface text: fr.json, en.json, ar.json
  lib/                 validation, rate limit, email/, metadata, image loader
  proxy.ts             locale redirects
```

## Editing content

- **Packages:** facts (price, days, group size, image) are in `content/packages/base.ts`; text is in `fr.ts`, `en.ts`, `ar.ts` beside it.
- **Articles:** `content/journal/`, same pattern.
- **Photographs:** `content/images.ts`, with alt text in three languages.
- **Contact details and social links:** `content/brand.ts`.

## Notes

- **Language:** URLs are prefixed (`/fr`, `/en`, `/ar`). New visitors get their browser's preferred language when it is French, English or Arabic, and French otherwise. A language chosen with the switcher is kept in the `NEXT_LOCALE` cookie for one year and takes precedence.
- **Theme:** follows the system by default. The header switch (inside the menu on narrow phones) saves a light or dark choice in the browser; switching back to match the system resumes following it. Theme-aware colours are in `app/globals.css`.
- **Images:** served by the Unsplash CDN through a custom `next/image` loader. Photographs are used under the [Unsplash License](https://unsplash.com/license).
- **Spam protection:** same-origin check, size limit, honeypot field, minimum fill time and an in-memory rate limit. The rate limit is per server instance and trusts `x-forwarded-for`, so a public deployment should sit behind a host that sets that header, ideally with a platform firewall rule.
- **UI primitives:** dialogs are shadcn-style wrappers around Radix Dialog, written by hand.
- **Deploys:** every push to `main` deploys to production on Vercel.

## Before any real-world use

All company details, people, prices and itineraries are fictional. Replace the contact details (`.example` address, fiction-reserved phone number) and the social links, which currently point to platform home pages. Have the French and Arabic copy proofread by native speakers.
