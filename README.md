# Complejo El Alto

[Visit the site](https://www.complejoelalto.com.ar) · [Project details](https://leandrotrabucco.me/en/projects/el-alto)

At JLRT Software we redesigned the logo, visual identity and website for Complejo El Alto, a family-run resort in Tanti, Córdoba, Argentina. The owners update listings for 12 cabins, along with photos and seasonal rates, in Sanity. They take reservations over WhatsApp.

<p>
  <img src="public/screenshots/el-alto-1.jpg" width="49%" alt="Homepage hero">
  <img src="public/screenshots/el-alto-2.jpg" width="49%" alt="Booking inquiry with dates and guest count">
  <img src="public/screenshots/el-alto-3.jpg" width="49%" alt="Units page">
  <img src="public/screenshots/el-alto-4.jpg" width="49%" alt="Prices page">
</p>

## What changed for guests

The owners estimated that 80% of WhatsApp inquiries started with just “Hola”. Before they could quote a price, they had to ask when the guests were coming and how many people were staying.

Now guests can pick dates and a guest count right on the homepage. The site checks the dates and opens WhatsApp with a message they can review and send. Guests who are still deciding can start with a simple greeting.

## One bug I caught

With the check-in field empty, guests could set check-out to today or even yesterday and still open WhatsApp. I fixed the validation and added three Playwright tests. Yesterday and today should show an error. Tomorrow should still open WhatsApp, even if the guest hasn’t chosen a check-in date.

[Bug report #21](https://github.com/LeoCba07/el-alto-website/issues/21) · [Fix #24](https://github.com/LeoCba07/el-alto-website/pull/24) · [Three regression tests](https://github.com/LeoCba07/el-alto-website/blob/dac9a6cd97b6b0b8f6bdf99aefc8cb5995b6ff3f/e2e/home-widget.spec.ts#L97-L143)

## How it works

**Inquiries**

```mermaid
flowchart LR
  guest([Guest]) --> chat[Chat assistant] & form[Contact form] & widget[Inquiry widget] & fab[Floating WhatsApp button]
  chat & form --> full["Pre-written inquiry<br/>with dates and guests"]
  widget -->|both dates| full
  widget -->|future check-out only| partial["Inquiry with check-out"]
  widget -->|no dates| generic[Generic greeting]
  fab --> generic
  full & partial & generic --> wa[WhatsApp] --> owner([Owner])
```

**Content**

```mermaid
flowchart LR
  owner([Owner]) -->|prices, units, photos, FAQs| studio["Sanity Studio (/studio)"]
  studio --> content[(Sanity content)]
  content -->|public CDN reads| site[Next.js on Vercel]
  site -.->|conversion events| ga[Google Analytics 4]
```

## Design decisions

- **Reservations stay on WhatsApp.** The owners already confirm availability there. We kept that conversation and left payments and guest accounts out of the site.
- **Rates have their own page.** It was the most visited page on the old site. The owners can update seasonal rates in Sanity, and the chat assistant uses the same data as the prices and cabin pages.
- **The assistant uses quick replies.** Visitors can ask common questions and prepare an inquiry without typing out their travel plans twice.
- **The layout accounts for mobile browser controls.** The hero fits the visible part of the screen. We checked it in Safari on iOS and Chrome on Android.
- **Search engines get the content in HTML.** Next.js renders unit details and FAQs on the server, including collapsed sections. The site also provides `LodgingBusiness` and `VideoObject` structured data and an `llms.txt` file.
- **Analytics track the handoff.** Google Analytics 4 records `whatsapp_click`, `chatbot_open`, `chatbot_option` and `video_play`. A WhatsApp click tells us someone opened the conversation. Only the owners can confirm a booking.

## Tech Stack

Next.js 16 · TypeScript · Tailwind CSS 4 · Sanity · Vercel · Google Analytics 4 · Playwright

## Setup

```bash
git clone https://github.com/LeoCba07/el-alto-website.git
cd el-alto-website
npm install
```

Create `.env.local` with your project settings.

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Optional: password-protect /studio with basic auth (skipped when unset)
STUDIO_USER=
STUDIO_PASS=

# Only for the scripts below: a Sanity token with write access
SANITY_API_TOKEN=
```

Start the development server.

```bash
npm run dev
```

## Deploys

`main` deploys straight to production on Vercel. Work goes on a branch, which gets a Vercel preview, and reaches `main` only once it has been reviewed. Every PR also runs lint, a typecheck and a production build ([`ci.yml`](.github/workflows/ci.yml)), plus the Playwright tests in Chromium, Firefox and WebKit ([`playwright.yml`](.github/workflows/playwright.yml)).

## Testing

Playwright runs against a production build of each pull request in Chromium, Firefox and WebKit. Dates are relative to the day the tests run.

- [Smoke tests](e2e/smoke.spec.ts) check the response and heading on each public page.
- [Contact form tests](e2e/contacto.spec.ts) check date validation and the prepared WhatsApp message without sending it.
- [Homepage widget tests](e2e/home-widget.spec.ts) cover complete dates, partial dates, invalid stays and the generic greeting.

```bash
npx playwright test          # all browsers
npx playwright test --ui     # interactive mode
```

## Structure

```
src/
├── app/        # Pages (App Router)
├── components/ # React components
└── sanity/     # Schemas & queries
e2e/            # Playwright end-to-end tests
scripts/        # One-off Sanity seed & migration scripts
docs/           # Session logs: what changed, why, and what's left
```

## Scripts

Use the seed scripts to populate a Sanity dataset.

```bash
npm run seed:servicios                                # featured services
npx tsx scripts/seed-unidades-destacadas.ts           # featured units
```

These migrations have already run in production. The original command was `node --env-file=.env.local scripts/<name>.mjs`.

- `migrate-cabana-to-unidad.mjs` — renamed the `cabana` document type to `unidad`
- `migrate-chatbot-cabanas-to-unidades.mjs` — updated chatbot keys to match
- `fix-chatbot-response-text.mjs` — fixed chatbot texts still mentioning "cabañas"

The scripts require a short-lived `SANITY_API_TOKEN` with write access.

## CMS Content

The owners use Sanity Studio (`/studio`) to manage the following content.

- Unit types, descriptions and photos
- Pricing by season
- Homepage hero, featured units, services and YouTube videos
- FAQs and chatbot answers
- Testimonials
- Contact info, hours and social links

---

The code is © [LeoCba07](https://github.com/LeoCba07). All rights reserved. This repository is shared as a portfolio piece.
The name, content, photos and branding belong to Complejo El Alto.
