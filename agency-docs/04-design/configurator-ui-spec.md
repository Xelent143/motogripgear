# 3D Configurator UI Specification
**MotoGrip Gear**

---

## Overview

The 3D Configurator is THE MEMORABLE DIFFERENCE. This UI specification describes every interaction, state, color, spacing, and animation required to make the configurator feel premium-luxury (like a Savile Row bespoke tailor or Hermès atelier designer tool), not cheap or industrial.

---

## Core Principle: Luxury Product Designer Tool

**Not a t-shirt printer. Not a casual customizer. This is a luxury leather goods design experience.**

**Visual Language:**
- Clean, minimal, product-focused
- Responsive, instant feedback (no lag)
- Smooth, refined animations
- Premium typography + spacing
- Immersive 3D viewport

---

## Layout Overview

### Desktop (1200px+)

```
┌─────────────────────────────────────────────────────┐
│              NAVBAR (sticky)                        │
├──────────────────────┬──────────────────────────────┤
│                      │                              │
│  3D Canvas (2/3)     │  Control Panel (1/3, sticky) │
│  [THREE.JS Canvas]   │  [Color, Material, etc.]     │
│  Responsive, fills   │                              │
│  available space     │  Price Summary               │
│                      │  [Add to Cart]               │
│                      │                              │
└──────────────────────┴──────────────────────────────┘
│ RELATED PRODUCTS (below, full-width)                │
└─────────────────────────────────────────────────────┘
```

### Mobile (< 768px)

```
┌──────────────────────┐
│ NAVBAR (sticky)      │
├──────────────────────┤
│  3D Canvas (full)    │
│  [THREE.JS Canvas]   │
│                      │
│ CONTROL PANEL        │
│ (scrollable)         │
├──────────────────────┤
│ [Price Summary]      │ ← Sticky footer
│ [Add to Cart]        │
└──────────────────────┘
```

---

## 3D Canvas Section

### Visual Specifications

**Canvas Container:**
- **Background:** `--surface-base` (#1F1F1F)
- **Border:** None (canvas fills to edges)
- **Responsive:** Scales to available width/height
- **Aspect Ratio:** 1:1 on mobile, flexible on desktop

**3D Model:**
- **Initial View:** 3/4 angle (shows front, side, detail)
- **Lighting:** Dynamic, follows mouse (subtle, not distracting)
- **Model Quality:** Draco-compressed GLB file, <2MB
- **Texture Resolution:** 2K×2K (desktop) | 1K×1K (mobile)

### Interaction Hints

**First-Time User Experience:**
- Visual hint overlays (first load only):
  - "Drag to rotate"
  - "Scroll to zoom"
  - "Right-click to pan" (desktop only)
  - Fades after 3 seconds or first interaction
- Touch device hint: "Pinch to zoom" (fades after pinch)

### Controls (Within Canvas Area)

**Reset View Button:**
- **Position:** Top-left corner, 8px margin
- **Style:** Icon-only button (circular, 44×44px)
- **Icon:** Curved arrow (reset/refresh symbol)
- **Background:** rgba(45, 27, 31, 0.8) (semi-transparent oxblood)
- **Hover:** opacity 1.0
- **Color:** White
- **Tooltip:** "Reset view" (appears on hover)

**Loading State:**
- **Indicator:** Centered spinner (3 seconds max)
- **Text:** "Loading your custom jacket..." (small, centered below spinner)
- **Animation:** Subtle pulse, not aggressive

**Error State:**
- **Background:** Fallback static image gallery
- **Message:** "3D viewer unavailable" + error details
- **CTA:** "Contact support" or "Use 2D gallery"
- **Fallback:** Color picker and material selector still functional

---

## Control Panel Section

### Overall Styling

- **Background:** `--surface-muted` (#2A2A2A)
- **Border:** 1px solid rgba(255, 255, 255, 0.1) (subtle top border on mobile)
- **Padding:** `--space-md` (16px) on mobile | `--space-lg` (24px) on desktop
- **Overflow:** Scrollable on mobile (below canvas), fixed on desktop (sticky scroll)
- **Width:** 100% on mobile | 33% on desktop
- **Max Height (desktop):** 100vh (fits viewport, sticky scroll within panel)

### Section Headers

**Typography:**
- **Font:** H5 (Montserrat Bold)
- **Size:** 16px (desktop) | 14px (mobile)
- **Color:** `--text-primary` (#1A1A1A)
- **Margin Below:** `--space-sm` (8px)
- **Weight:** 600 (SemiBold)

---

## Control Subsections

### 1. Product Name / Breadcrumb

**Top of Panel:**
```
Breadcrumb: Home > Shop > Jackets > [Product Name]
Product Name: "Classic Biker Jacket" (clickable → /product/[id]/)
```

**Styling:**
- **Breadcrumb Font:** body-sm (14px), color `--text-secondary` (#5A5A5A)
- **Product Name Font:** H4 (24px), color `--text-primary`, bold
- **Link Color:** `--brand-accent` (#2D1B1F) on hover

---

### 2. Color Picker

**Section Title:** "Leather Color"

**Swatch Grid:**
- **Layout:** 3 columns (mobile) | 4-5 columns (desktop)
- **Swatch Size:** 50×50px
- **Gap Between Swatches:** `--space-sm` (8px)
- **Color Options:** 6-10 colors
  - Black (default)
  - Dark Brown
  - Cognac
  - Deep Burgundy
  - Tan
  - Oxblood Red
  - Navy
  - Others per inventory

**Swatch States:**

**Unselected:**
- **Background:** Full color
- **Border:** 2px solid transparent
- **Border-radius:** 4px
- **Cursor:** pointer
- **Hover:** Brightness +10%, border color rgba(255, 255, 255, 0.2)

**Selected:**
- **Border:** 2px solid #FFFFFF (white)
- **Box-shadow:** 0 0 0 1px `--brand-accent` (outer accent ring)
- **Checkmark:** White ✓ in top-right corner

**Color Name Tooltip:**
- **Position:** Shows on hover (small tooltip below swatch)
- **Font:** caption (11px), color white
- **Background:** rgba(26, 26, 26, 0.9)
- **Padding:** 4px 8px
- **Border-radius:** 3px
- **Examples:** "Black", "Cognac", "Deep Burgundy"

**Real-Time Update:**
- Jacket model color changes instantly when swatch clicked (no delay)

---

### 3. Material / Leather Type Selector

**Section Title:** "Leather Type"

**Options (Radio Buttons):**
```
⊙ Full-Grain Cowhide (default, selected)
   Description: Premium durability. Ages beautifully. Most durable choice.

○ Top-Grain Leather
   Description: Softer feel, easier to break in. Slightly less durable but more pliable.

○ Suede
   Description: Matte, velvety luxury. Premium aesthetic. Requires careful care.

○ Nubuck
   Description: Ultra-soft napped texture. Luxury feel, premium pricing.
```

**Styling:**

**Radio Button:**
- **Size:** 20×20px
- **Unselected:** Border 2px solid rgba(255, 255, 255, 0.2), background transparent
- **Selected:** Background `--brand-accent` (#2D1B1F), dot center white
- **Margin-right:** `--space-sm` (8px)
- **Cursor:** pointer

**Label:**
- **Font:** body (16px)
- **Color:** `--text-primary` (#1A1A1A)
- **Margin-bottom:** `--space-xs` (4px)

**Description (Expandable/Always Visible):**
- **Font:** body-sm (14px)
- **Color:** `--text-secondary` (#5A5A5A)
- **Margin-left:** 28px (aligns under text, below radio)
- **Margin-top:** 4px
- **Margin-bottom:** `--space-md` (16px)

**Price Impact (if applicable):**
- **Font:** label (12px, semi-bold)
- **Color:** `--brand-accent` (#2D1B1F)
- **Format:** "Suede (+£30)" displayed inline after description
- **Updates in real-time:** Price summary updates instantly

**Real-Time Update:**
- Texture on 3D model changes (shine, bumpiness) when material selected

---

### 4. Patches & Hardware Customization

**Section Title:** "Patches & Hardware"

**Subsection A: Patches**
```
"Patch Styles" (optional label)
[Thumbnail Grid: 3-5 patches, 60×60px each, swipeable on mobile]

Patch thumbnails show small images:
├─ Skull patch
├─ Flames patch
├─ Stripes patch
├─ Logo patch
└─ Custom emblem
```

**Swatch Styling (Patch):**
- **Size:** 60×60px
- **Border-radius:** 4px
- **Selected:** 2px white border + accent ring
- **Unselected:** Transparent border
- **Opacity on deselect:** 0.6 (muted)

**Patch Placement (Optional Indicator):**
- **Visual guide:** Small diagram showing 2-3 placement zones
  - Shoulders
  - Back
  - Sleeves
- **Font:** body-sm (14px), color `--text-secondary`

**Subsection B: Zipper Color**
```
"Zipper Color"
[Silver ▼] (dropdown)
Options: Silver, Gold, Black, Copper
```

**Dropdown Styling:**
- **Background:** `--surface-base` (#1F1F1F)
- **Border:** 1px solid rgba(255, 255, 255, 0.1)
- **Padding:** 12px 16px
- **Border-radius:** 4px
- **Font:** body (16px), color `--text-primary`
- **Icon:** Chevron-down (right side)
- **Hover:** Border color rgba(255, 255, 255, 0.2)
- **Focused:** Border 2px solid `--brand-accent`

**Dropdown Menu:**
- **Background:** `--surface-light` (#F5F3F0)
- **Border:** 1px solid rgba(0, 0, 0, 0.1)
- **Border-radius:** 4px
- **Item padding:** 12px 16px
- **Item hover:** Background `--brand-accent`, text white
- **Selected item:** Font-weight 600, text `--brand-accent`

**Subsection C: Buttons/Snaps**
```
"Button Color"
[Gold ▼] (dropdown, same styling as zipper)
```

---

### 5. Size Selector

**Section Title:** "Size"

**Button Group (Segmented):**
```
[XS] [S] [M] [L] [XL] [XXL]
```

**Button Styling:**

**Unselected:**
- **Background:** `--surface-base` (#1F1F1F)
- **Border:** 1px solid rgba(255, 255, 255, 0.1)
- **Color:** `--text-primary`
- **Font:** label (12px, semi-bold)
- **Padding:** 8px 12px
- **Width:** auto (flex container wraps)

**Selected:**
- **Background:** `--brand-accent` (#2D1B1F)
- **Color:** white
- **Border:** 2px solid `--brand-accent`

**Group Layout:**
- **Display:** flex
- **Gap:** 4px (tight grouping)
- **Wrap:** yes (multiline on mobile)

**Size Guide Link:**
```
[View Size Guide] (text link below buttons)
```
- **Font:** body-sm (14px)
- **Color:** `--brand-accent`
- **Hover:** text-decoration underline
- **Link:** `/sizing-guide/` (opens modal or new page)

---

### 6. Quantity Selector

**Section Title:** "Quantity"

**Input Group:**
```
[−] 1 [+]
```

**Minus Button:**
- **Size:** 44×44px (touch-friendly)
- **Icon:** Minus sign (−)
- **Background:** `--surface-base` (#1F1F1F)
- **Border:** 1px solid rgba(255, 255, 255, 0.1)
- **Border-radius:** 4px (left side only)
- **Color:** `--text-primary`
- **Cursor:** pointer
- **Disabled State:** opacity 0.5, cursor not-allowed (when qty = 1)

**Input Field:**
- **Size:** 44px height, 50px width
- **Type:** number
- **Value:** 1 (default, min 1, max 99)
- **Border:** 1px solid rgba(255, 255, 255, 0.1)
- **Border-radius:** 0 (no radius; continuous with buttons)
- **Text-align:** center
- **Font:** body (16px), `--text-primary`
- **Padding:** 0 (text centered)

**Plus Button:**
- **Size:** 44×44px
- **Icon:** Plus sign (+)
- **Border-radius:** 4px (right side only)
- **Other styling:** Same as minus button

**Layout:**
- **Display:** flex
- **Align:** center

---

### 7. Price Summary (Sticky on Mobile)

**Pricing Details:**
```
Leather Jacket:        £150 GBP
Suede upgrade:         +£30
Custom patches:        +£25
─────────────────────────────
Subtotal:              £205 GBP
Est. Shipping (to UK): £20 GBP
═════════════════════════════
TOTAL:                 £225 GBP

Currency: [GBP ▼]
Qty: 1
```

**Font/Color Styling:**

**Base Price Line:**
- **Font:** body (16px), `--text-secondary`
- **Alignment:** space-between (label left, price right)

**Customization Fee Lines:**
- **Font:** body-sm (14px), color `--text-secondary`
- **Price Color:** `--brand-accent` (to highlight additions)
- **Format:** "+£30" (green-tinted or accent color)

**Subtotal:**
- **Font:** body (16px), color `--text-primary`, semi-bold
- **Border-top:** 1px solid rgba(255, 255, 255, 0.1)
- **Margin-top:** `--space-sm` (8px)
- **Padding-top:** `--space-sm` (8px)

**Shipping Line:**
- **Font:** body-sm (14px), `--text-secondary`
- **Updates dynamically:** Based on customer location (country dropdown)

**TOTAL (Bold Emphasis):**
- **Font:** H4 (28px), color white, bold (700 weight)
- **Border-top:** 2px solid `--brand-accent` (double line)
- **Margin-top:** `--space-md` (16px)
- **Padding-top:** `--space-md` (16px)
- **Alignment:** right-aligned

**Currency Selector:**
- **Font:** label (12px)
- **Dropdown:** [GBP ▼] (selects between GBP, USD, EUR)
- **Position:** Below total, small
- **Updates pricing:** Instantly recalculates when currency changes

**Quantity Display:**
- **Font:** label (12px), `--text-secondary`
- **Format:** "Qty: 1" (read-only display; qty input above)

**Mobile (Sticky Footer):**
- **Position:** fixed bottom 0
- **Background:** `--surface-muted` (#2A2A2A) with top border
- **Shadow:** `--shadow-lg` (elevated appearance)
- **Padding:** `--space-md` (16px)
- **Z-index:** 10 (above scroll content)
- **Animation:** Slides up from bottom on page load

---

### 8. Add-to-Cart Button

**Button Style:**
- **Type:** Primary CTA
- **Background:** `--brand-accent` (#2D1B1F)
- **Text:** "Add to Cart", color white
- **Size:** 48px height (mobile) | full-width
- **Padding:** `--space-md` (16px)
- **Font:** body (16px), bold (700)
- **Border-radius:** `--radius-md` (8px)
- **Box-shadow:** `--shadow-md` (default)
- **Cursor:** pointer

**States:**

**Hover:**
- **Background:** opacity 0.9 (slightly dimmer)
- **Box-shadow:** `--shadow-lg` (elevated)
- **Transition:** 100ms ease-out

**Active (Pressed):**
- **Transform:** scale(0.98) (slight shrink)
- **Box-shadow:** `--shadow-sm` (reduced)

**Loading:**
- **Text:** Hidden (replaced with spinner)
- **Spinner:** Centered, white, 24px
- **Cursor:** wait
- **Button disabled:** true (no clicking during load)

**Success State (After Add):**
- **Text:** "Added!" (brief message, 1-2 seconds)
- **Icon:** Checkmark (✓)
- **Background:** `--color-success` (#2D5A3D)
- **Then reverts:** Button text changes to "Continue Shopping" or returns to "Add to Cart"

**Placement (Mobile):**
- **Position:** Sticky to bottom (above footer, in price summary container)
- **Full-width:** yes

**Placement (Desktop):**
- **Position:** Below price summary, full panel width
- **Not sticky:** Scrolls naturally with control panel

---

### 9. Secondary CTAs

**Below Add-to-Cart:**
```
[Save for Later]    [Share Design]
(text links, spaced)
```

**Save for Later:**
- **Font:** body-sm (14px)
- **Color:** `--brand-accent` (#2D1B1F)
- **Icon:** Heart (♥) or star
- **Hover:** text-decoration underline
- **Action:** Saves custom design to wishlist (requires login)

**Share Design:**
- **Font:** body-sm (14px)
- **Color:** `--brand-accent`
- **Icon:** Share/arrow
- **Action:** Generates shareable URL + copy-to-clipboard button
- **Modal/Popover:** Shows share options (link, QR code, social)

**"View in AR" (Future):**
- **Font:** body-sm (14px)
- **Color:** `--text-secondary` (grayed out, not yet active)
- **Action:** Placeholder for future AR feature

---

### 10. Why Customize Section (Collapsible)

**Below CTAs:**
```
[▼] Why Customize?
"Get exactly the jacket you want. No compromises on color, material, or style.
 See your design in 3D before you buy. Instant preview, zero surprises.
 Unlimited customization options to match your unique style."

[Questions? Contact us →] (link to /contact/)
```

**Styling:**
- **Header Font:** H6 (16px, bold)
- **Content Font:** body-sm (14px)
- **Icon:** Chevron (▼ expanded, ▶ collapsed)
- **Chevron color:** `--brand-accent`
- **Margin-top:** `--space-md` (16px)
- **Padding:** `--space-md` (16px) inside expandable area
- **Background:** rgba(45, 27, 31, 0.1) (very subtle accent tint)
- **Border-radius:** `--radius-md` (8px)

**Expanded State:**
- **Chevron:** Rotates 180°
- **Content:** Visible, smooth slide-down animation (200ms ease-out)

**Collapsed State:**
- **Content:** Hidden
- **Chevron:** Points right (▶)

---

## Related Products Section (Below Configurator)

### Desktop Layout

```
┌────────────────────────────────────────────────────┐
│ EXPLORE RELATED PRODUCTS (H2)                     │
│ [← Prev]                                [Next →]  │
│ ┌─────────┬─────────┬─────────┬─────────┐         │
│ │ [IMG]   │ [IMG]   │ [IMG]   │ [IMG]   │ (4 items)
│ │ Vest    │ Chaps   │ Pants   │ Shirt   │         │
│ │ £120    │ £140    │ £180    │ £90     │         │
│ │ ★★★★★  │ ★★★★★  │ ★★★★★  │ ★★★★★  │         │
│ │ [View]  │ [View]  │ [View]  │ [View]  │         │
│ │ [↻]     │ [↻]     │ [↻]     │ [↻]     │ ← Customize
│ └─────────┴─────────┴─────────┴─────────┘         │
└────────────────────────────────────────────────────┘
```

### Mobile Layout

```
[← Prev]  [Next →]
┌────────────────────────┐
│ [IMG]                  │
│ Vest Name              │
│ £120 GBP               │
│ ★★★★★ (42)             │
│ [View Details]         │
│ [Customize This]       │
└────────────────────────┘
```

### Card Styling

**Product Card:**
- **Background:** `--surface-muted` (#2A2A2A)
- **Border-radius:** `--radius-md` (8px)
- **Box-shadow:** `--shadow-md`
- **Padding:** `--space-md` (16px)
- **Hover:** Box-shadow `--shadow-lg`, transform translateY(-4px), transition 200ms ease-out

**Image:**
- **Size:** Full-width card width
- **Aspect:** 1:1 (square)
- **Border-radius:** 4px
- **Margin-bottom:** `--space-md` (16px)

**Product Name:**
- **Font:** H6 (16px, bold)
- **Color:** `--text-primary`
- **Margin-bottom:** 4px

**Price:**
- **Font:** body (16px, semi-bold)
- **Color:** `--brand-accent`

**Rating:**
- **Font:** body-sm (14px)
- **Color:** `--text-secondary`

**Button Group:**
- **Layout:** flex, gap `--space-sm` (8px)
- **[View Details]:** Secondary button, half-width
- **[Customize This]:** Primary button, half-width, accent color
- **Button height:** 36px (smaller, card context)
- **Font:** 12px (label)

---

## Animations & Transitions

### Model Loading

**Timeline:**
1. Spinner appears (center canvas)
2. Message: "Loading your custom jacket..." (below spinner)
3. Model fades in (200ms ease-out)
4. Spinner/message fades out

**Spinner:**
- **Size:** 32×32px
- **Color:** white
- **Animation:** 1 rotation per 2 seconds, infinite
- **Easing:** linear

### Color/Material Changes

**Transition:** Real-time (no loading state, instantaneous update)
- **Swatch to Model:** Color changes on 3D model instantly when swatch clicked
- **Texture Update:** Material texture transitions smoothly (200ms ease-out)

### Button States

**Hover → Active:**
- **Duration:** 100ms
- **Easing:** ease-out

**Add to Cart Loading:**
- **Spinner appears:** 100ms fade-in
- **Duration:** ~1 second (typical add-to-cart latency)

**Add to Cart Success:**
- **Color change:** 200ms fade (to green)
- **Message:** "Added!" (stays 2 seconds)
- **Revert:** 200ms fade back to "Continue Shopping" or "Add to Cart"

### Accordion Expand/Collapse

- **Duration:** 200ms
- **Easing:** ease-out
- **Content slides down/up**
- **Chevron rotates 180°**

---

## Mobile Specific Behavior

### Orientation Changes (Landscape)

**Landscape Mobile (768px width, landscape):**
- **3D Canvas:** Left 50% of screen
- **Control Panel:** Right 50%, scrollable
- **Price Summary:** Remains sticky to bottom-right
- **Related Products:** Below, full-width

### Touch Interactions

**Drag to Rotate:**
- **Feedback:** Subtle cursor change (grab/grabbing)
- **Performance:** 60 FPS (smooth rotation)

**Pinch to Zoom:**
- **Sensitivity:** Moderate (not too sensitive, not too slow)
- **Min zoom:** 50%, Max zoom: 200%
- **Feedback:** Haptic (if available; subtle vibration on pinch)

**Tap to Select:**
- **Feedback:** Color/material swatch highlights immediately
- **No delay:** Instant visual feedback

---

## Accessibility in Configurator

### ARIA Labels

```html
<!-- 3D Canvas -->
<canvas 
  id="3d-viewport"
  role="region"
  aria-label="Interactive 3D leather jacket preview. Drag to rotate, pinch to zoom, right-click to pan."
></canvas>

<!-- Color Picker -->
<fieldset aria-label="Leather Color Selection">
  <legend>Leather Color</legend>
  <!-- swatches -->
</fieldset>

<!-- Material Selector -->
<fieldset aria-label="Leather Type Selection">
  <legend>Leather Type</legend>
  <!-- radio buttons -->
</fieldset>

<!-- Price Summary -->
<div aria-live="polite" aria-label="Price Summary">
  <!-- price details that update dynamically -->
</div>
```

### Keyboard Navigation

- **Tab order:** Logical flow (swatches → materials → patches → size → qty → add-to-cart)
- **Enter:** Add to cart (when focused)
- **Escape:** Close any open dropdown
- **Arrow keys:** Navigate within color swatches (arrow left/right), material options (arrow up/down)

### Focus States

- **All controls:** Visible focus ring (3px outline, `--brand-accent` color)
- **Swatches:** Focus ring appears around entire swatch
- **Dropdowns:** Focus ring on dropdown button
- **Buttons:** Focus ring inset or outline, clearly visible

---

## Performance Targets

- **3D Model Load:** < 3 seconds
- **Rotation Response:** < 16ms (60 FPS)
- **Color Update:** Instant (real-time)
- **Mobile 3D:** 30+ FPS (acceptable battery drain)
- **Fallback Load (if WebGL fails):** 2D gallery loads instantly

---

## Error Handling

### WebGL Not Supported

```
[Default Product Gallery]
Image gallery displays static 2D images
Color picker still functional
Material selector still functional
User can customize without 3D
"Want to see in 3D? Update your browser"
```

### Model Load Failure

```
[Error Message]
"3D viewer unavailable. Using product gallery instead."
[Retry] button
All other controls (color, material, size) still functional
Add to cart still works
```

---

## Summary: Why This Feels Premium

1. **Instant Feedback:** No lag, no loading between actions
2. **Refined UI:** Minimal, dark, sophisticated design tokens
3. **Touch-Friendly:** 44×44px buttons, responsive gestures
4. **Immersive 3D:** Real-time leather texture visualization
5. **Clear Pricing:** Real-time price updates, transparent fee breakdown
6. **Accessibility:** Keyboard-navigable, screen-reader friendly
7. **Performance:** Smooth 60 FPS on desktop, 30+ FPS on mobile
8. **Animations:** Smooth 200-300ms transitions, no jarring jumps
9. **Error Handling:** Graceful fallbacks, never broken experience

This is NOT an afterthought. This IS the brand.

