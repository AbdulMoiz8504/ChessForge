# ChessForge V32.1 — Integration & Android Readiness increment

## Delivered
- Added local profile backup export covering the app's `data` object, selected board preferences, Chess.com username/recent-game cache and saved game reports.
- Added guarded restore for the versioned `chessforge-profile-backup` JSON format. It enforces a 20 MB limit, validates required structure, asks for confirmation, and reloads after restore.
- Explicitly excludes the separate puzzle-library IndexedDB database from restore; no database clearing, deletion or migration is performed.
- Added a local device capability panel for secure context, localStorage, IndexedDB API presence, service worker support, chess rules library and board-piece rendering presence.
- Bumped service-worker cache to `chessforge-v32-1` and updated the app manifest label.

## Validation
Automated static regression assertions and JavaScript syntax checks are run for this increment, alongside retained V23–V31 suites. This does not substitute for real browser/device testing.

## Limitations
- Device diagnostics test API presence, not actual IndexedDB database health, service-worker lifecycle, engine startup, network reachability or touch responsiveness.
- Profile backup does not include puzzle-library records in IndexedDB/OPFS.
- Android install, offline launch, viewport, touch drag and storage failure paths remain unverified.
- The previously reported IndexedDB backing-store error remains deferred as requested. No reset or deletion of user puzzle data is included.
