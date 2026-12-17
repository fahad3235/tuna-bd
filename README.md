# Tuna BD — টুনা

Offline bilingual (EN/বাংলা) field guide to the tunas of Bangladesh's Bay of Bengal.
Muse Project Factory Ω, run #660 (2026-12-17, 11:00 slot).

**Live:** https://fahad3235.github.io/tuna-bd/ · **Repo:** https://github.com/fahad3235/tuna-bd

## Problem
Bangladesh joined the Indian Ocean Tuna Commission in 2018 and holds sovereign
rights over 118,813 km² of the Bay of Bengal, yet has no dedicated tuna fishery —
tuna arrives mainly as bycatch, and public, source-labelled, Bangla-friendly
information about which species occur and what the statistics actually say is scarce.

## Features
- **Overview** — 6 source-labelled fact cards (EEZ area, 710 km coastline, 6+1
  species, IOTC membership 2018, FY 2023–24 production 14,493 t, pelagic biomass
  estimate) plus an honest-picture panel: no dedicated tuna fishery/fleet.
- **Species guide** — 6 regularly fished tunas (frigate, bullet, kawakawa,
  longtail, skipjack, bigeye) + yellowfin clearly tagged *incidental*; EN/BN/
  scientific-name search and neritic/oceanic/incidental filter.
- **Identify** — 10-clue checker ranking likely matches, with a learning-aid disclaimer.
- **Catch trend** — year-on-year % calculator prefilled with the reported
  15,051 t → 14,493 t (−3.71%), plus kg→tonnes converter, with input validation.
- **Landing log** — localStorage-only log (date/place/species/count), future and
  impossible-date rejection, delete, strict JSON export/import, typed-DELETE erase.
- **Quiz** — 8 bilingual MCQs with persisted best score.
- EN/বাংলা toggle persisted, Bengali digits, responsive (verified 390 px), zero network requests.

## Stack
Vanilla HTML/CSS/JS. No dependencies, no build step, no secrets, no tracking.

## Prerequisites / install / dev
Any modern browser. Clone and open `index.html`, or serve statically:
`python3 -m http.server 8000` then visit `http://localhost:8000`.

## Environment
None. No env vars, no API keys.

## Testing
- `node tests/run-tests.js` — 25/25 unit tests (data counts, search/filter,
  identify, −3.71% trend math, log validation incl. future/impossible dates,
  quiz scoring, Bengali digits).
- `node tests/smoke.mjs` — 40/40 headless-Chromium checks (20 × 1280 px and
  390 px, CDP over `file://`): tabs, cards, search, identify, calculator, log,
  quiz, Bangla toggle/digits, no overflow, 0 page errors, 0 network requests.
See `TEST_RESULTS.md`.

## Deployment
GitHub Pages from `main` root (static). Any static host works.

## Limitations
- Educational guide, not a scientific identification key or fisheries advice.
- Statistics are as reported by IOTC Bangladesh National Reports (2020/2024/2025)
  and New Age reporting of fisheries statistics, checked 2026-12-17; figures
  will age. No prices, buyers, or contact numbers are shown.
- Landing log never leaves the device; clearing browser storage deletes it.

## Status
PUBLISHED_AND_VERIFIED (see ledger run #660).
