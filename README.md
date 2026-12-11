# Adjuvant Atlas

**Everything about spray adjuvants** in one offline web app: what they are, every main type, how they differ, water quality, the density of water and of spray mixes, tank-mix order, and what is new up to December 2026. Every fact carries a numbered citation that links to the full source list.

## What's inside

| Tab | Contents |
|---|---|
| Overview | What an adjuvant is, the two classes (activators and utility adjuvants), a clickable family tree, a droplet slider that shows how surface tension changes spreading, key terms |
| Types | 20 adjuvant types (NIS, cationic, anionic, organosilicone, COC, MSO, HSOC, vegetable oil, AMS, UAN, water conditioners, acidifiers and buffers, VRAs, drift reduction agents, stickers, humectants, defoamers, compatibility agents, UV protectants, markers and cleaners), with what each is, how it works, typical rate, partners, cautions and sources; search and filter |
| Compare | Table of surface tension, rate, wetting, cuticle penetration, rainfastness and crop safety; a two-way comparison; COC vs MSO, NIS vs organosilicone, AMS vs UAN |
| Choose | Questions (product, leaf, weather, rain, hardness, pH, drift, drone or boom) that return the adjuvant types that usually fit, with reasons and warnings |
| Water & density | Water hardness and AMS calculator (NDSU equation), water density by temperature (Tanaka et al. 2001 reference equation), spray-mix specific gravity and nozzle-flow correction (√SG), pH and turbidity effects, adjuvant amount per tank |
| Mixing | Tank-mix order as a tap-in-order game, and the jar-test steps |
| What's new | 2026 dicamba labels (40 fl oz/acre VRA plus DRA), ASTM E1519-25, EPA drift reduction ratings, in-can adjuvants, bio-based surfactants, nano-formulations, drone spraying, CPDA certification, Malaysia's paraquat ban |
| Sources | 34 numbered references (journals, extension guides, standards, regulators) |

The ●●●○○ scores on the Compare tab summarise the cited reviews; they are not measured values. Brand names are left out on purpose. The pesticide label always decides the adjuvant and rate.

## Install and offline use

Open the app once while online; it saves itself and then works without a connection.
- **iPhone / iPad (Safari):** Share → **Add to Home Screen**.
- **Android (Chrome):** menu → **Install app**.
- **Desktop (Chrome / Edge):** the install icon in the address bar.

When a new version is published, the app shows **"A new version is available"** with an **Update** button.

To publish with GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Editing

Everything (HTML, CSS, JS and data) is in `index.html`. The adjuvant types are in `TYPES`, comparison rows in `COMPARE`, news items in `NEWS`, and references in `REFS`. Cite with `c("refkey")`.

After any change, run:

```
python3 tools/stamp_sw.py
```

This writes `sw.js` with a new version hash so installed copies get the update toast. Icons are drawn by `tools/make_icons.py` (needs Pillow).

```
index.html              The app
sw.js                   Service worker (generated; do not edit by hand)
manifest.webmanifest    PWA manifest
icons/                  App icons
tools/sw_template.js    Service worker source
tools/stamp_sw.py       Stamps the version into sw.js
tools/make_icons.py     Draws the icons
```
