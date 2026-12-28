# ChessForge V26 — Development build report

**Baseline:** V25 (confirmed latest working copy)  
**Build:** V26 development  
**Date:** 2026-12-29  
**Release state:** IN DEVELOPMENT — not device-verified

## Implemented in this build

1. Added puzzle storage selection with IndexedDB primary, OPFS JSONL fallback, bounded LocalStorage fallback and temporary memory fallback.
2. Preserved IndexedDB database `chessforge-puzzle-library`, store `puzzles`, keyPath `id`, `rating` index, multiEntry `themes` index and version 2. No delete/reset operation or destructive migration was introduced.
3. Added generic puzzle write, count, random-filter and adaptive-selection paths for the storage backends.
4. Corrected random library selection so rating and theme filters intersect rather than allowing one filter to be ignored.
5. Kept duplicate IDs unique in the active storage map; the latest imported row replaces the previous row. OPFS stores append-only rows and reconstructs latest-record-wins state at startup.
6. Added full UCI-line validation during normalization when the chess rules library is loaded; puzzle loading still validates again before play.
7. Updated import completion messaging to report valid rows, invalid rows, unique stored puzzle count, selected backend and any persistence warning.
8. Restored the exact 12 supplied PNG chess pieces from `pics.zip` into local assets and embedded image data. All 12 local files match the original archive byte-for-byte. Removed the extra black-only recolouring filter.
9. Updated PWA name and service-worker cache to V26.

## Tests completed

| Test | Result |
|---|---|
| Inline JavaScript `node --check` | PASS |
| V26 storage fallback VM regression | 12 assertions PASS |
| V26 JSON / JSONL / CSV importer VM regression | 11 assertions PASS |
| V25 compatibility regression | 10 assertions PASS |
| V24 compatibility regression | 12 assertions PASS |
| V23 adaptive learning regression | 8 assertions PASS |
| Official piece archive byte comparison | 12 / 12 PASS |
| Service worker syntax | PASS |
| PWA manifest JSON parse | PASS |
| ZIP integrity | PASS |

## Not completed / not verified

- Chromium headless runtime attempt timed out (exit 124); no browser DOM/runtime pass is claimed.
- Android 15 / Realme touch and drag tests not performed.
- Real IndexedDB import, cancellation, quota, persistence and restart tests not performed in a browser.
- OPFS browser restart and error recovery not tested in a real browser.
- Large dataset import throughput, memory pressure and storage quota not benchmarked.
- Full Lichess corpus validation (malformed FEN, illegal moves, duplicates and unsuitable positions) not performed.
- Import resume/checksum support not implemented.
- Existing user profile, puzzle history and review schedule have not yet been verified on an actual installed V25 profile, though no data key or IndexedDB store was intentionally deleted or reset.

## Important storage caveat

IndexedDB remains the only backend intended for large multi-million-row puzzle libraries in this build. OPFS is a fallback that reconstructs its latest-record map in memory; it is not yet a production-scale substitute for IndexedDB. LocalStorage and memory modes are bounded and must not be represented as durable full-library storage.

## Milestone estimate

- V25 foundation: 85% (estimated)
- V26 puzzle engine: 72% (estimated)
- V26 storage reliability: 55% (estimated)
- V26 import quality: 65% (estimated)
- V26 browser/device QA: 10% (estimated)

V26 remains open until browser runtime, large import and Android acceptance gates pass. Do not advance to V27 yet.


## V26.1 user-reported puzzle library issue — patch

A user-reported fallback message showed “No imported puzzle matched the selected filters” wrapped as a local-storage failure. Inspection found two code-level issues: the no-match path reused the storage-error wording, and IndexedDB theme lookup used an exact-case index key despite the shared matching predicate being case-insensitive.

Patched in V26.1:
- No-match, empty active library and storage failure now produce distinct diagnostics.
- The no-match message reports the active library count and selected filters.
- Theme filtering is consistently case-insensitive in IndexedDB and fallback modes.
- Storage status reports backend and imported puzzle count; origin-wide quota is labelled separately.
- IndexedDB schema and data remain untouched; no delete/reset/migration.
- Service-worker cache version bumped to `chessforge-v26-1`.

Additional regression results: filter/diagnostics 8 passed; storage 12 passed; importer 11 passed; V25 10 passed; V24 12 passed; V23 8 passed. Browser runtime and physical Android tests remain outstanding.
