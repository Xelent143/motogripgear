# Customize (3D Configurator) Page Spec
**MotoGrip Gear**

**Purpose:** THE HERO PAGE. Enable interactive, real-time 3D customization of leather jackets. This is the memorable difference incarnate — no competitor in motorcycle apparel has this.

---

## Page Layout

### Layout Structure (Responsive)
**Desktop (1200px+):**
- Left 2/3: 3D canvas (Three.js leather jacket model)
- Right 1/3: Controls panel (color picker, material selector, patches, hardware, price calculator, add-to-cart)

**Tablet (768px–1199px):**
- Top 2/3: 3D canvas
- Bottom 1/3: Controls panel (horizontal scrolling if needed)

**Mobile (<768px):**
- Full width: 3D canvas (swipe to rotate/zoom)
- Below: Horizontal scrollable controls panel (color picker, materials, patches)
- Bottom: Price summary + add-to-cart button (sticky footer)

---

## 3D Canvas Section (Left / Top)

### 3D Viewport
**Technology:** Three.js + React Three Fiber

**Content Needed:**
- Leather jacket 3D GLB model (client will provide)
- Initial state: Black leather biker jacket, neutral lighting, 3/4 view (to show front, side, sleeve detail)
- Interactive controls:
  - **Mouse/Touch:** Drag to rotate, scroll/pinch to zoom, right-click to pan
  - **Mobile:** Two-finger drag to rotate, pinch to zoom
- Responsive canvas (fills available space on all screen sizes)

**Interaction Features:**
1. **Rotation:** User drags to rotate jacket 360°. Smooth, responsive (no lag).
2. **Zoom:** Scroll wheel (desktop) or pinch (mobile) zooms in/out. Min 50% zoom, max 200%.
3. **Pan:** Right-click drag (desktop) or keyboard arrow keys to pan view.
4. **Reset View:** Button to return to default 3/4 view (e.g., "Reset View" button in top-left corner of canvas)
5. **Lighting:** Dynamic lighting that follows user's mouse (subtle; not distracting). Reveals texture detail as user rotates.

**Performance Requirements:**
- Model load time: <3 seconds (use Draco compression, lazy loading)
- Frame rate: 60 FPS on desktop, 30+ FPS on mobile
- Responsive: Immediately react to user input (no delay in rotation)
- Fallback: If WebGL fails, display high-quality static 2D image gallery instead

**Mobile Considerations:**
- Portrait orientation: Full-screen 3D canvas
- Landscape orientation: 3D canvas left, controls panel right (split screen)
- Touch controls clearly labeled or tooltip-hinted
- Pinch-to-zoom should feel natural (not too sensitive)

---

## Controls Panel Section (Right / Bottom)

### 1. Product Selection (Header)
**Content Needed:**
- Current product name (e.g., "Classic Biker Jacket", "Cafe Racer", "Touring Vest")
- Breadcrumb: Home > Shop > Jackets > [Product Name]
- Option to return to /shop/ or select a different product

**Mobile Considerations:** Compact display; maybe hide breadcrumb on mobile.

---

### 2. Color Picker (Primary Customization)
**Content Needed:**
- Section headline: "Leather Color"
- Color swatch grid showing available colors (e.g., 6–10 color options):
  - Black (default)
  - Dark Brown
  - Cognac
  - Deep Burgundy
  - Tan
  - Oxblood Red
  - Navy
  - [Others based on available inventory]
- Each swatch: Color name on hover, small color patch (50×50px)
- Selected swatch highlighted with border or checkmark
- Real-time preview: Jacket in 3D canvas updates instantly as user selects color

**Voice Notes:** Color names should be descriptive (not generic "Color 1"). Names like "Cognac," "Burgundy," "Oxblood" reinforce premium positioning.

**Mobile Considerations:** 3-column grid on mobile (3 colors per row), 4–5 columns on desktop. Swipe-able if more than 8 colors.

---

### 3. Material/Texture Selector (Secondary)
**Content Needed:**
- Section headline: "Leather Type"
- Radio buttons or dropdown with options (e.g.):
  - Full-Grain Cowhide (premium, default)
  - Top-Grain Leather (softer, more pliable)
  - Suede (matte, luxury feel)
  - Nubuck (velvety, premium)
  - [Others based on inventory]
- Description for each (1–2 sentences):
  - "Full-Grain: Premium durability. Ages beautifully. Most durable choice."
  - "Top-Grain: Softer feel, easier to break in. Slightly less durable but more pliable."
- Real-time 3D update: Texture on jacket changes (shine, bumpiness) as user selects
- Price impact visible (if suede is +$50, show "Suede (+$50)")

**Voice Notes:** Educational. Users may not know leather types; explain briefly.

**Mobile Considerations:** Radio buttons or dropdown (whichever fits better). Stack vertically.

---

### 4. Patches & Customization (Optional)
**Content Needed:**
- Section headline: "Patches & Hardware"
- Subsections:
  - **Patches:** 3–5 patch styles (e.g., skull, flames, stripes, logo) as small thumbnail images
    - User clicks patch to toggle on/off
    - Shows 2–3 patch placement areas (shoulders, back, sleeves)
  - **Zipper Color:** Dropdown (Silver, Gold, Black, Copper)
  - **Buttons/Snaps:** Dropdown (Silver, Black, Gold)
  - **Lining Color:** If applicable (e.g., red, black, tan lining inside jacket)
- Real-time 3D update: Patches, zippers, buttons visible in 3D model

**Voice Notes:** "Patches & Hardware" is the fun, personalization angle. Emphasize customization freedom.

**Mobile Considerations:** Patch thumbnails 60×60px. Stack all controls vertically. Patch selector might scroll horizontally if many options.

---

### 5. Size & Fit Selector
**Content Needed:**
- Section headline: "Size"
- Dropdown or segmented buttons: XS, S, M, L, XL, XXL
- Size guide link: "Not sure? View size guide" → /sizing-guide/
- Selected size shown in 3D (optional: visual sizing indicator on jacket)

**Voice Notes:** Sizes should be clear. No confusion on fit.

**Mobile Considerations:** Segmented buttons (horizontal) on mobile if space allows; dropdown if cramped.

---

### 6. Quantity Selector
**Content Needed:**
- Label: "Quantity"
- Input field or +/- buttons (1 min, 99 max)
- Default: 1

**Mobile Considerations:** Easy-to-tap +/- buttons (minimum 44×44px).

---

### 7. Price Summary Section (Sticky)
**Content Needed:**
- Base price: "Leather Jacket: £150 GBP"
- Customization fees (if applicable):
  - "Suede upgrade: +£30"
  - "Custom patches: +£25"
  - [Others]
- Subtotal: "Subtotal: £205 GBP"
- Shipping (estimated): "Estimated shipping: £20 GBP" (changes by country/destination)
- **Total price:** Bold, large text (24–28px font): "£225 GBP"
- Currency selector: Dropdown (GBP, USD, EUR) — price updates instantly
- Quantity applied: "Quantity: 1" (if user changes qty, total updates)

**Mobile Considerations:** Sticky footer on mobile; fixed position, always visible. Price should be 20–24px font.

---

### 8. Primary CTA Button (Sticky on Mobile)
**Content Needed:**
- Button: "Add to Cart"
- Size: Full-width on mobile, 100% of panel width on desktop
- Color: Primary accent (burgundy/oxblood)
- Font: 18px, bold
- State changes:
  - **Hover:** Darker shade, slight shadow
  - **Click:** Button shows loading state ("Adding to cart..."), then success state ("Added!")
  - **After add:** Button changes to "Continue Shopping" or "View Cart"

**Mobile Considerations:** Full-width button. Touch target 44–48px minimum height. Sticky to bottom of viewport.

---

### 9. Secondary CTAs
**Content Needed:**
- "Save for Later" link (saves design to wishlist)
- "Share This Design" link (generates shareable link, option to copy to clipboard)
- "View in AR" link (future phase: AR try-on)

**Mobile Considerations:** Below primary CTA, stack vertically or horizontal if space.

---

### 10. Additional Info Section (Below CTAs)
**Content Needed:**
- "Why Customize?" section (short explanation):
  - "Get exactly the jacket you want. No compromises on color, material, or style."
  - "See your design in 3D before you buy. Instant preview, zero surprises."
- "Questions?" link to /contact/ or live chat
- Testimonial: 1–2 short quotes from customers who customized

**Voice Notes:** Reinforce the memorable difference. Why should they customize vs buy off-the-shelf?

---

## Related Products Section (Below Configurator)

**Content Needed:**
- Section headline: "Explore Related Products"
- 4–6 related products as cards:
  - Similar product type (if customizing a biker jacket, show other biker jackets)
  - Thumbnail image, product name, price, "View Details" link
- Carousel or grid layout

**Mobile Considerations:** 1–2 products per row on mobile. Swipe carousel if needed.

---

## Performance & Technical Notes

### Loading & Optimization
- **Model compression:** Use Draco compression (80%+ file size reduction)
- **Lazy loading:** Load 3D model after user clicks "Start Customizer" or page loads (async)
- **Texture optimization:** 2k x 2k max texture resolution (PNG + WebP variants)
- **Canvas size:** Responsive; fill available space but max 1200px width on desktop
- **Mobile optimization:** Lower polygon count for mobile (20k–30k triangles vs 50k desktop)

### Fallback Strategy
- If WebGL not supported: Show static 2D product gallery with color/material selector
- If model fails to load: Show error message + option to contact support
- Graceful degradation: Essential features (color picker, cart) work even if 3D fails

### Accessibility
- All controls labeled with `<label>` elements for screen readers
- Color picker should include text labels (not just colors)
- 3D canvas should have alt text description
- Keyboard navigation: Tab through controls (color, material, size, quantity, add-to-cart)

---

## Mobile-First Layout Details

**Portrait (Mobile):**
```
┌─────────────────────────┐
│  Breadcrumb             │
├─────────────────────────┤
│                         │
│   3D Jacket Canvas      │
│   (Full width)          │
│                         │
├─────────────────────────┤
│ Color Picker (swipeable)│
├─────────────────────────┤
│ Material Selector       │
├─────────────────────────┤
│ Patches & Hardware      │
├─────────────────────────┤
│ Size Selector           │
├─────────────────────────┤
│ Quantity                │
├─────────────────────────┤
│ Price Summary           │
├─────────────────────────┤
│ [Add to Cart]           │ ← Sticky footer
└─────────────────────────┘
```

**Landscape (Mobile):**
```
┌─────────────────┬──────────────┐
│                 │ Color Picker │
│   3D Canvas     │ Material     │
│                 │ Patches      │
│                 │ Size         │
├─────────────────┼──────────────┤
│ Price Summary   │[Add to Cart] │
└─────────────────┴──────────────┘
```

**Desktop (1200px+):**
```
┌─────────────────────────┬──────────────────────┐
│  Breadcrumb             │ Product Name         │
├─────────────────────────┼──────────────────────┤
│                         │ Color Picker         │
│   3D Canvas             │                      │
│   (2/3 width)           │ Material Selector    │
│                         │                      │
│                         │ Patches & Hardware   │
│                         │                      │
│                         │ Size Selector        │
│                         │                      │
│                         │ Quantity             │
│                         │                      │
│                         │ Price Summary        │
│                         │                      │
│                         │ [Add to Cart]        │
│                         │ Save / Share         │
│                         │ Why Customize?       │
└─────────────────────────┴──────────────────────┘
```

---

## How This Reinforces the Memorable Difference

✅ **3D canvas:** Real-time, interactive 3D preview (not 2D; not static image)  
✅ **Real-time customization:** Changes visible instantly in 3D (color shift, material shine, patch placement)  
✅ **Mobile-responsive:** Works beautifully on phone, tablet, desktop (rare for 3D)  
✅ **No surprises:** User sees exactly what they're ordering before adding to cart  
✅ **Premium experience:** Loading speed, smooth interaction, gorgeous lighting — feels luxury  

**Bottom line:** This page IS the brand. Every interaction must feel premium, responsive, and immersive. No janky animations, no slow loads, no confusing controls.

