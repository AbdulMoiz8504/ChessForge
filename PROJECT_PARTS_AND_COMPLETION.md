# ChessForge V26 — Parts & completion

Percentages are approximate implementation estimates, not production-readiness claims. They reflect code inspection and automated checks, not completed device acceptance.

| Part | Estimated completion | V26 status |
|---|---:|---|
| Product shell & navigation | 85% | Preserved from V25 |
| Home dashboard & visual system | 82% | Preserved from V25 |
| Chessboard & piece system | 90% | Exact supplied 12-piece PNG set restored; V21-style drag implementation preserved; device test outstanding |
| Daily puzzle & puzzle library | 72% | JSON/JSONL/CSV import, filters, duplicate handling, adaptive selection and storage abstraction; full runtime validation outstanding |
| Puzzle storage reliability | 55% | IndexedDB primary plus OPFS, bounded LocalStorage and memory fallbacks; large-corpus and browser quota tests outstanding |
| Puzzle dataset quality | 35% | Normalization and move-line validation when chess.js is available; full corpus audit and checksums outstanding |
| Opening Academy | 50% | No V26 change |
| Game Review / Blunder Clinic | 65% | No V26 change |
| Endgame Laboratory | 30% | No V26 change |
| Training Coach | 58% | No V26 change |
| Master Game Trainer | 25% | No V26 change |
| Progress, profile & backup | 60% | Existing profile and learning keys preserved; regression review outstanding |
| PWA & Android delivery | 58% | Cache version/name updated; Android device validation outstanding |
| QA & release engineering | 45% | Static + VM regression coverage expanded; browser and device QA outstanding |

## V26 release gate

V26 is not complete until:
- Browser IndexedDB import, duplicate updates, cancel, quota failure and restart are verified.
- OPFS restart and error recovery are verified in a real browser.
- Large dataset import is benchmarked without freezing or exhausting memory.
- Rating/theme intersections and random selection are tested against a known corpus.
- Imported FENs and complete UCI lines are validated with the active chess rules engine.
- Existing profile, puzzle history and review schedule remain intact.
- Piece dragging, captures, promotion and board responsiveness pass Android touch tests.


## V27.1 dataset tooling update
- Dataset audit and JSONL backup export are implemented.
- Automated dataset-tool regression: 7 assertions passed.
- These are development tools, not a full corpus QA pipeline; streaming and large-corpus benchmarks remain open.

## V29.1 Endgame Lab first increment
- Implemented persistent per-topic session/move/hint counters, move history display, undo, and per-topic self-reflection checklist.
- Not yet complete: full structured course, engine/tablebase evaluation, browser and Android touch QA.
- Validation: 87 automated regression checks passed across V23–V29.


## V30.1 — Woodpecker Training increment

Dedicated Woodpecker view added with configurable starter-set rounds, legal move checking, retry/hint/skip controls, progress/accuracy, local round history and best time. See `V30_BUILD_REPORT.md`. Imported puzzle-library scheduling, engine sparring and real-device testing remain outstanding.


## V32.1 integration increment
Local profile backup/restore and device capability checks added. Backup is versioned, limited to 20 MB, validated and restore requires confirmation. The puzzle-library IndexedDB database is explicitly excluded and untouched. Real Android/browser QA remains outstanding; diagnostics report API presence only. See `V32_BUILD_REPORT.md`.
