# Harbor & Hearth — Restaurant Website (Day 2: Design System)

## Project Objective
A polished, responsive restaurant homepage built with pure semantic HTML5, CSS3, and vanilla JavaScript (no frameworks). Designed using a strict **3-colour palette**, **1 font family**, and **consistent 8px spacing scale** defined once in `:root`.

## Design System

### 1. Colour Palette (3 Colours Maximum)
| Role | Name | Hex | Why It Was Chosen |
| --- | --- | --- | --- |
| Primary | Deep Harbor Pine | `#11241E` | Rich coastal pine anchoring the header, atmospheric hero scrim, story band, footer, and high-contrast text on light surfaces. |
| Accent | Warm Brass Oak | `#D2A96C` | Inspired by the dining room's brass pendants and sunlit oak tables. Used for the 3-leaf logo mark, dark-band CTAs, eyebrow rules, and thin icons. |
| Neutral | Warm Linen | `#F6F3EC` | Soft plaster tone for the main page canvas and crisp light text on dark pine surfaces. |

### 2. Contrast Verification (WCAG 2.1)
- `#11241E` on `#F6F3EC`: **14.63:1** (AAA)
- `#F6F3EC` on `#11241E`: **14.63:1** (AAA)
- `#D2A96C` on `#11241E`: **7.44:1** (AAA)
- `#11241E` on `#D2A96C`: **7.44:1** (AAA)
- Muted body text (`rgba(17, 36, 30, 0.82)`) on `#F6F3EC`: **8.56:1** (AAA)
- Muted text on dark (`rgba(246, 243, 236, 0.86)`) on `#11241E`: **11.10:1** (AAA)

### 3. Typography & Spacing
- **Single Font Family**: `Plus Jakarta Sans` (weights 400, 500, 600, 700) with modular scale (`h1` 42–68px → `h2` 30–42px → `h3` 22px → `h4` ~17px → body 16px → meta 12–14px). Minimum readable font size is 12px (`--text-xs`).
- **Spacing Scale (8px Base)**: `--space-xs` (8px), `--space-sm` (16px), `--space-md` (24px), `--space-lg` (32px), `--space-xl` (48px), `--space-section` (72px; 48px on mobile). Uniform `--space-lg` (32px) gaps across desktop card grids (`pillars-grid`, `editorial-menu-grid`, `reviews-grid`, `booking-grid`, `contact-grid`, `footer-top`).
- **Highlights**: Dual-CTA atmospheric hero, quick-book bar with inline Monday & 30-day validation, 4-tile dark pine facts strip, underline course tabs with balanced filtered layouts and numbered editorial dish cards (`01`–`03`) plus dotted-leader rows (`04`–`09`), PKR pricing throughout, framed story band with chef quote, validated reservation form, and mobile-first responsive layout.

### 4. Image Assets & Naming
| File (`assets/images/`) | Dimensions | Usage | Code `alt` / Role |
| --- | --- | --- | --- |
| `hero-dining-room.jpg` | `1376 × 768` | Hero & Reservations backdrop | Decorative backdrop (`alt=""`, inside `aria-hidden` layer) + `og:image` |
| `about-table.jpg` | `1200 × 740` | Our Story framed photo | Descriptive `alt` + `<figcaption>` (`2014 / Est. Harbor District`) |
| `menu-sourdough.jpg` | `1200 × 896` | Featured Dish `01` | Descriptive `alt` (charred sourdough & whipped cultured butter) |
| `menu-vegetable-tart.jpg` | `1200 × 896` | Featured Dish `02` | Descriptive `alt` (herbed ricotta & roasted heirloom carrot tart) |
| `menu-sea-bass.jpg` | `1200 × 896` | Featured Dish `03` | Descriptive `alt` (pan-seared sea bass, fingerling potatoes, broccolini) |
| `logo-mark.svg` | Vector | Header & Footer logo | Decorative mark (`alt=""` inside named `Harbor & Hearth` link) |
| `favicon.svg` | Vector | Browser tab / Apple icon | Linked via `<link rel="icon">` and `<link rel="apple-touch-icon">` |

## Folder Structure
```text
restaurant-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       ├── about-table.jpg
│       ├── favicon.svg
│       ├── hero-dining-room.jpg
│       ├── logo-mark.svg
│       ├── menu-sea-bass.jpg
│       ├── menu-sourdough.jpg
│       └── menu-vegetable-tart.jpg
└── README.md
```

## How to Open the Project
1. Extract `restaurant-website.zip` (or open the `restaurant-website/` folder).
2. Double-click `index.html` to open it directly in any modern browser, or launch with VS Code **Live Server**.
