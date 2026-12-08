# Optimum Detailerz - Design Strategy & System

## 1. Core Aesthetic: "Dark Mechanical Luxury"
The website represents a premier automotive detailing studio located in Chembur, Mumbai. The experience must reflect the precision, craftsmanship, and honesty of high-end car care.
- **Tagline / Spirit:** *"Perfection begins where the showroom ends. Without the noise."*
- **Tone:** Uncompromising, tactile, editorial, truthful.
- **Avoid:** Generic SaaS templates, neon AI-purple gradients, generic glassmorphism on every card, low-contrast washed-out text, and cookie-cutter 3-card grids.

---

## 2. Color Palette & Hierarchy
- **Deep Obsidian (`#0B0B0C`)**: Deepest background canvas. Absorbs light, mimicking a high-end dark inspection bay.
- **Carbon (`#141416`)**: Primary surface elevation for cards, deep containers, and section blocks.
- **Elevated (`#1A1A1D`)**: Interactive states, active cards, consultation modals, and focused elements.
- **Soft White (`#F4F4F2`)**: High-contrast display headlines and active text.
- **Silver (`#A6A6A6`)**: Primary readable body copy (strictly maintains WCAG AA contrast against dark backgrounds).
- **Muted Silver (`#707075`)**: Secondary captions, technical specs, and inactive metadata.
- **Optimum Orange (`#FF5C00`)**: Laser-pointer signature accent. Reserved for primary actions, badges, and technical focal points.
- **Warm Gold (`#D4AF37`)**: Editorial prestige accent, reserved for "Without the noise" eyebrows and truth badges.

---

## 3. Typography System
*Impeccable & Taste Skill Rules Applied*

**Headings (Outfit - `font-display`)**
- Tracking: Tight letter-spacing (`-0.02em` to `-0.04em`) on display scale.
- Line height: Compact (`1.05` to `1.15`), architectural.
- Scale: Fluid typography via `clamp()` (`text-hero-display`, `text-h2`, `text-h3`).
- Use `text-wrap: balance` on all major headers.

**Body (Plus Jakarta Sans - `font-body`)**
- Line height: Generous (`1.6` for long reading, `1.4` for compact metadata).
- Max-width: Paragraphs capped at `65ch` to ensure effortless scanning.
- Contrast: Never below `4.5:1`.

**Eyebrows & Badges**
- UPPERCASE, `text-[10px]` or `text-[11px]`, tracking `[0.15em]` to `[0.25em]`.
- Always anchored with a micro visual signal (e.g. 24px line or pulsing dot).

---

## 4. Layout Principles (Taste Skill Pipeline)
*Applied Dials: `DESIGN_VARIANCE: 8`, `MOTION_INTENSITY: 6`, `VISUAL_DENSITY: 4`*
- **One Anchor Per Screen:** Every viewport has a clear primary focal subject.
- **Asymmetry & Tension:** Mix full-bleed photography with structured technical columns rather than repetitive 50/50 splits.
- **Sub-pixel Hairlines:** Separation is achieved through 1px crisp borders (`border-white/5` or `border-white/10`) rather than diffuse box shadows.
- **Real Imagery & Evidence:** No placeholder wireframes; every visual shows actual vehicles, reflections, and genuine workshop craft.

---

## 5. Interaction & Motion (Emil Kowalski Design Engineering)
- **Deceleration Curve:** Luxury physics easing `cubic-bezier(0.16, 1, 0.3, 1)` or `ease-out`.
- **Micro-interactions:** Restrained hover states (`hover:border-white/20`, subtle scale, icon translations `group-hover:translate-x-1`).
- **Touch Ergonomics:** Every interactive element has a minimum `44px × 44px` hit target on mobile screens.
- **Performance First:** Zero Cumulative Layout Shift (CLS), explicit media aspect ratios, and instant perceived load.

