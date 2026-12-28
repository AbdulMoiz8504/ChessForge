# ChessForge V31.1 Build Report — Coach & Game Analytics

## Implemented
- Added an on-device saved-game-analysis report list to the game review/analysis area.
- Completed local Stockfish 19 Lite whole-game analyses now save bounded report records (maximum 50) with game title, timestamp, move count, coverage, selected search depth, engine identity, and estimated inaccuracy/mistake/blunder counts.
- Reports are stored additively in the existing profile object (`data.gameReports`); no destructive migration or puzzle-store changes.
- Added JSON export of saved game-analysis reports.
- Coach dashboard game count and latest blunder/mistake summary now use persisted reports rather than only the transient current-session analysis panel.
- Retained public Chess.com username-based import, manual PGN import, move replay, FEN import, local Stockfish analysis, and optional Lichess cache lookup. No password or account token is requested.
- Updated service-worker cache key to `chessforge-v31-1`.

## Validation
- V31 Coach/Game Analytics regression: 10 passed.
- V30 Woodpecker: 10 passed.
- V29 Endgame Lab: 9 passed.
- V28 Opening Academy: 10 passed.
- V27 dataset tools: 7 passed.
- V26 storage/import/filter: 31 passed.
- V25 compatibility: 10 passed.
- V24 compatibility: 12 passed.
- V23 adaptive training: 8 passed.
- Total automated assertions: 107 passed.
- Inline JavaScript syntax check: passed.
- ZIP integrity check: passed.

## Important limitations
- Reports are saved only after a completed local Stockfish whole-game run; stopped or incomplete runs are not saved.
- Move labels are estimated centipawn-loss categories from the selected Stockfish depth. They are not official Chess.com accuracy scores, player Elo estimates, or a guarantee of tournament-grade analysis.
- This increment does not add an Elo prediction model, opening/middlegame/endgame phase classification, or per-player accuracy split.
- Actual browser runtime, live Chess.com network requests, Stockfish WASM startup in a real browser, and Android touch testing were not performed here.
- The previously reported IndexedDB puzzle-library open error remains intentionally deferred. No database deletion/reset was performed.
