# ChessForge V21 Folder Structure

```text
chessforge_v21/
├── index.html                  # Complete app, embedded board sprites and inline logic
├── manifest.webmanifest        # PWA name, display and theme
├── sw.js                       # V21 service worker cache
├── README.txt                  # Run and product notes
├── CHESSFORGE_HANDOVER.md      # Full transfer context and invariants
├── PROJECT_PARTS_AND_COMPLETION.md
├── VERSION_NOTES.md
├── TRANSFER_PROMPT.txt
├── assets/
│   └── pieces/                 # 12 supplied white/black piece PNGs
├── reference_screenshots/      # Seven user-provided reference images
├── docs/
│   ├── REFERENCE_DESIGN_MAP.md # Screenshot-by-screenshot design/function map
│   └── FOLDER_STRUCTURE.md
├── qa/
│   ├── validation-report.txt
│   └── v21-piece-contact.png
├── tools/
│   └── build_puzzle_shards.py
└── archive/
    └── index-v19.html          # Previous source snapshot
```

Keep the application entry point at the root so static hosting and the service worker continue to resolve `./index.html`, `./manifest.webmanifest` and `./assets/` consistently.
