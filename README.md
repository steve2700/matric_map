# Matric Map

Next.js 15 + TypeScript. Run: `pnpm install && pnpm dev`. Deploy: Vercel or any Node host (`pnpm build && pnpm start`).

## What works now
- APS calculator (NSC 1-7 scale, six subjects excluding Life Orientation, max 42), WhatsApp share, light/dark mode.
- Results-day guide at /matric-results, sitemap, robots, AdSense slot (off until `NEXT_PUBLIC_ADSENSE_ID` is set).

## Before launch
1. Set the real domain in `.env.local` (`NEXT_PUBLIC_SITE_URL`).
2. Confirm the results date with the Department of Basic Education and edit `src/lib/site.ts`.
3. Course matching is empty on purpose. Add rows to `src/data/programmes.ts` ONLY from an institution's official page (keep `sourceUrl` and `checkedOn`).

## Data plan (no public university APIs were found)
Universities publish requirements in prospectuses and programme pages. Start with a few institutions, copy requirements by hand into `programmes.ts`, and refresh each year. Ask institutions for a data feed or permission once you have traffic. Do not collect learners' exam numbers or ID numbers: individual results stay on the official channels.

## Money
Display ads (AdSense, after approval), affiliate links for study and funding products, sponsored listings clearly labelled, and later institution partnerships for applicant leads. Keep Buy Me a Coffee as a small extra.

## Added in v2
Funding check (/funding), rewrite options (/rewrite), final mark predictor, subject choice check, What-if sliders, and a share-card image at /api/card?aps=34.

## Not built yet (needs verified data or keys)
Per-university APS formulas (UCT, Wits), course matching data, school pass-rate pages (after results are published), maps (Places API key), AI helper (API key), affiliate links (after approvals).
