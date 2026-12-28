# ChessForge V25 — Piece refinement & IndexedDB fallback

## User-reported issues addressed
- Reduced chess piece artwork slightly further while retaining lift/drag behaviour.
- Re-rendered the six black sprites with a restrained charcoal gradient and dark outline while preserving the exact supplied silhouettes and transparent cut-outs.
- Fixed Find Puzzle so a browser IndexedDB backing-store failure no longer blocks training.

## Puzzle-library resilience
- IndexedDB open errors are captured with a useful diagnostic.
- The Find Puzzle action now falls back to the built-in validated starter set when local IndexedDB is unavailable, empty, or has no matching puzzle.
- The fallback clearly states that imported puzzles remain untouched and have not been deleted.
- Database version and object-store schema remain unchanged from V24. No automatic database deletion, reset, or migration is performed.
- Existing IndexedDB connections close on versionchange.

## Important limitation
A browser-level `Internal error opening backing store for indexedDB.open` can indicate a damaged or unavailable browser storage backend. The app cannot safely repair that browser-level store without risking imported data. V25 keeps training usable with built-in puzzles and reports the storage failure. If the issue persists, export/backup anything important before considering clearing site storage in Android browser settings.

## Validation
- JavaScript syntax check: pending build validation.
- Static regression checks: pending build validation.
- Browser IndexedDB runtime and Realme device testing: not performed in this environment.

# ChessForge V26 — Puzzle storage resilience (development build)

## Changes in this V26 working build
- Added a storage selection layer: IndexedDB remains primary; OPFS JSONL is the first fallback; bounded LocalStorage is next; temporary in-memory storage is last.
- Kept the existing IndexedDB database name, object store, keyPath, indexes and schema version 2. No database deletion, reset or automatic migration was added.
- Added fallback read/write/count/random-selection paths. Repeated puzzle IDs update the current record; OPFS replays append-only JSONL records into a latest-record-wins map on startup.
- Combined rating and theme filters in random selection so both constraints are applied together.
- Adaptive selection now works through the storage abstraction rather than requiring IndexedDB only. IndexedDB candidate scanning is bounded to 700 candidates.
- Puzzle import writes through the storage abstraction and reports the active storage backend and persistence warning.
- When chess.js is available, puzzle normalization validates the complete UCI move sequence before accepting a record. The puzzle loader still revalidates before play.
- Updated the service-worker cache name to `chessforge-v26` and the PWA display name to V26.
- Replaced the mismatched V25 piece sprites with the exact 12 PNG files from the user-supplied `pics.zip`; embedded data URIs and local asset files now match the supplied archive byte-for-byte.
- Removed the extra black-only CSS filter. Existing board sizing, piece DOM, and drag model were not intentionally changed.

## Automated checks run
- Inline JavaScript syntax check: PASS.
- V26 storage fallback regression: 12 assertions PASS (OPFS persistence/restart, duplicate replacement, combined filters, LocalStorage fallback, memory fallback).
- V26 importer regression: 10 assertions PASS (JSON array, JSONL, CSV, malformed row skipping, duplicate ID replacement and counts).
- V25 compatibility regression: 10 assertions PASS.
- V24 compatibility regression: 12 assertions PASS after aligning its historical piece-size assertion to the V25 baseline.
- V23 adaptive learning regression: 8 assertions PASS.
- Official piece asset byte comparison: 12/12 PASS.
- ZIP integrity: PASS.

## Known limitations / not yet verified
- Chromium headless startup timed out in this environment; browser runtime testing is NOT completed.
- Android 15 / Realme device touch and drag testing is NOT completed.
- Actual IndexedDB import/quota/restart testing in a browser is NOT completed.
- Large-corpus performance and memory use are NOT yet benchmarked.
- OPFS fallback currently reconstructs a latest-record map in memory when opening its JSONL file; it is a resilience path, not yet a production-scale substitute for IndexedDB for multi-million-row corpora.
- LocalStorage and memory fallbacks are deliberately bounded and must display persistence limitations; they are not suitable for the full Lichess corpus.
- Import resumability/checksums, corpus-wide legal-move audit, and full end-to-end puzzle progress QA remain outstanding.

V26 remains IN DEVELOPMENT. Do not mark the puzzle engine complete or advance to V27 until browser and Android QA plus large-import validation pass.


# ChessForge V26.1 — Puzzle filter and storage diagnostics patch

## User-reported issue
The puzzle screen reported “Local puzzle storage is unavailable (No imported puzzle matched the selected filters.)” even when the actual result was simply an empty match set. The status also showed a zero-count LocalStorage fallback while IndexedDB was failing to open.

## Changes
- Separated an empty active library, a valid library with no matching puzzle, and a genuine storage read failure.
- No-match feedback now reports the selected rating/theme filters and the number of imported puzzles stored, without labelling the library unavailable.
- Storage status now reports active backend, imported puzzle count, IndexedDB availability/error and origin-wide browser storage estimate as separate facts.
- Fixed case-sensitive IndexedDB theme lookup: selection now scans the rating index (when constrained) and applies the shared case-insensitive rating/theme predicate, so `Fork` and `fork` match consistently.
- Changed the IndexedDB rating cursor upper bound to an exclusive numeric bound, matching the selector’s `< hi` rule.
- Preserved the database name, store, indexes and version 2. No records are deleted, cleared or migrated.
- Bumped service-worker cache to `chessforge-v26-1` so updated app code is not masked by the prior V26 cache.

## Validation
- Inline JavaScript syntax: PASS.
- V26 storage regression: 12 passed.
- V26 importer regression: 11 passed.
- V26 filter/diagnostics regression: 8 passed.
- V25 compatibility regression: 10 passed.
- V24 compatibility regression: 12 passed.
- V23 adaptive learning regression: 8 passed.
- Browser/Android runtime: NOT RUN; this patch is not device-certified.


# ChessForge V27.1 — Dataset management tools (development)

## Changes
- Added a non-destructive dataset audit action in Puzzle Library & Filters.
- Audit reports total stored puzzles, valid records, invalid FENs, invalid complete move lines, records without themes, rating range, common themes and up to 20 flagged IDs.
- Audit yields periodically while scanning so the UI can update its progress message.
- Added JSONL backup export for the active puzzle store. Export does not mutate or delete stored records.
- Bumped service-worker cache to `chessforge-v27-1` and updated PWA display metadata.

## Validation
- Inline JavaScript syntax: PASS.
- V26 storage regression: 12 passed.
- V26 importer regression: 11 passed.
- V26 filter/diagnostics regression: 8 passed.
- V27 dataset tools regression: 7 passed.
- V25 compatibility: 10 passed.
- V24 compatibility: 12 passed.
- V23 adaptive learning: 8 passed.
- Total automated assertions across these suites: 68 passed.

## Limitations
- This milestone adds dataset audit and backup controls; it does not repair the user's reported browser IndexedDB backing-store issue.
- The audit currently loads the active library through the existing `puzzleStoreAll()` abstraction; very large multi-million-puzzle corpora still require streaming cursor-based audit/export before production-scale use.
- Browser runtime, Android device, large-corpus performance and real storage recovery tests remain outstanding.
- V27 remains a development build.

## V28.1 — Opening Academy first increment
- Added a legal-move opening practice board using the existing official piece assets and pointer drag system.
- Added White/Black side practice, automatic opponent move replay, retry-on-error, validated PGN line import, and repertoire JSON export of imported lines.
- Added QA coverage for board wiring, move validation, persistence compatibility, and import/export.
- This is a first increment, not a complete repertoire-tree system. Branch editing, variation-aware PGN ingestion, persistent performance analytics, and Android/browser runtime QA remain open.

## V29.1 — Endgame Lab first increment
- Added persistent endgame practice counters, move log, undo, hint tracking and per-topic self-reflection checklist.
- Preserved the shared chess board and official piece assets.
- Automated regression: 87 checks across V23–V29 suites; see V29_BUILD_REPORT.md.
- Browser/Android runtime validation remains outstanding. IndexedDB puzzle-library error remains deferred by request.


## V30.1 — Woodpecker Training increment

Dedicated Woodpecker view added with configurable starter-set rounds, legal move checking, retry/hint/skip controls, progress/accuracy, local round history and best time. See `V30_BUILD_REPORT.md`. Imported puzzle-library scheduling, engine sparring and real-device testing remain outstanding.

## V31.1 — Coach & Game Analytics
- Persist completed local Stockfish game-analysis summaries (bounded to 50), show them in the analysis view, and export them as JSON.
- Coach dashboard now reflects saved game report counts and latest estimated blunder/mistake totals.
- Public username-based Chess.com import and PGN/FEN workflows retained; no credentials requested.
- Automated regression total: 107 assertions across V23–V31; browser/Android runtime testing remains outstanding.


## V32.1 integration increment
Local profile backup/restore and device capability checks added. Backup is versioned, limited to 20 MB, validated and restore requires confirmation. The puzzle-library IndexedDB database is explicitly excluded and untouched. Real Android/browser QA remains outstanding; diagnostics report API presence only. See `V32_BUILD_REPORT.md`.
