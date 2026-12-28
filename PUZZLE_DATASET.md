# ChessForge puzzle corpus plan

## Primary public corpus

The primary source is the **Lichess Open Database puzzle export**:

- Download: https://database.lichess.org/lichess_db_puzzle.csv.zst
- Database landing page / schema / update date: https://database.lichess.org/
- Dataset mirror and dataset card: https://huggingface.co/datasets/Lichess/chess-puzzles
- License: CC0-1.0, as stated by the Lichess database and dataset card.

The official database page currently reports 6,217,718 puzzles in the December 24, 2026 export. The Hugging Face mirror independently reports a 6.22M-row train split. The exact imported count should still be measured from the downloaded file rather than hard-coded. This already exceeds the requested 500,000 minimum by more than an order of magnitude.

Each record contains a puzzle ID, FEN, UCI move sequence, puzzle rating and deviation, popularity, play count, themes, game URL, opening tags and daily date. The FEN is the position **before the opponent's forced move**. The first move in `Moves` belongs to the opponent; the second move is the user's first answer. ChessForge's library trainer therefore plays the first move automatically and checks the user's move sequence in turn order.

## Import pipeline

1. Download the official `.csv.zst` export from the Lichess database page.
2. Convert it to JSONL shards using `tools/build_puzzle_shards.py` (requires `python -m pip install zstandard` for `.zst` input).
3. Import the shards through Tactics Lab > Import puzzle data. JSONL is streamed and written in batches of 500 records. IndexedDB remains primary; V26 falls back to OPFS JSONL, bounded LocalStorage or temporary memory when IndexedDB cannot open. Re-imports update existing IDs in the active backend rather than intentionally duplicating them.
4. Filter by rating band and theme, then request a random matching puzzle.

## Scale and device constraints

The full corpus is not bundled into the app ZIP or APK. A multi-million-row dataset is a separate data asset; putting it inside the APK would make installation and updates unnecessarily large. Browser IndexedDB can store large datasets, but actual quota, import duration, memory and performance vary by Android version and available storage. OPFS is a resilience fallback and currently rebuilds an in-memory latest-record map from its JSONL file; it is not yet benchmarked or approved for the full 6.1M-row corpus. LocalStorage and memory fallbacks are deliberately bounded. The browser importer is not a guarantee that the full corpus will fit on every phone. The production architecture should use remotely hosted compressed shards with on-device caching, plus an optional selective offline pack. A server-side query/index service is preferable for fast global filters and adaptive selection at this scale.

## Quality controls still required

- Full-corpus audit for malformed FEN, illegal UCI sequences, missing kings, duplicates and unsuitable positions.
- Test solution replay against a current chess rules library; the app checks the full imported move line before presenting a puzzle.
- Rating calibration and adaptive selection using the user's actual puzzle performance.
- Track source version, import timestamp and dataset row count.
- Respect CC0 source attribution in the app's dataset/about screen even though CC0 does not require attribution.
- Keep game-review and puzzle datasets separate; a puzzle row is not a complete annotated master game.

## Important limitation

The current Tactics Lab uses the Lichess puzzle corpus as a licensed data foundation. It does not imply ChessForge has already downloaded, validated, or indexed all six million rows. That happens only after the user imports the corpus or the production data service is deployed.
