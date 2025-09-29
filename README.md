# Grithaus Instant Marketing — MVP

A minimal Next.js app that lets users type their need, asks smart follow-ups, estimates a ballpark cost, and shows 2–3 matched vendors from a pool.

## Features
- Prompt box: “Describe what you need”
- Auto-categorization (print, video, social, brand, paid media, PR, general)
- Ballpark cost ranges (AED)
- Vendor recommendations (from `/app/data/vendors.json`)
- Email CTA to connect

## Quick Start (Vercel)
1. **Download** this folder as a zip and unzip.
2. `npm install`
3. `npm run dev` → open http://localhost:3000
4. Push to GitHub and **Import to Vercel** for one-click deploy.

## Customize
- Edit vendor pool: `/app/data/vendors.json`
- Edit price ranges: `/app/api/match/route.ts` (`estimateRange`)
- Edit categorization rules: `/app/api/match/route.ts` (`categorize`)

## Optional: OpenAI for smarter parsing
If you want AI to parse briefs and generate questions dynamically, add an API route that calls OpenAI and set `OPENAI_API_KEY` in `.env`.

## Roadmap
- Auth + dashboards for clients/vendors
- Vendor onboarding form → Airtable or DB
- Real-time chat & proposals
- Payments (Stripe) & escrow
- Ratings/reviews, SLAs, dispute policy

---

© Grithaus FZCO — prototype for internal use.
