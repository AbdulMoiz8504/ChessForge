# Reference Design Map — ChessForge V21

This document maps each supplied screenshot to the application structure and the functions it specifies.

## 01 — Home dashboard
Reference: `../reference_screenshots/reference-home-dashboard-v21.png`

**Screen structure**
- Player rating / rank, streak and profile entry.
- Coach prompt with one clear next action.
- Seven-day activity strip.
- Blunder Shield status.
- Daily Puzzle, Sparring lesson and Review last game tasks.
- Large sticky Continue Daily Puzzle button.
- Five-tab navigation.

**V21 mapping**
- `#home` section; daily task cards; `#weekStrip`; `#dailyStatus`; sticky `.daily-cta`.
- Compact card spacing and charcoal/gold styling.
- Keep detailed statistics collapsed under Training overview.

## 02 — Train catalogue
Reference: `../reference_screenshots/reference-training-catalogue-v21.png`

**Screen structure**
- Analysis board entry.
- Advent of Chessigma: Advent calendar and Advent puzzles.
- Puzzles: Daily puzzle and Classic.
- Supercoach category follows below.

**V21 mapping**
- `#train` section with `.analysis-entry`, `.catalogue-section`, `.catalogue-grid` and `.catalogue-card`.
- Analysis board routes to Games & analysis; FEN entry supports position setup.
- Advent content is visibly marked in development until a real 25-day event dataset and scheduler exist.
- Daily Puzzle routes to the legal puzzle flow. Classic opens the local puzzle library and import tools.

## 03 — Supercoach catalogue
Reference: `../reference_screenshots/reference-supercoach-catalogue-v21.png`

**Specified modules**
- Woodpecker: repeated tactical sets, timed cycles and spaced repetition.
- Opening Trainer: repertoire recall and move-order practice.
- Sparring: engine opponent with selectable strength and time control.
- Blunder Shield: move-safety prompts and recurring-mistake prevention.
- Blunder Training: repeat mistakes from the player's own games.
- Conversion Trainer: convert winning positions and technical endgames.

**V21 mapping and status**
- Opening Trainer → existing Opening Academy foundation.
- Blunder Training → existing Games / Stockfish review workflow.
- Conversion Trainer → existing Endgame Lab starter positions.
- Woodpecker → card marked in development; repetition scheduler not yet implemented.
- Sparring → opens guided master-game trainer; real engine opponent remains planned.
- Blunder Shield → remains locked/roadmap; no move-time warning engine yet.

## 04 — Coach Overview
Reference: `../reference_screenshots/reference-coach-overview-v21.png`

**Screen structure**
- Player account identity and time control.
- Overview / Blunders / Tactics tabs.
- Rating context, win rate, accuracy and activity history.
- Training recommendation.

**V21 mapping**
- `#coach` section, `.coach-tabs`, `#coachOverview`.
- Accuracy uses recorded puzzle attempts.
- Win rate uses fetched public Chess.com games.
- Rating band uses the user's selected training profile; it is not represented as a live Chess.com rating.
- Activity chart uses locally recorded training history.

## 05 — Coach Tactics
Reference: `../reference_screenshots/reference-coach-tactics-v21.png`

**Specified functions**
- Filter by motif, piece and result.
- Found versus allowed tabs.
- Tactics collection with category counts.
- Position thumbnails and move arrows.
- Review missed motifs and repeat them.

**V21 mapping**
- `#coachTactics` tab is a visual/metric foundation.
- Full motif taxonomy, found/allowed classification and position cards require tagged game-analysis data and are future work. The current UI states this limitation rather than inventing results.

## 06 — Games history
Reference: `../reference_screenshots/reference-games-history-v21.png`

**Screen structure**
- Chess.com player context.
- Recent games with opponent, rating, date, time control and result.
- Analyse action per game.
- Game summary and opening context.

**V21 mapping**
- `#review` / Games & analysis section.
- Chess.com username and archive import remain in Settings & Profile.
- Up to 30 fetched public games are cached locally and rendered in `#recentChessComGames`.
- Analyse opens the selected PGN in the existing replay/Stockfish workflow.
- Manual FEN entry opens a validated position for board analysis.

## 07 — Piece artwork
Reference: `../reference_screenshots/reference-piece-sheet-v21.png`

- The supplied sprite sheet is arranged in two rows: white pieces, then black pieces.
- Piece order: King, Queen, Bishop, Knight, Rook, Pawn.
- Twelve individual transparent PNGs live in `../assets/pieces/`.
- `index.html` embeds all twelve as data URIs so the board does not rely on a relative image path to render.
- Do not replace these images with Unicode chess glyphs, emoji or unrelated stock artwork.

## Typography and visual language
- Outfit is the primary UI typeface, requested from Google Fonts; system sans-serif is the offline fallback.
- Base surfaces: charcoal/near-black.
- Cards: layered charcoal with restrained borders and bottom depth.
- Accent: warm gold for selected states and primary actions.
- Teal/green: positive outcomes.
- Muted red: losses and mistakes.
- Text hierarchy: clear page title, concise supporting line, consistent card title and muted metadata.
- Motion: restrained hover lift, button press feedback and reduced-motion support.
