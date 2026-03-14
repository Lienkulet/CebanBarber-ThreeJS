# CEBANBARBER - Hero Section

Slam Dunk-inspired hero for a luxury barbershop. React + Three.js + Tailwind CSS.

## Folder Structure

```
barbershop-hero/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx               # Entry point
    ├── App.jsx                # Root component
    ├── index.css              # Global styles + font import
    │
    ├── constants/
    │   └── index.js           # Brand name, colors, nav links, animation values
    │
    ├── hooks/
    │   ├── useEntranceAnimation.js   # Staggered mount-in animation
    │   └── useFloatAnimation.js      # Three.js idle float loop (exported, optional)
    │
    └── components/
        ├── navbar/
        │   └── Navbar.jsx     # Logo + nav links + icons
        │
        ├── hero/
        │   ├── Hero.jsx       # Assembles all layers (text / canvas / overlays)
        │   ├── HeroText.jsx   # Giant background CEBANBARBER text
        │   └── HeroOverlays.jsx  # Promo button, page counter, scroll indicator
        │
        └── canvas/
            └── BarberChairCanvas.jsx  # Three.js R3F scene with barber chair
```

## Design System

| Token        | Value     | Usage                        |
|--------------|-----------|------------------------------|
| accent       | `#e84c1f` | Active nav, page counter     |
| background   | `#0a0a0a` | Page background              |
| textMuted    | `#2e2e2e` | Giant hero text              |
| textGrey     | `#888888` | Inactive nav, labels         |
| spotlight    | `#3a1500` | Radial glow behind chair     |

## Layering System (z-index)

```
z-0   SpotlightGradient   (radial amber glow)
z-0   HeroText            (giant CEBANBARBER text, behind 3D)
z-10  BarberChairCanvas   (3D chair floats ABOVE text)
z-20  HeroOverlays        (promo btn, page counter, scroll)
z-50  Navbar              (always on top)
```

## Setup

```bash
npm install
npm run dev
```

## Customization

- **Brand name / tagline / logo initials** → `src/constants/index.js`
- **Nav links** → `src/constants/index.js` → `NAV_LINKS`
- **Colors** → `src/constants/index.js` → `COLORS`
- **Chair geometry** → `src/components/canvas/BarberChairCanvas.jsx`
- **Float speed / distance** → `src/constants/index.js` → `ANIMATION`
- **Entrance delays** → each component's `useEntranceAnimation(delay)` call
