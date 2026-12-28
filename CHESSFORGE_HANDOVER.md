# ChessForge V25 — Handover

## Product direction
Android-first chess training PWA with the user's charcoal/gold visual reference, Outfit-style typography, and the supplied outlined Staunton piece artwork. Main navigation: Home, Train, Coach, Games, Brain.

## Current build
- Version: V25 Board & Puzzle Import Repair.
- Entry point: `index.html`.
- PWA: `manifest.webmanifest`, `sw.js`.
- Supplied piece artwork: `assets/pieces/` (12 transparent PNGs).
- Reference screenshots: `reference_screenshots/`.
- QA scripts/reports: `qa/`.

## Preserved data contracts
- Local profile key: `chessforge_v2`.
- Puzzle IndexedDB: `chessforge-puzzle-library`.
- Object store: `puzzles`, keyPath `id`.
- Indexes: `rating`, `themes` (multiEntry).
- V25 upgrades IndexedDB version 1 -> 2 only to ensure both indexes exist. It does not delete the object store or records.
- Chess.com connection remains public read-only; never ask for a Chess.com password.

## V25 fixes
1. Restored V21's original-piece drag model. The actual piece DOM node follows the pointer; no clone is used.
2. Corrected a V23 transform bug: setting pixel `left/top` while leaving the square percentage transform active applied both offsets, making the piece jump/disappear. V25 uses one `translate3d()` transform in board coordinates.
3. Reduced artwork scale to 0.91 and lift scale to 1.035.
4. Added FileReader chunk import fallback for mobile WebViews without `Blob.stream()`.
5. Added JSON array and `{puzzles:[...]}` import, JSONL/NDJSON and CSV with header aliases.
6. Added gzip CSV decompression where browser support exists. `.zst`, `.bz2`, `.xz` need extraction first.
7. Added clearer CSV header and format errors, resets file input after import, and preserves existing IDs.
8. IndexedDB version 2 creates missing indexes without clearing existing records.

## Verification truth
- `node --check` on extracted inline JS: PASS.
- Puzzle parser/normalizer regression: PASS.
- Static drag lifecycle checks: PASS.
- HTML ID and CSS parsing checks: PASS.
- ZIP integrity: PASS.
- Chromium runtime: NOT COMPLETED (headless process stalled).
- Realme RMX3760 / Android 15: NOT TESTED.
- Actual IndexedDB import/cancel/quota behaviour on device: NOT TESTED.

## Next required device QA
1. Open a puzzle and long-press a piece; verify it remains visible.
2. Drag slowly and quickly in all directions; verify the piece stays under the finger.
3. Drop on legal and illegal squares; cancel with pointer interruption; confirm recovery.
4. Test tap-to-select and keyboard/accessibility input.
5. Import a small Lichess CSV, JSONL, JSON array and gzip CSV; confirm puzzle count increases and a puzzle loads.
6. Try `.csv.zst`: expect the explicit extract-first message.
7. Import duplicate IDs and verify updates, not duplicate records.
8. Confirm previous profile, puzzle history and review schedule remain present.

## Development sequence
V25 should focus on end-to-end puzzle import validation, resumability, checksums and corpus QA after V25 has been exercised on the user's Android device. Do not proceed to more features until piece dragging and import are confirmed on-device.


## V25 notes
- Piece artwork scale reduced from 0.91 to 0.875; held/lift scale reduced to 1.0.
- All six black sprites recoloured with a restrained charcoal gradient and dark outline; original silhouette and cut-outs preserved.
- Find Puzzle gracefully falls back to the built-in validated starter set if IndexedDB fails, is empty, or filters return no match.
- No IndexedDB deletion or reset is performed automatically.
- A browser-level backing-store failure still requires browser storage diagnostics; imported puzzle data is not automatically discarded.

# V26 development continuation — 2026-12-29

V25 remains the confirmed baseline. The V26 working copy adds a puzzle-storage abstraction with IndexedDB primary, OPFS JSONL fallback, bounded LocalStorage fallback and temporary memory fallback. It retains IndexedDB database `chessforge-puzzle-library`, store `puzzles`, keyPath `id`, indexes `rating` and multiEntry `themes`, and version 2. No delete/reset migration is performed.

The exact 12 original PNG files from the separately supplied `pics.zip` have been restored to `assets/pieces/` and the embedded piece data. All 12 files were compared byte-for-byte against the supplied archive. The V25 project sprites did not match the separately supplied archive, so this correction is intentional.

V26 adds VM regression tests for storage fallback and JSON/JSONL/CSV imports. See `qa/v26-storage-regression.js`, `qa/v26-import-regression.js`, and `VERSION_NOTES.md` for test results and limitations. Chromium headless startup timed out; Android device testing, browser IndexedDB runtime testing and large-corpus benchmarking remain outstanding. V26 is a development build, not a completed release.


## V27.1 continuation
V27.1 adds non-destructive puzzle dataset audit and JSONL backup export controls to the Puzzle Library panel. The audit checks FEN shape/parse and full UCI move-line legality when chess.js is available, theme coverage and rating range; it does not change records. Backup export writes all active-store records to JSONL. The audit/export currently materialize the active library in memory and are not yet suitable for multi-million-record corpora. Known IndexedDB backing-store and Android runtime issues remain open by user direction; do not clear or reset storage. See `V27_BUILD_REPORT.md`.

## V28.1 Opening Academy increment
The Opening Academy now includes a position-aware board trainer. It supports three bundled starter lines and imported standard-starting-position PGN lines, lets the learner practise as White or Black, automatically advances through opponent plies, and checks the learner's legal move against the selected line. Imported PGN lines are stored in `data.openingLines` and included in repertoire JSON export. Existing profiles migrate by adding an empty `openingLines` array only when absent. Full branching repertoire trees, transposition handling, custom-FEN PGN validation, persistent per-line analytics, and device QA are not yet complete. The known IndexedDB puzzle-library error remains intentionally deferred.

## V29.1 continuation note
Endgame Lab now tracks topic sessions, legal moves, hint use and saved self-reflection checklists; supports undo and retains the shared board/piece rendering. These are learner tracking features, not engine analysis or tablebase verdicts. Automated suites total 87 checks passed. Browser and Android runtime tests remain outstanding. The previously reported IndexedDB puzzle-library error is still deferred; do not clear or reset user storage.


## V30.1 — Woodpecker Training increment

Dedicated Woodpecker view added with configurable starter-set rounds, legal move checking, retry/hint/skip controls, progress/accuracy, local round history and best time. See `V30_BUILD_REPORT.md`. Imported puzzle-library scheduling, engine sparring and real-device testing remain outstanding.

## V31.1 continuation handover
V31 adds additive `data.gameReports` records for completed local Stockfish whole-game analyses (max 50), a saved-report list and JSON export. Coach game count/latest estimated blunder summary now reads these records. Reports identify Stockfish 19 Lite and depth; classifications are estimates, not Chess.com accuracy. V31 tests: 10 new assertions; V23–V30 regression suites retained; total 107. Browser/Android testing remains outstanding. IndexedDB puzzle library error remains deferred; do not clear user data.


## V32.1 integration increment
Local profile backup/restore and device capability checks added. Backup is versioned, limited to 20 MB, validated and restore requires confirmation. The puzzle-library IndexedDB database is explicitly excluded and untouched. Real Android/browser QA remains outstanding; diagnostics report API presence only. See `V32_BUILD_REPORT.md`.
