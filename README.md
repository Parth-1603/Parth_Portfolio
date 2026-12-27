# Parth Patil — Personal Portfolio (React + Vite)

A pixel-paper alpine valley portfolio inspired by the aesthetic of [jalovectadeas.cz](https://jalovectadeas.cz/), rebuilt in **React 19 + Vite** with Parth Patil's real resume details, projects, and all original navigation sections.

## Theme & Features

- **Pixel-Paper Alpine Valley Theme**: Warm cream paper (`#f5f1e4`), deep slate ink (`#1c2431`), cerulean sky (`#8cc8f5`), grass green (`#6b911e`), sun gold (`#ffb547`), and dusk coral (`#f08a6f`).
- **Typography**: `Jersey 15` (pixel display) + `Instrument Sans` (clean body) + `JetBrains Mono` (metadata).
- **Custom Pixel-Art Landscapes**: Daytime alpine valley hero (`public/art/valley-day.jpg`) and warm sunset valley contact footer (`public/art/valley-sunset.jpg`).
- **All Original Navigation Sections**: `home`, `about`, `skills`, `goals`, `projects`, `contact` inside a floating pixel-framed nav bar with a custom 8×8 pixel avatar.
- **Pixel Grid Loading Curtain**: Crisp 12×8 cell fade-out reveal on page load.
- **Interactive UI**: Active nav scroll tracking, responsive mobile drawer, smooth scroll reveals, one-click email copy with toast, and pixel-framed technical schematics for featured projects.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Structure

```text
Parth_Portfolio/
├── public/
│   ├── art/
│   │   ├── valley-day.jpg      # Daytime pixel alpine valley (hero)
│   │   └── valley-sunset.jpg   # Sunset pixel alpine valley (contact/footer)
│   ├── 11.jpg                  # Portrait
│   └── 2.jpg                   # Backup portrait
├── src/
│   ├── components/
│   │   └── PixelArtwork.jsx    # 8x8 pixel avatar & project schematics
│   ├── data/
│   │   └── portfolio.js        # Resume content, projects, skills, goals, NOW_ITEMS
│   ├── App.jsx                 # Main portfolio app
│   ├── index.css               # Design tokens, pixel corners/frames, responsive rules
│   └── main.jsx                # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Remaining TODOs

- Add GitHub / live demo URLs in `src/data/portfolio.js` for `AI Deployment Platform`, `TwinShield`, and `Green Energy Harvesting` when public.
- Double-check phone number (`+91 70287 87909` from resume vs. `7028787908` from old portfolio).
