# Wireframe — Customize (3D Configurator) Page
**MotoGrip Gear**

---

## CRITICAL NOTE: This is THE HERO PAGE

The 3D configurator is MotoGrip's memorable difference. This page design is premium-luxury, responsive, performant, and immersive. Every interaction feels refined and high-end (like a luxury product designer tool, not a cheap t-shirt printer).

---

## Mobile Layout (Portrait < 768px)

```
┌───────────────────────────────────┐
│      NAVBAR (sticky, compact)    │
│  Logo | Hamburger | Cart (1)     │
├───────────────────────────────────┤
│ Breadcrumb: Home > Shop > Jackets │
│ > Customize                       │
├───────────────────────────────────┤
│                                   │
│   3D CANVAS (Full Width)          │
│   [THREE.JS 3D VIEWPORT]          │
│   Display: jacket model           │
│   Aspect: 1:1 square              │
│   Height: 60vh (viewport units)   │
│   Controls:                       │
│   • Drag to rotate (visible hint) │
│   • Pinch to zoom (visible hint)  │
│   [Reset View] button (top-left)  │
│                                   │
├───────────────────────────────────┤
│ CONTROL PANEL (scrollable)        │
│                                   │
│ Product Name                      │
│ "Classic Biker Jacket"            │
│                                   │
│ COLOR PICKER                      │
│ "Leather Color"                   │
│ ┌──┬──┬──┬──┬──┬──┐              │
│ │██│██│██│██│██│██│ (3 cols)     │
│ │Bl│Br│Co│Bu│Ta│Ox│ swipeable   │
│ └──┴──┴──┴──┴──┴──┘              │
│ Selected: Black (checkmark)       │
│                                   │
│ MATERIAL SELECTOR                 │
│ "Leather Type"                    │
│ [⊙ Full-Grain] (selected)        │
│ [○ Top-Grain]                    │
│ [○ Suede]                        │
│ [○ Nubuck]                       │
│ Description (expandable):         │
│ "Full-Grain: Premium durability..."
│                                   │
│ PATCHES & HARDWARE                │
│ "Customize Your Look"             │
│ [Patch thumbnails: 3-col grid]   │
│ 6 small patch images (60×60px)   │
│ (swipeable horizontally)          │
│                                   │
│ Zipper Color                      │
│ [Silver ▼]                        │
│                                   │
│ Buttons/Snaps                     │
│ [Silver ▼]                        │
│                                   │
│ SIZE SELECTOR                     │
│ [XS] [S] [M] [L] [XL] [XXL]      │
│ Selected: L (highlighted)         │
│ [View Size Guide]                 │
│                                   │
│ QUANTITY                          │
│ [−] 1 [+]                        │
│                                   │
├───────────────────────────────────┤
│ PRICE SUMMARY (sticky footer)     │
│ Base:              £150 GBP       │
│ Suede upgrade:     +£30           │
│ Custom patches:    +£25           │
│ ───────────────────────────       │
│ Subtotal:          £205 GBP       │
│ Est. Shipping:     £20 GBP        │
│ ═════════════════════════════     │
│ TOTAL:             £225 GBP       │
│                                   │
│ Currency: [GBP ▼]                │
│ Qty: 1                            │
│                                   │
├───────────────────────────────────┤
│ [Add to Cart] (full-width, sticky)│
│ Color: --brand-accent             │
│ Font: 16px bold                   │
│ Padding: 16px                     │
│ Height: 48px                      │
│                                   │
├───────────────────────────────────┤
│ [Save for Later] [Share]          │
│ (secondary links)                 │
│                                   │
├───────────────────────────────────┤
│ WHY CUSTOMIZE? (collapsible)      │
│ [▼] Why Customize?                │
│ "Get exactly the jacket you want" │
│ "See it in 3D before you buy"     │
│ "Instant preview, zero surprises" │
│ [Questions? Contact us]           │
│                                   │
├───────────────────────────────────┤
│ RELATED PRODUCTS (carousel)       │
│ "Explore Related Products"        │
│ ┌────────────────────────┐       │
│ │ [IMG: related-product] │       │
│ │ Vest Name              │       │
│ │ £120 GBP               │       │
│ │ [View Details]         │       │
│ │ [Customize]            │       │
│ └────────────────────────┘       │
│ [← Prev] [Next →]                │
│                                   │
├───────────────────────────────────┤
│         FOOTER                    │
│ (standard footer layout)          │
└───────────────────────────────────┘
```

---

## Mobile Landscape Layout (768-1199px, Landscape)

```
┌──────────────────────┬──────────────────┐
│ Breadcrumb (compact) │ Product Name     │
├──────────────────────┼──────────────────┤
│                      │ Color Picker     │
│   3D Canvas          │ ┌─┬─┬─┬─┐       │
│   (60vh height)      │ │■│■│■│■│       │
│                      │ └─┴─┴─┴─┘       │
│                      │                  │
│ [Reset View]         │ Material:        │
│                      │ [Full-Grain  ▼]  │
│                      │                  │
│                      │ Patches:         │
│                      │ [patch grid]     │
│                      │                  │
│                      │ Size:            │
│                      │ [M] [L] [XL]     │
│                      │                  │
│                      │ Qty: [−] 1 [+]   │
│                      │                  │
│                      │ Price:  £225 GBP │
│                      │ [Add to Cart]    │
│                      │ [Save/Share]     │
├──────────────────────┴──────────────────┤
│ RELATED PRODUCTS (below viewport)       │
│ [carousel: related items]               │
└─────────────────────────────────────────┘
```

---

## Desktop Layout (≥1200px)

```
┌────────────────────────────────────────────────────────────────────┐
│                    NAVBAR (sticky top)                             │
│ Logo | Shop ↓ | 3D Customize | About | Blog | Contact | Cart (1) │
├────────────────────────────────────────────────────────────────────┤
│ Breadcrumb: Home > Shop > Leather Jackets > Classic Biker > Customize
├─────────────────────────────────┬────────────────────────────────┤
│                                 │                                │
│  3D CANVAS (LEFT 2/3, top)      │  CONTROL PANEL (RIGHT 1/3)    │
│  ┌───────────────────────────┐  │  ┌──────────────────────────┐ │
│  │                           │  │  │ Classic Biker Jacket     │ │
│  │  [THREE.JS VIEWPORT]      │  │  │                          │ │
│  │  Leather jacket in 3/4    │  │  │ LEATHER COLOR            │ │
│  │  view                     │  │  │ ┌─┬─┬─┬─┬─┬─┬─┬─┐       │ │
│  │  • Drag to rotate         │  │  │ │█│ │ │ │ │ │ │ │       │ │
│  │  • Scroll to zoom         │  │  │ │Bl│Br│Co│Bu│Ta│Ox│...│ │
│  │  • Right-click to pan     │  │  │ └─┴─┴─┴─┴─┴─┴─┴─┘       │ │
│  │                           │  │  │ Selected: Black           │ │
│  │  [Reset View] (top-left)  │  │  │                          │ │
│  │                           │  │  │ LEATHER TYPE             │ │
│  │  Lighting follows mouse   │  │  │ [⊙ Full-Grain Cowhide]  │ │
│  │  (reveals texture detail) │  │  │ Premium durability...     │ │
│  │                           │  │  │                          │ │
│  │ 60vh height               │  │  │ [○ Top-Grain Leather]    │ │
│  │ Responsive to window      │  │  │ Softer feel...            │ │
│  └───────────────────────────┘  │  │ [○ Suede]                │ │
│                                 │  │ [○ Nubuck]               │ │
│                                 │  │                          │ │
│                                 │  │ PATCHES & HARDWARE       │ │
│                                 │  │ ┌─┬─┬─┬─┬─┬─┐            │ │
│                                 │  │ │■│ │ │ │ │ │ patches   │ │
│                                 │  │ └─┴─┴─┴─┴─┴─┘            │ │
│                                 │  │                          │ │
│                                 │  │ Zipper Color             │ │
│                                 │  │ [Silver ▼]               │ │
│                                 │  │                          │ │
│                                 │  │ Buttons/Snaps            │ │
│                                 │  │ [Gold ▼]                 │ │
│                                 │  │                          │ │
│                                 │  │ SIZE                     │ │
│                                 │  │ [XS][S][M][L][XL][XXL]  │ │
│                                 │  │ [View Size Guide]        │ │
│                                 │  │                          │ │
│                                 │  │ QUANTITY                 │ │
│                                 │  │ [−] 1 [+]                │ │
│                                 │  │                          │ │
│                                 │  ├──────────────────────────┤ │
│                                 │  │ PRICE SUMMARY (sticky)   │ │
│                                 │  │ Base: £150 GBP           │ │
│                                 │  │ Suede: +£30              │ │
│                                 │  │ Patches: +£25            │ │
│                                 │  │ ─────────────────────    │ │
│                                 │  │ Subtotal: £205 GBP       │ │
│                                 │  │ Shipping: £20 GBP        │ │
│                                 │  │ ═════════════════════    │ │
│                                 │  │ TOTAL: £225 GBP          │ │
│                                 │  │ Currency: [GBP ▼]        │ │
│                                 │  │                          │ │
│                                 │  │ [Add to Cart]            │ │
│                                 │  │ [Save for Later]         │ │
│                                 │  │ [Share Design]           │ │
│                                 │  │                          │ │
│                                 │  │ WHY CUSTOMIZE?           │ │
│                                 │  │ Get exactly what you want│ │
│                                 │  │ See it in 3D before buy  │ │
│                                 │  │ [Questions? Contact us]  │ │
│                                 │  └──────────────────────────┘ │
├─────────────────────────────────┴────────────────────────────────┤
│ RELATED PRODUCTS (full-width below configurator)                 │
│ "Explore Related Products"                                       │
│ [← Prev]                                                [Next →] │
│ ┌─────────┬─────────┬─────────┬─────────┬─────────────┐         │
│ │ [IMG]   │ [IMG]   │ [IMG]   │ [IMG]   │ [IMG]       │         │
│ │ Vest    │ Chaps   │ Pants   │ Shirt   │ Bag         │         │
│ │ £120    │ £140    │ £180    │ £90     │ £75         │         │
│ │ [→]     │ [→]     │ [→]     │ [→]     │ [→]         │         │
│ └─────────┴─────────┴─────────┴─────────┴─────────────┘         │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                          FOOTER                                 │
│ Shop | Company | Geo Links | Customer Service | Legal | Social  │
│ Newsletter signup | Copyright                                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## 3D Canvas Specifications

### Technical

- **Technology:** Three.js + React Three Fiber
- **Model:** Leather jacket GLB (Draco-compressed, <2MB)
- **Lighting:** Dynamic, follows mouse (subtle, not distracting)
- **Canvas Size:**
  - Mobile: Full-width, 60vh height
  - Desktop: 2/3 width, 60vh height
  - Max width: 1200px
- **Performance:**
  - Model load: <3 seconds
  - Frame rate: 60 FPS desktop, 30+ FPS mobile
  - Responsive rotation: No lag, immediate feedback

### Interactions

- **Rotate:** Click + drag (mouse) | Touch drag (mobile)
- **Zoom:** Scroll wheel (mouse) | Pinch (mobile, 2-finger)
- **Pan:** Right-click + drag (mouse) | Arrow keys (keyboard)
- **Reset View:** Button in top-left corner returns to 3/4 view
- **Texture Sync:** When user changes material/color, 3D model updates in real-time

### Fallback

If WebGL not supported or model fails to load:
- Display static 2D product gallery (high-resolution images)
- Show color/material selector (still functional)
- Display error message + contact support link
- Add-to-cart remains functional

---

## Control Panel Specifications

### Color Picker
- **Layout:** Swatch grid (3 columns mobile, 4-5 desktop)
- **Swatch Size:** 50×50px with color name on hover
- **Selected State:** Border highlight + checkmark
- **Swatches Available:** 6-10 colors (Black, Brown, Cognac, Burgundy, Tan, Oxblood, Navy, etc.)
- **Real-time Update:** Jacket model color changes instantly when swatch clicked

### Material Selector
- **Layout:** Radio buttons (vertical stack)
- **Options:** Full-Grain (default), Top-Grain, Suede, Nubuck, [others based on inventory]
- **Description:** 2-3 sentence tooltip for each material
- **Price Impact Visible:** If Suede is +£50, show "Suede (+£50)"
- **Real-time Update:** Texture/shine on jacket changes when material selected

### Patches & Customization
- **Patch Grid:** 3-5 patch styles, displayed as 60×60px thumbnails (swipeable on mobile)
- **Patch Placement:** Visual indicator showing 2-3 placement zones (shoulders, back, sleeves)
- **Zipper Color Dropdown:** Silver, Gold, Black, Copper
- **Button/Snap Dropdown:** Silver, Black, Gold
- **Lining Color (if applicable):** Separate dropdown for interior color
- **Real-time Update:** All changes visible on 3D model instantly

### Size Selector
- **Layout:** Segmented buttons (horizontal) or dropdown
- **Sizes:** XS, S, M, L, XL, XXL
- **Size Guide Link:** "Not sure? View size guide" → `/sizing-guide/`
- **Selected State:** Highlighted with accent color

### Quantity Selector
- **Layout:** Minus button | number input | plus button
- **Minimum:** 1
- **Maximum:** 99
- **Default:** 1
- **Button Size:** 44×44px (touch-friendly)

### Price Summary (Sticky on Mobile)
- **Display:**
  - Base price (product)
  - Customization fees (itemized)
  - Subtotal
  - Estimated shipping (changes by country/destination)
  - **Total** (bold, large, 24-28px font)
- **Currency Selector:** Dropdown (GBP, USD, EUR)
- **Price Updates:** Real-time as user changes options
- **Position:** Sticky to bottom on mobile; fixed panel on desktop

### Add-to-Cart Button
- **Style:** Primary accent color (#2D1B1F)
- **Size:** 48px height, full-width (mobile) or 100% panel width (desktop)
- **Font:** 16-18px bold, white text
- **States:**
  - Default: solid background
  - Hover: opacity 0.9, shadow-md
  - Active: scale 0.98
  - Loading: spinner overlay, "Adding to cart..."
  - Success: "Added! Continue Shopping" or link to /cart/

### Secondary CTAs
- **Save for Later:** Saves custom design to wishlist (if user logged in)
- **Share This Design:** Generates shareable URL + copy-to-clipboard button
- **View in AR:** Future feature (placeholder link)

---

## Related Products Section

- **Layout:** Carousel (1 item mobile, 2-3 tablet, 4-6 desktop)
- **Cards:** Product image, name, price, rating, "View Details" + "Customize" buttons
- **Navigation:** Prev/Next arrows (or infinite scroll on mobile "Load More")
- **Auto-scroll:** No auto-advance; manual navigation only

---

## Design System Tokens

| Element | Token | Value |
|---------|-------|-------|
| Canvas height | 60vh | Viewport-relative |
| Control panel width (desktop) | 33% | 1/3 of screen |
| Swatch size | 50×50px | Color picker |
| Button height | 48px | Mobile, 44px tablet |
| Section spacing | `--space-md` to `--space-lg` | 16-24px |
| Accent color | `--brand-accent` | #2D1B1F |
| Text primary | `--text-primary` | #1A1A1A |
| Background | `--surface-base` | #1F1F1F |
| Card background | `--surface-muted` | #2A2A2A |

---

## Accessibility Requirements

- [ ] 3D canvas has alt text description (not visible but in DOM)
- [ ] All controls labeled with `<label>` elements
- [ ] Color picker labels text (not just color)
- [ ] Keyboard navigation: Tab through controls
- [ ] Screen reader announcements for model loading + customization changes
- [ ] Contrast ratios: All text meets WCAG AA (4.5:1)
- [ ] Focus rings: Visible on all interactive elements
- [ ] Reduced motion: Skip animations for users with `prefers-reduced-motion`

---

## Mobile Performance Considerations

- **Model Complexity:** Lower polygon count for mobile (20k-30k triangles vs 50k desktop)
- **Texture Resolution:** 1K×1K max on mobile (vs 2K×2K desktop)
- **Lazy Load:** Model loads after user scrolls into view or on-demand
- **Battery:** Limit frame rate to 30 FPS on mobile (saves battery)
- **Bandwidth:** Draco compression required for GLB file

---

## CTA Funnel

✅ **Primary CTA:** "Add to Cart" → Adds custom design to cart, navigates to `/shop/` (or checkout if user logs in)
✅ **Secondary:** "Save for Later" → Saves design to account wishlist
✅ **Related Products:** "Customize This" → `/customize/?product=[product-id]`

---

## Why This Page Is Premium

1. **Immersive 3D:** Real-time 3D preview (not 2D image gallery) is industry-leading
2. **Responsive Performance:** Works smoothly on mobile, tablet, desktop (rare for 3D)
3. **Real-time Feedback:** Every color/material change visible instantly in 3D
4. **No Surprises:** User sees EXACTLY what they're ordering before checkout
5. **Luxury UI:** Loading speed, smooth interactions, gorgeous lighting — feels high-end
6. **Touch-Friendly:** All controls optimized for mobile (44×44px buttons, swipeable grids)

This is NOT a cheap t-shirt printer. This is a **luxury product designer tool.**

