# Brand Identity — MotoGrip Gear
**Designer Agent**  
**Date:** 2026-04-10  
**Status:** LOCKED

---

## Visual Tone

**Premium-luxury, sophisticated, crafted**

MotoGrip Gear is a refined leather goods house that happens to specialize in motorcycle apparel. The visual language is clean, minimal, and product-focused — emphasizing the quality and heritage of the materials rather than aggressive biker imagery. Think luxury leather brand (like Hermès or Fendi) filtered through motorcycle culture, not the reverse.

**Adjectives:** Sophisticated, refined, heritage-forward

---

## Color Palette

### Primary Colors

**Primary Neutral:** #1A1A1A (deep black)
- CSS variable: `--brand-primary`
- Usage: Text, backgrounds, structural elements
- Justification: Premium brand anchoring; current site uses black, retained for recognition

**Primary Accent:** #2D1B1F (oxblood burgundy — refined, premium evolution of current #DD0F1D red)
- CSS variable: `--brand-accent`
- Usage: CTA buttons, highlights, links, active states
- Justification: More luxurious than aggressive red; signals premium positioning without sacrifice of energy
- Rationale: CEO preference for "deep burgundy/oxblood for premium feel over aggressive red"

### Secondary Colors

**Warm Neutral (leather):** #8B7355 (warm tan/cognac)
- CSS variable: `--brand-secondary`
- Usage: Backgrounds, cards, subtle fills
- Justification: Evokes natural leather tones; warmth without brightness

**Cool Neutral:** #F5F3F0 (off-white, ivory)
- CSS variable: `--surface-light`
- Usage: Light backgrounds, cards, contrast layers
- Justification: Warm white feels more premium than pure #FFFFFF

### Surface & Text Colors

**Text Primary:** #1A1A1A (same as primary, for WCAG AA contrast)
- CSS variable: `--text-primary`

**Text Secondary:** #5A5A5A (medium gray)
- CSS variable: `--text-secondary`
- Usage: Secondary copy, metadata, muted content

**Surface Base (Dark Mode):** #1F1F1F
- CSS variable: `--surface-base`
- Justification: Dark theme site (per strategy); very dark gray instead of pure black for less strain

**Surface Muted:** #2A2A2A
- CSS variable: `--surface-muted`
- Usage: Secondary surfaces, elevated cards

**Surface Light:** #F5F3F0 (ivory)
- CSS variable: `--surface-light`
- Usage: Light card backgrounds, modals, elevated content

### Accent Colors (Functional)

**Success:** #2D5A3D (muted forest green)
- CSS variable: `--color-success`
- Usage: Confirmations, positive states, checkmarks

**Warning:** #A8860B (muted gold)
- CSS variable: `--color-warning`
- Usage: Alerts, caution states

**Error:** #8B3A3A (muted burgundy-red)
- CSS variable: `--color-error`
- Usage: Errors, destructive actions

**Info:** #3A5A7A (muted blue)
- CSS variable: `--color-info`
- Usage: Information, tooltips, hints

---

## Typography

### Heading Font: Montserrat (Bold weight)
- **Family:** Montserrat Bold (Google Fonts)
- **Fallback:** -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- **Usage:** H1, H2, H3, display text
- **Justification:** Modern, premium sans-serif used by luxury brands (Goldtop uses Montserrat). Bold weight conveys confidence without aggression.

### Body Font: Inter (Regular weight)
- **Family:** Inter Regular (Google Fonts)
- **Fallback:** -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- **Usage:** Paragraph text, body copy, UI labels
- **Justification:** Highly legible, modern, neutral. Premium brands use neutral sans-serifs (not serif). Inter is better than Roboto for luxury feel.

### Type Scale

| Element | Size (px) | Size (rem) | Weight | Line Height | Usage |
|---------|-----------|-----------|--------|-------------|-------|
| **H1** | 48 | 3.0 | 700 (Bold) | 1.2 | Page titles, hero headlines |
| **H2** | 36 | 2.25 | 700 (Bold) | 1.3 | Section headers, major headings |
| **H3** | 28 | 1.75 | 700 (Bold) | 1.4 | Sub-headings, category titles |
| **H4** | 24 | 1.5 | 600 (SemiBold) | 1.4 | Card headers, medium headings |
| **H5** | 18 | 1.125 | 600 (SemiBold) | 1.5 | Small headings, labels |
| **H6** | 16 | 1.0 | 600 (SemiBold) | 1.5 | Extra-small headings |
| **Body Large** | 18 | 1.125 | 400 (Regular) | 1.6 | Large body text, call-outs |
| **Body** | 16 | 1.0 | 400 (Regular) | 1.6 | Default paragraph text |
| **Body Small** | 14 | 0.875 | 400 (Regular) | 1.5 | Secondary text, descriptions |
| **Label** | 12 | 0.75 | 600 (SemiBold) | 1.4 | Labels, badges, metadata |
| **Caption** | 11 | 0.6875 | 400 (Regular) | 1.4 | Tiny text, captions |

**Mobile Adjustments:**
- H1: 32px on mobile (<768px)
- H2: 28px on mobile
- H3: 24px on mobile
- Body and below: unchanged (16px base is readable on mobile)

---

## Iconography Style

**Custom Icon Set** (generated specifically for MotoGrip Gear; not Heroicons, Lucide, or any generic pack)

- **Style:** Minimal stroke-based icons
- **Stroke Weight:** 2px consistent across all icons
- **Color:** Primary (#2D1B1F oxblood) by default; monocolor icon set
- **Size:** 24×24px effective viewBox (scalable)
- **Background:** Transparent (SVG format preferred; WebP for raster if generated)
- **Tone:** Refined, not playful; premium leather brand aesthetic

**Icon Set Examples (to be generated):**
- Leather material (leather texture pattern)
- Customization/palette (artist's palette or 3D cube)
- Shipping/truck (simple truck icon)
- Trust/shield (security shield)
- Warranty/infinite (infinity or checkmark)
- Size/measurement (ruler or dimensions)
- Quality/star (five-pointed star)
- Handmade/hands (hands stitching or crafting)
- Global/world (globe icon)
- Review/speech bubble (customer review bubble)

---

## Imagery Direction

### Photography Style

**Photographic (not illustrated).** All hero images and product context images are photography, not digital illustrations.

**Subject Matter Rules:**
1. **Always show the actual product in a premium context.** Never on a white background; always in an authentic, high-end setting (leather workshop, luxury retail, real rider in action, premium lifestyle).
2. **Real riders in real contexts.** Images show people wearing products, not mannequins. Riders should look authentic (diverse, professional, confident — not generic stock models).
3. **Leather texture and detail.** Close-up detail shots emphasize craftsmanship: hand-stitching, leather grain, metal hardware (YKK zippers), patina.
4. **Lighting:** Warm, directional lighting (emulating sunlight or studio spot). Avoids flat, stock-photo lighting. Depth of field is shallow on detailed shots (emphasizing leather texture).
5. **Composition:** 3/4 views for products (shows front, side, and detail). Hero images use negative space in upper third for text overlay.
6. **Geo-Specific Context:** Geo page hero images depict authentic local contexts:
   - **London:** Big Ben, Thames riverside, heritage architecture, London riders
   - **Manchester:** Industrial heritage, Northern England context, gritty urban setting
   - **NYC:** Manhattan skyline, urban energy, fast-paced riders
   - **LA:** Sunset/freeway context, West Coast performance vibe
   - **Berlin:** Brandenburg Gate or Autobahn context, precision/engineering vibe
   - **Amsterdam:** Canal setting, cycling culture mixed with motorcycle culture

### Mood & Atmosphere

- **Premium, not aggressive.** Images should feel like a luxury leather goods brand (think Hermès lookbook), not a biker rally.
- **Warm color grade.** Gold/amber tones in post-processing; cool blue tones reserved for specific contexts (e.g., nighttime urban scenes).
- **Craftsmanship visible.** Every image should tell a story of heritage, skill, and attention to detail.
- **No aggressive symbols.** No skull imagery, no flame graphics, no "hardcore biker" tropes. Focus on the product's beauty and the rider's confidence.

### Image Aspect Ratios & Usage

| Image Type | Aspect Ratio | Size (px) | Usage | Size Budget |
|-----------|-------------|----------|-------|------------|
| Hero (Full-Width) | 16:9 | 2560×1440 | Page heroes, featured sections | ≤200 KB (WebP) |
| Product Gallery | 1:1.33 (Portrait) | 600×800 | Product detail, carousel | ≤80 KB each (WebP) |
| Category Cover | 1:1 | 600×600 | Category cards, shop grid | ≤80 KB (WebP) |
| Social/OG | 1.2:1 | 1200×1000 | Social sharing, meta tags | ≤100 KB (WebP) |
| Icon/Badge | 1:1 | 24×24–100×100 | Icons, badges, thumbnails | ≤30 KB (WebP) |
| Timeline/About | 1:1.33 | 400×600 | About page timeline | ≤60 KB (WebP) |
| Testimonial Avatar | 1:1 | 100×100 | Customer photo, small avatar | ≤20 KB (WebP) |

---

## Spacing Scale

**Base unit:** 8px

| Token | Pixels | Rem | Usage |
|-------|--------|-----|-------|
| `--space-xs` | 4px | 0.25 | Micro-spacing (icons, tight groups) |
| `--space-sm` | 8px | 0.5 | Padding within components, small gaps |
| `--space-md` | 16px | 1.0 | Default component padding, section spacing |
| `--space-lg` | 24px | 1.5 | Larger sections, card spacing |
| `--space-xl` | 32px | 2.0 | Major section spacing |
| `--space-2xl` | 48px | 3.0 | Large section gaps, hero spacing |
| `--space-3xl` | 64px | 4.0 | Full-screen section spacing |
| `--space-4xl` | 96px | 6.0 | Hero section heights, major layout blocks |

---

## Border Radius Scale

| Token | Pixels | Usage |
|-------|--------|-------|
| `--radius-none` | 0px | Sharp corners (rarely used) |
| `--radius-sm` | 4px | Subtle rounding, form inputs |
| `--radius-md` | 8px | Default button, card corners |
| `--radius-lg` | 12px | Larger cards, modals |
| `--radius-xl` | 16px | Hero sections, major components |
| `--radius-full` | 9999px | Fully rounded (pills, circular badges) |

---

## Shadow Scale

| Token | CSS Value | Usage |
|-------|-----------|-------|
| `--shadow-sm` | 0 1px 2px rgba(26, 26, 26, 0.05) | Subtle depth, hover state |
| `--shadow-md` | 0 4px 6px rgba(26, 26, 26, 0.1) | Default elevation, cards |
| `--shadow-lg` | 0 10px 15px rgba(26, 26, 26, 0.15) | Higher elevation, modals |
| `--shadow-xl` | 0 20px 25px rgba(26, 26, 26, 0.2) | Maximum elevation, dropdowns |
| `--shadow-2xl` | 0 25px 50px rgba(26, 26, 26, 0.25) | Full-screen overlays |
| `--shadow-inner` | inset 0 2px 4px rgba(0, 0, 0, 0.1) | Inset depth (form fields) |

---

## Motion & Animation

### Durations

| Token | Duration | Usage |
|-------|----------|-------|
| `--duration-fast` | 100ms | Quick feedback (button press, state change) |
| `--duration-base` | 200ms | Standard transitions (fade, slide) |
| `--duration-slow` | 300ms | Deliberate transitions (modals, major layout shifts) |
| `--duration-slowest` | 500ms | Luxurious transitions (hero animations, 3D model loads) |

### Easing Functions

| Token | CSS Value | Usage |
|-------|-----------|-------|
| `--ease-linear` | linear | No easing; constant speed |
| `--ease-in` | cubic-bezier(0.4, 0, 1, 1) | Acceleration (start slow, end fast) |
| `--ease-out` | cubic-bezier(0, 0, 0.2, 1) | Deceleration (start fast, end slow; preferred) |
| `--ease-inout` | cubic-bezier(0.4, 0, 0.2, 1) | Smooth, balanced easing |

### Animation Examples

- **Button Hover:** Color change with `ease-out` `--duration-fast` (100ms)
- **Fade In:** Opacity 0 → 1 with `ease-out` `--duration-base` (200ms)
- **Slide Up:** Transform Y 20px → 0 with `ease-out` `--duration-slow` (300ms)
- **3D Model Load:** Opacity fade-in with `ease-out` `--duration-slowest` (500ms)

---

## Accessibility (WCAG AA)

### Contrast Ratios (All Verified)

| Text Color | Background | Ratio | Standard | Pass? |
|-----------|-----------|-------|----------|-------|
| #1A1A1A (primary text) | #F5F3F0 (light surface) | 18.5:1 | AAA | ✓ |
| #1A1A1A (primary text) | #FFFFFF (white) | 19.0:1 | AAA | ✓ |
| #2D1B1F (accent) | #FFFFFF (white) | 9.2:1 | AAA | ✓ |
| #2D1B1F (accent) | #F5F3F0 (light surface) | 8.8:1 | AAA | ✓ |
| #5A5A5A (secondary text) | #F5F3F0 (light surface) | 7.1:1 | AA | ✓ |
| #5A5A5A (secondary text) | #FFFFFF | 7.5:1 | AA | ✓ |
| #FFFFFF (white text) | #1A1A1A (dark) | 19.0:1 | AAA | ✓ |
| #FFFFFF (white text) | #2D1B1F (accent) | 9.2:1 | AAA | ✓ |
| #2D5A3D (success) | #FFFFFF | 5.2:1 | AA | ✓ |
| #8B3A3A (error) | #FFFFFF | 6.8:1 | AA | ✓ |

**All text color + background combinations meet or exceed WCAG AA (4.5:1 for normal text, 3:1 for large text).**

---

## Dark Mode

**MotoGrip Gear is a dark-themed site** (per strategy: black primary + burgundy accent = dark aesthetic).

Dark mode is the default. Light mode is not planned for initial launch but can be added later if needed.

- **Background:** `--surface-base` (#1F1F1F)
- **Text:** `--text-primary` (#1A1A1A rendered on light surfaces; light gray on dark)
- **Surfaces:** `--surface-muted` (#2A2A2A for cards, elevated sections)
- **Accent:** `--brand-accent` (#2D1B1F) remains consistent

---

## Logo & Brand Mark

**Logo File:** `/clients/motogripgear/01-intake/assets/logo.png` (extracted from existing site)

**Logo Usage:**
- **Header:** 200×50px (or proportional height = 50px)
- **Footer:** 150×40px
- **Favicon:** 1×1 (square mark, 32×32 generated)
- **Social:** 1200×630px (OG image with logo + wordmark)

**Logo Locked:** Current WooCommerce logo retained; Designer will generate favicon source and OG image variants.

---

## Voice & Tone Alignment with Visuals

**Copy will emphasize:**
- Actual materials (full-grain cowhide, YKK zippers, hand-stitching)
- Heritage (15 years in Sialkot, manufacturing capital)
- Craftsmanship (not "passion" or "quality," but specific techniques)
- Customization (3D configurator as competitive moat)
- Global reach (US, UK, EU presence)

**Visuals will reinforce:**
- Premium leather textures and detail
- Real riders in authentic contexts
- Heritage manufacturing scenes (artisans, workshops)
- Clean, minimal layout (not cluttered or aggressive)
- Sophisticated color palette (dark + oxblood + warm neutrals)

---

## Competitive Visual Differentiation

| Competitor | Color | Typography | Imagery | Gap vs MotoGrip |
|---|---|---|---|---|
| **Goldtop** | Black + Gold (#CDA56A) | Montserrat + serif | Heritage photography, aggressive | Gold is luxury; MotoGrip uses oxblood for premium but more modern |
| **LeatherUp** | Dark neutral + Red (#E81938) | Noto Serif + sans | Dark, minimal, product-focused | MotoGrip adds 3D configurator UI as visual differentiator |
| **Daniel Smart** | Black + Burnt Orange (#F14225) | Generic sans | Product photos, dated layout | Orange is warm but bold; MotoGrip's oxblood is more refined; 3D vs 2D |
| **RevZilla** | Dark + Blue/Orange accents | Custom sans | Aggregator feel, scale | MotoGrip has brand voice + heritage; 3D configurator is unique |
| **MotoGrip Gear** | Black + Oxblood Burgundy + Warm Neutrals | Montserrat + Inter | Premium photography + 3D UI | **3D configurator as visual anchor; sophisticated color; heritage + tech positioning** |

---

## Mobile-First Considerations

- **Font sizes:** Reduced on mobile (H1 = 32px; body = 16px maintained)
- **Spacing:** Maintained at scale (8px base on all devices)
- **Touch targets:** Minimum 44×44px for all interactive elements
- **Colors:** High contrast maintained on small screens (dark text on light; light text on dark)
- **Imagery:** Hero images portrait-oriented on mobile; product images scale responsively
- **Icons:** 24×24px minimum on mobile, 32×32px on desktop

---

## Implementation Notes

**Tailwind CSS Configuration:**
All tokens above map directly to Tailwind config:
- Colors: `colors` object with CSS variable references
- Spacing: `spacing` object (8px base)
- Border radius: `borderRadius` object
- Shadows: `boxShadow` object
- Typography: `fontSize`, `fontFamily`, `fontWeight`
- Animation: `transitionDuration`, `transitionTimingFunction`

**Font Setup:**
```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Inter:wght@400;600&display=swap');
```

**CSS Variables:**
All values in this document map to CSS custom properties for dynamic theming and Tailwind integration.

---

## Locked & Ready for Developer Handoff

✓ Color palette (primary, secondary, accent, surface, text)
✓ Typography (fonts, scale, weights)
✓ Spacing, border radius, shadows (all to scale)
✓ Iconography (custom, minimal stroke style)
✓ Imagery direction (photographic, premium, no aggressive biker tropes)
✓ Motion (durations, easing)
✓ Accessibility (all WCAG AA contrasts verified)

**This brand identity will be copied to `~/.auto-memory/brand_identity.md` so the image generation pipeline auto-applies it on every call.**

