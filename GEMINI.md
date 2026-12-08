# Frontend Craft & Design System Guidelines

You are developing the front end for **Optimum Detailerz**, a luxury automotive detailing studio based in Chembur, Mumbai. The brand identity is defined by precision, mechanical restraint, truthfulness, and dark editorial luxury.

## Core Directives for UI & Frontend Code

1. **Design System & Palette Discipline:**
   - Always adhere to the established palette tokens:
     - `bg-obsidian` (`#0B0B0C`): Primary canvas.
     - `bg-carbon` (`#141416`): Secondary card and surface layer.
     - `bg-elevated` (`#1A1A1D`): Elevated elements, modals, hovers.
     - `text-soft-white` (`#F4F4F2`): High-contrast headlines and active text.
     - `text-silver` (`#A6A6A6`): Primary readable body copy.
     - `text-muted-silver` (`#707075`): Secondary metadata and muted labels.
     - `text-orange-brand` / `bg-orange-brand` (`#FF5C00`): Signature energetic accent.
     - `text-gold-brand` (`#D4AF37`): Editorial prestige accent.
   - Do NOT introduce arbitrary colors, neon purples, or uncalibrated Tailwind shades (like `blue-500` or `purple-600`).

2. **Typography Standards:**
   - Display/Headlines: `font-display` (Outfit) with `tracking-tight`.
   - Body/Interface: `font-body` (Plus Jakarta Sans) with `leading-relaxed`.
   - Eyebrows & Badges: Uppercase, `text-[10px]` or `text-[11px]`, tracking `[0.15em]` to `[0.25em]`.

3. **Restraint & Elevation:**
   - Prefer layered dark backgrounds with hairline borders (`border border-white/5` or `border-white/10`) over fuzzy drop shadows.
   - Sharp, engineered geometry (`rounded-[2px]`, `rounded-[4px]`, `rounded-md`). Avoid pill shapes unless designed as small metadata pills.

4. **Interactions & Animations:**
   - Smooth, weighted physics (`transition-all duration-300 ease-out` or `cubic-bezier(0.16, 1, 0.3, 1)`).
   - Never use snappy or abrupt transitions without smoothing.
   - Keep touch targets accessible (minimum 44px on mobile).

5. **Performance & Stability:**
   - Every `next/image` must have proper `sizes`, `aspect-ratio`, and `alt` tags.
   - Zero Cumulative Layout Shift (CLS). Keep layout dimensions predictable during loading states.

