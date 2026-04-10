# Shop (Storefront) Page Spec
**MotoGrip Gear**

**Purpose:** Browse and discover all products. Filtering, sorting, and search drive customer to the right product. Clear path to customize or purchase.

---

## Sections (Top to Bottom)

### 1. Page Header & Hero
**Content Needed:**
- Page title: "Our Collection"
- Subheading: "Premium leather apparel for every rider. Browse 400+ products, or customize your perfect jacket in 3D."
- Optional: Small hero banner image (leather detail, product, or rider)
- Secondary CTA: "Start 3D Customizer" (links to /customize/)

**Mobile Considerations:** Hero image optional on mobile (can skip for performance). Text left-aligned, max width 800px.

---

### 2. Category Navigation / Breadcrumb
**Content Needed:**
- Breadcrumb: "Home > Shop"
- Category tabs/buttons (optional):
  - All Products
  - Men's Jackets
  - Women's Jackets
  - Kids Gear
  - Vests & Chaps
  - Bags & Accessories
  - Limited Edition
  - [Others]
- Active category highlighted

**Mobile Considerations:** Horizontal scrollable button group on mobile; dropdown menu alternative if space constrained.

---

### 3. Filters & Sorting (Left Sidebar Desktop / Collapsible Mobile)

**Desktop Layout:** Left sidebar (25–30% width) with filters. Product grid on right (70–75% width).

**Mobile Layout:** Collapsible "Filters" button that opens a modal or slide-in panel.

#### Filter Options:

1. **Category**
   - Checkboxes: Men's, Women's, Kids, Limited Edition, Bags, Accessories
   - Expandable: Jackets, Vests, Chaps, etc.
   - Show product count per category (e.g., "Men's Jackets (42)")

2. **Price Range**
   - Slider from $0–$600 (or GBP/EUR equivalent)
   - Show min/max values (e.g., "£100–£250")
   - Option to filter by price tier: "Under £100", "£100–£200", "£200–£350", "£350+"

3. **Color**
   - Checkboxes with color swatches:
     - ■ Black, ■ Brown, ■ Cognac, ■ Red, ■ Tan, etc.
   - Show count per color (e.g., "Black (28)")

4. **Material / Leather Type**
   - Checkboxes: Full-Grain, Top-Grain, Suede, Nubuck, Puffer, Shearling
   - Show count per material (e.g., "Full-Grain (65)")

5. **Size**
   - Checkboxes: XS, S, M, L, XL, XXL, [One Size]
   - Show count per size (e.g., "Large (34)")

6. **Status**
   - Checkboxes: In Stock, On Sale, New Arrivals, Limited Edition
   - Show count (e.g., "On Sale (12)")

7. **Brand / Manufacturer** (if multiple sources)
   - Checkboxes for sub-brands (if applicable)

#### Sorting Options (Top of Product Grid):
- Dropdown: "Sort by..."
  - Relevance (default)
  - Newest
  - Price: Low to High
  - Price: High to Low
  - Rating: High to Low
  - Best Sellers

**Mobile Considerations:** Filters in collapsible modal. Sorting in small dropdown above product grid.

---

### 4. Active Filters Display
**Content Needed:**
- Show applied filters as pills/tags (e.g., "Black ✕ | Full-Grain ✕ | Under £200 ✕")
- Each pill has X button to remove that filter
- "Clear All Filters" link

**Mobile Considerations:** Wrap filters if needed; visible but compact (12–14px font).

---

### 5. Product Grid
**Layout:**
- Desktop: 4 columns
- Tablet: 3 columns
- Mobile: 2 columns

#### Product Cards (Each):
- Product image (400×500px minimum, portrait aspect): WebP format, clear product view
- Product name (bold, 14–16px)
- Category label (small, gray, 12px): "Men's Jackets"
- Price in selected currency (16–18px, bold): "£150 GBP"
- Star rating: "★★★★★ (24)" (linked to product detail reviews)
- Color swatches (small, 8–10 colors): Shows available colors, click to filter by that color (optional)
- "Quick View" button (optional modal) OR direct link to product detail page
- "Customize This" button (links to /customize/?product=[id]) OR accessible via product detail page

**Hover State (Desktop):**
- Image brightness increases slightly
- "View Details" button appears
- "Customize" button appears
- Rating shows tooltip (e.g., "4.8 stars from 24 reviews")

**Mobile Considerations:**
- Cards full-width within 2-column grid
- Buttons below image (tap target friendly)
- No hover effects; use active states instead

---

### 6. Product Listing Information
**Content Needed:**
- Top-right corner: "Showing 1–48 of 400 products"
- Pagination buttons (bottom): "Previous | 1 2 3 4 | Next" OR "Load More" (infinite scroll alternative)
- Items per page selector: "Show 12 | 24 | 48 per page"

**Mobile Considerations:** "Load More" button instead of pagination (easier on mobile).

---

### 7. Empty State (If No Products Match Filters)
**Content Needed:**
- Icon (magnifying glass or sad face)
- Headline: "No products match your filters"
- Subtext: "Try adjusting your filters or browse all products"
- "Clear Filters" button
- Link to "Browse All Products"

**Mobile Considerations:** Centered, readable at any screen size.

---

### 8. Footer
**Content:** Standard footer (see website-blueprint.md)

---

## Primary CTAs
1. **"View Details"** (per product card, leads to product detail page)
2. **"Customize This Jacket"** (per product card, leads to /customize/?product=[id])

## Secondary CTAs
- "Quick View" (optional modal with basic info + customize option)
- "Add to Wishlist" (per product card, icon + text)
- "Sort by..." (dropdown for sort order)
- "Show more" / "Load More" (pagination)

---

## Responsive Behavior

### Desktop (1200px+)
```
┌─────────────────────────────────────────────────┐
│ Page Title / Hero                               │
├───────────────────┬─────────────────────────────┤
│                   │ Sort: [Relevance ▼]         │
│ Filters           │ Showing 1–48 of 400         │
│ ├─ Category       │                             │
│ ├─ Price          │ [Product] [Product]         │
│ ├─ Color          │ [Product] [Product]         │
│ ├─ Material       │ [Product] [Product]         │
│ ├─ Size           │ [Product] [Product]         │
│ ├─ Status         │                             │
│                   │ Pagination: 1 2 3 4 →       │
└───────────────────┴─────────────────────────────┘
```

### Tablet (768px–1199px)
```
┌──────────────────────────────────┐
│ Page Title / Hero                │
│ [Filters ▼]  Sort: [Rel ▼]       │
├──────────────────────────────────┤
│ [Product] [Product] [Product]    │
│ [Product] [Product] [Product]    │
│ Pagination: 1 2 3 →              │
└──────────────────────────────────┘
```

### Mobile (<768px)
```
┌────────────────────────────┐
│ Page Title / Hero          │
│ [Filters ▼] [Sort: Rel ▼]  │
├────────────────────────────┤
│ [Product] [Product]        │
│ [Product] [Product]        │
│ [Load More]                │
└────────────────────────────┘
```

---

## Performance & UX Considerations

1. **Image Optimization:** Use WebP with JPG fallback. Lazy-load product images below fold.
2. **Filter Performance:** Instant filter application (client-side if possible) or show loading state during server query.
3. **Search Integration:** Product grid should also support full-text search (search bar in header, not on this page but accessible globally).
4. **Mobile Friendly:** Touch-friendly filter toggles and sort dropdown. Avoid tiny buttons.
5. **Accessibility:** All filter labels linked to inputs. Star ratings have alt text. Links have clear focus states.

---

## Mobile-First Layout Details

**Portrait:**
- Single column filters (collapsed under [Filters] button)
- Sort dropdown at top
- 2-column product grid
- "Load More" button at bottom

**Landscape:**
- Filters in split-pane if space allows, or still collapsed
- 3-column product grid
- Sort dropdown at top

---

## How This Reinforces the Memorable Difference

✅ **"Customize This" button on every product:** Drives traffic to 3D configurator  
✅ **Global "Start 3D Customizer" CTA:** Available on page header  
✅ **Color swatches on product cards:** Hints at customization capability  
✅ **Material/Color filters:** Emphasize customization options (show wide range available)  
✅ **Product count (400+):** Demonstrates catalog depth + customization potential  

**Bottom line:** Shop page is a discovery engine that funnels to /customize/. Filters and sorting help customers find the right product; customizer button closes the loop.

