# Asphalt Calculator

Free asphalt calculator for driveway, parking lot, and small paving project estimates.

**Live site:** https://www.asphaltprice.com

## What it does

- Estimates asphalt tonnage
- Estimates material cost
- Supports region-based pricing
- Works on desktop and mobile

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Notes

This project is focused on quick, practical cost estimates for homeowners, contractors, and property managers.

## Google Analytics setup

Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` in Cloudflare Workers Builds only for the approved web stream. The app queues one explicit `page_view` per page load or committed pathname change and sets `send_page_view: false` on every document. If the Google tag loads late, the app sends its buffered views using the consent in effect when the tag is ready.

Keep Enhanced Measurement off on that web stream. In particular, keep **Page changes based on browser history events** off, since that setting can emit its own pageviews independently of `send_page_view`. Remove any other pageview tag for this stream on this site. The app omits query strings and fragments from both analytics page URLs and referrers. It keeps only the origin of external referrers.
