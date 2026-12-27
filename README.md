# Parth Patil — Personal Portfolio

A pixel-paper alpine valley developer portfolio built with **React 19 + Vite**, featuring GSAP ScrollTrigger animations, Lenis smooth scroll, a sticky 5-card project stack, and a custom 8-bit desktop pixel cursor.

- **Live URL:** `https://<your-deployed-url>` *(placeholder until deployed)*
- **Screenshot:** `public/og-image.jpg` *(placeholder hero preview — replace with a full-page screenshot after deploy)*

![Parth Patil Portfolio Preview](./public/og-image.jpg)

## Features

- **Pixel-Paper Alpine Valley Theme:** Warm cream paper (`#f5f1e4` / `#ebe5d1`), slate ink (`#1c2431`), cerulean sky (`#8cc8f5`), grass green (`#6b911e`), sun gold (`#ffb547`), and dusk coral (`#f08a6f`) with stepped pixel-notched frames.
- **Smooth Motion & Scroll Storytelling:**
  - Lenis smooth scroll driven by `gsap.ticker` and synced to `ScrollTrigger` (pauses when mobile menu is open).
  - Sticky 5-card project stack (`CryptoSpark AI`, `AI Deployment Platform`, `TwinShield`, `Green Energy Harvesting`, and a final dark `"more builds on github"` card) that scales/dims underneath with scrubbed `ScrollTrigger` and falls back to a normal vertical list on narrow screens or reduced motion.
  - Stepped 8-bit hero letter drop, drifting parallax pixel clouds, one-shot stats count-up (`9.6`, `4`, `2028`), day-to-sunset warm transition, subtle magnetic buttons (≤ 6px), active schematic data-flow animations, and auto-hiding floating nav.
- **Custom 8-Bit Pixel Cursor** *(desktop fine pointers only)*: Arrow + eased trailing square, pixel hand over links/buttons, `view` label over cards with repo links, native I-beam over text, click bursts, and a faint hero-only trail.
- **Accessible & Motion-Safe:** Keyboard navigation with visible `:focus-visible` outlines, `Escape` closes the mobile menu, focus-scroll safety on stacked cards, and full `prefers-reduced-motion` static fallback.

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Plain CSS with custom properties & pixel `clip-path` frames (no Tailwind / UI kits)
- **Motion & Scroll:** `gsap`, `@gsap/react`, `lenis`
- **Fonts:** `Jersey 15`, `Instrument Sans`, `JetBrains Mono` (Google Fonts)

## Folder Structure

```text
Parth_Portfolio/
├── public/
│   ├── art/
│   │   ├── about-coder.webp     # Pixel-art cliff coder portrait (About)
│   │   ├── contact-bg.webp      # Contact section background
│   │   └── valley-day.webp      # Daytime pixel alpine valley (Hero)
│   └── og-image.jpg             # 1200×630 Open Graph preview image
├── src/
│   ├── components/
│   │   ├── effects/
│   │   │   ├── DayToSunset.jsx      # Subtle day-to-sunset scroll tint
│   │   │   ├── PixelClouds.jsx      # Drifting parallax SVG pixel clouds
│   │   │   ├── PixelCursor.jsx      # Desktop 8-bit cursor & bursts
│   │   │   ├── PixelLoader.jsx      # 12×8 pixel curtain entrance
│   │   │   └── ScrollProgress.jsx   # GSAP scroll progress bar
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── PixelArtwork.jsx         # 8×8 pixel avatar & project schematics
│   │   ├── Projects.jsx             # 5-card sticky scroll stack
│   │   ├── Skills.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── portfolio.js             # Single source of truth for all content
│   ├── hooks/
│   │   ├── gsapSetup.js             # GSAP + ScrollTrigger registration
│   │   ├── useLenis.js              # Lenis lifecycle & anchor offset
│   │   └── useMagnetic.js           # ≤6px magnetic button hover
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Run & Build Locally

```bash
npm ci
npm run dev      # Start Vite dev server
npm run build    # Output production bundle to dist/
npm run preview  # Preview the production build locally
```

## Editing Content

All personal info, navigation links, experience highlights, featured projects, GitHub links, skills, goals, education, certifications, and `NOW_ITEMS` live in **`src/data/portfolio.js`**.

- To add or update a project repo link, edit the `github` field inside `FEATURED_PROJECTS` (`null` hides the button and the cursor `view` label).
- To update your current focus, edit `NOW_ITEMS`.
- To add a resume download, place `resume.pdf` inside `public/`.

## Deployment

### Platform Comparison

| Platform | Best For | Key Notes |
| :--- | :--- | :--- |
| **Vercel** | Personal Vite / React portfolios *(Recommended)* | Zero-config Vite preset, automatic preview deployments per PR, global CDN. Note: Vercel's free **Hobby** plan is strictly for **personal, non-commercial use**. |
| **Netlify** | Static sites with built-in forms/redirects | Easy Git integration, generous static hosting, simple `_redirects` rules for SPAs. |
| **Cloudflare Pages** | Unlimited bandwidth & edge speed | Fast global edge network with zero egress fees; great for high-traffic static builds. |
| **GitHub Pages** | Simple repo-hosted static sites | Free directly from your GitHub repo via GitHub Actions; requires setting `base` in `vite.config.js` if deployed to a subpath (`/<repo>/`). |

**Recommendation:** **Vercel** is recommended for this personal, non-commercial portfolio due to its first-class Vite preset and fast GitHub-connected deployments. *(If you ever use this site for commercial/client monetization, upgrade to Vercel Pro or use Cloudflare Pages.)*

### Step-by-Step Vercel Setup

1. Push your branch (`main` after merging `release-prep`) to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import `Parth-1603/Parth_Portfolio`.
3. Confirm the auto-detected settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
5. *(Optional)* Add a **Custom Domain** under **Project Settings → Domains**.
6. After deployment, update `index.html` with your live URL:
   - Add `<meta property="og:url" content="https://<your-live-domain>/" />`
   - Change `og:image` to an absolute URL: `https://<your-live-domain>/og-image.jpg`

## Credits

- Design direction and pixel-world inspiration: [jalovectadeas.cz](https://jalovectadeas.cz) *(original artwork, layout code, and content written for this portfolio).*
