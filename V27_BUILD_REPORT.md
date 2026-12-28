# ChessForge V27.1 — Build report

## Baseline
- V25 is the confirmed user baseline.
- V26 development code is preserved as the immediate source baseline.
- V27.1 is a development increment, not a production release.

## Implemented
1. Added **Audit dataset** to Puzzle Library & Filters.
2. Reports stored count, valid count, invalid FEN count, invalid move-line count, missing-theme count, rating range, common themes and a limited list of flagged puzzle IDs.
3. Audit is read-only and does not delete, rewrite, or migrate puzzle records.
4. Added **Download library backup**, exporting active-store puzzle records as JSONL.
5. Bumped PWA cache identifier to `chessforge-v27-1`.
6. Updated PWA manifest display name and build documentation.

## Automated tests
| Suite | Result |
|---|---:|
| V26 storage regression | 12 passed |
| V26 importer regression | 11 passed |
| V26 filter/diagnostics regression | 8 passed |
| V27 dataset tools regression | 7 passed |
| V25 compatibility | 10 passed |
| V24 compatibility | 12 passed |
| V23 adaptive learning | 8 passed |
| **Total** | **68 passed** |

JavaScript syntax check: PASS.

## Not tested
- Real Chromium runtime and Android touch interactions.
- Actual IndexedDB backing-store recovery.
- Multi-million-row corpus performance.
- Streaming JSONL backup/audit; current functions materialize the active store in memory.

## Known issue policy
The previously reported puzzle library storage error remains open and intentionally deferred. No browser data or IndexedDB records are cleared.

## Milestone estimate
- V27 dataset management tools: 30% (first increment implemented; full import resumability, checksums, corpus QA and large-scale streaming still outstanding).
