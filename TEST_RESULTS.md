# Test results — tuna-bd (run #660, 2026-12-17)

Real runs on this VM, 2026-12-17 ~11:05 Asia/Dhaka.

## Unit tests
`node tests/run-tests.js` → **25/25 passed** (first run, no repairs).
Covers: 7 species / 6 facts / 8 quiz, answer ranges, clue integrity,
yellowfin incidental tag, search (thunnus=3, Bangla), filters (neritic=4,
oceanic=2), identify (yellowfin top, empty), changePct −3.71% for
15051→14493, kg→t, log validation (future/impossible/place/species/count),
quiz scoring, Bengali digits.

## Headless-Chromium smoke
`node tests/smoke.mjs` → **40/40 passed** (20 checks × 1280 px and 390 px, CDP, file://).
Covers: title, 6 tabs, 6 fact cards, no horizontal overflow (EN+BN), 7 species,
search thunnus=3, incidental filter=1, identify empty + yellowfin, catch −3.71%,
kg→t, empty log rejected, log stats, 32 quiz options, quiz 1/8, Bangla toggle +
Bengali digits (১১৮,৮১৩), 0 page errors, 0 network requests.
