# ChessForge V28 — Opening Academy development report

## Scope delivered in this increment
- Added a position-aware opening practice board that reuses ChessForge's official piece assets, existing board renderer, and V21-style pointer drag handling.
- Added colour selection (White or Black) and move-by-move recall. The trainer precomputes the legal line, presents only the learner's turns, and includes the intervening opponent moves in the next position.
- Correct moves advance to the next position. Incorrect legal moves are undone and the learner can retry without being shown the expected move.
- Added validated PGN-to-study-line import, with the imported PGN retained alongside its parsed move sequence.
- Added imported lines to the same selector as the three guided starter lines.
- Added backward-compatible `openingLines` profile storage and included those lines in repertoire JSON export. Existing repertoire, recall cards, puzzle library and history are not intentionally altered.

## Validation
- JavaScript syntax check: passed.
- V28 Opening Academy static/regression checks: 10 passed.
- V27 dataset tools regression: passed.
- V26 storage, importer, and filter/diagnostics regression suites: passed.
- V25 and V24 compatibility suites: passed.
- V23 adaptive regression suite: passed.
- ZIP integrity check: passed.

## Limitations / not claimed complete
- Browser/device runtime and Android touch testing were not performed in this environment.
- Opening lines are currently stored as independent validated study lines; a full branching repertoire-tree editor, transposition-aware tree navigation, and variation-aware PGN ingestion remain future work.
- Imported PGNs with custom starting FENs need a dedicated regression pass before being advertised as fully supported; this increment targets standard-starting-position opening lines.
- Practice analytics are session-local in this increment; persistent per-line accuracy and spaced repetition integration remain outstanding.
- The previously deferred IndexedDB puzzle-library backing-store error remains untouched, as requested.
