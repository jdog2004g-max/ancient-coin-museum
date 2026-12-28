# JG Numismatic Collection — Interactive Ancient Coin Museum

A statically generated, museum-grade digital exhibition showcasing **70 ancient coins** spanning **1,166 years** (`525 BC – AD 641`) across **37 Mediterranean, Anatolian, Phoenician, Egyptian, Levantine, and Sasanian mints**.

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run audio    # Generate static museum Audio Guide tracks
npm run build    # Generate static exhibition in ./dist
npm run preview  # Preview production static build locally
```

## Architecture
- **Framework**: Astro 5 (static output) + Tailwind CSS v4 + TypeScript
- **Data Source**: `src/data/coins.json` (sanitized export — zero private notes, purchase prices, or valuations)
- **Generated Routes (81 static pages)**:
  - `/` — Exhibition Entrance (marquee showcase featuring Otho AD 69, collection stats, 6 curated galleries, provenance highlights)
  - `/exhibitions` & `/exhibitions/[slug]` — 6 Curated Narrative Gallery Rooms (including *Gallery VI: The Twelve Caesars & Year of the Four Emperors*)
  - `/cabinet` — Interactive Coin Cabinet (Museum Grid with obverse/reverse flip + True-to-Scale Millimeter Tray that automatically excludes unmeasured coins + filtering/sorting)
  - `/compare` — Side-by-Side Coin Comparator (curated presets, paired Obverse/Reverse/Merged photography, optional proportional true-to-scale view, and full metrology table)
  - `/coin/[slug]` — 70 statically generated Artifact Detail pages with high-res loupe `<dialog>`, 1:1 scale comparator, die-axis dial, curatorial story, inscription breakdown, provenance pedigree, and OpenGraph metadata
  - `/map` — Synchronized Ancient Mint Map (37 mints including Arados in Phoenicia), Chronological Timeline (Expanded & Linear), and *Walk Through History* guided tour with auto-follow map zoom and pre-rendered Audio Guide (Read Aloud)

## GitHub Pages Deployment
This repository ships with `.github/workflows/deploy.yml`, which automatically sets `SITE_URL` and `BASE_PATH` for either a project repo (`https://<user>.github.io/<repo>/`) or a user site (`https://<user>.github.io/`):

1. Push this directory to a GitHub repository on branch `main`.
2. In your GitHub repo, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Wait for the **Deploy to GitHub Pages** workflow to finish (or trigger it manually under **Actions → Run workflow**).

## Adding Coin #71+
1. Append the new coin object (and mint entry under `mints`, if new) to `src/data/coins.json`—ensuring no private notes or financial data are included. Leave unmeasured `weight_g`, `diameter_mm`, or `die_axis_h` as `null`.
2. Run `npm run audio && npm run build` to generate the new Audio Guide track (`.m4a` and `.mp4`) and rebuild. Astro automatically generates `/coin/<new-slug>`, includes it in `/cabinet`, `/compare`, and `/map`, and links it to matching curated exhibitions and related artifacts.
