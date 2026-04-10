# Product Detail Page Spec
**MotoGrip Gear**

**Purpose:** Sell a single product by building confidence through imagery, specifications, reviews, and a clear path to customization or purchase.

---

## Sections (Top to Bottom)

### 1. Breadcrumb Navigation
**Content Needed:**
- Example: "Home > Shop > Men's Jackets > Leather Biker Jackets > Classic Black Biker Jacket"
- Link structure: Each level clickable (returns to category)

**Mobile Considerations:** Collapse breadcrumb to 2 levels on mobile ("Home > Product Name")

---

### 2. Product Hero Section
**Layout: Left-Right Split (Desktop) / Stacked (Mobile)**

**Left Side (60% desktop, 100% mobile):**
- Product image gallery:
  - Large primary image (600×800px minimum, landscape-oriented or 1:1.33 ratio)
  - Thumbnail gallery below (5–8 thumbnails, 80×80px each, swipeable on mobile)
  - Lightbox/zoom feature on click (expand to full-screen view)
  - Image alt text (critical for accessibility + SEO): "Classic black full-grain leather biker jacket, front view"

**Right Side (40% desktop, 100% below on mobile):**
- Product name (28–32px font)
- Price display: 
  - GBP: "£150 GBP"
  - USD: "~$189 USD" (live conversion)
  - EUR: "~€165 EUR"
  - Currency selector dropdown
- Star rating: "★★★★★ (24 reviews)" (linked to reviews section)
- Color indicator: Show available colors as small swatches (6–10 colors)
- Material indicator: Show available materials as text (Full-Grain, Suede, etc.)
- Size guide link: "Need help choosing a size? View our size guide"

**Mobile Considerations:**
- Images full-width at top
- Price, rating, color/material options stack below
- All text left-aligned

---

### 3. Primary CTA Section (Hero Section Right Side)
**Content Needed:**
- Primary button: "Add to Cart" (full-width, 18px font, burgundy/oxblood color)
- Secondary button: "Customize This Jacket in 3D" (full-width, outline style, links to /customize/?product=[id])
- Alternative button: "Add to Wishlist" (icon + text)
- Quantity selector: +/- buttons or input field (default 1)
- Stock status: "In Stock • Ships in 2–3 days" (if in stock) or "Out of Stock • Notify Me" (if not)

**Mobile Considerations:** Buttons stack vertically, full-width. "Customize" button should be equal prominence to "Add to Cart" (both primary CTAs).

---

### 4. Product Highlights / Key Features
**Content Needed:**
- Quick 3–4 bullet points (each <15 words):
  - "Premium full-grain cowhide — durable, ages beautifully"
  - "YKK zippers and hardware — lifetime durability"
  - "Hand-stitched details — craftsman quality"
  - "Customizable in 3D — see your design before buying"

**Voice Notes:** Specific (not "high quality"; specific materials/methods). Each feature should be testable/verifiable.

**Mobile Considerations:** Bullet points 16px font, easy to read.

---

### 5. Detailed Product Description
**Content Needed:**
- Section headline: "Product Details"
- 1–2 paragraphs (~200 words) describing the jacket:
  - Style: Classic biker, cafe racer, touring, etc.
  - Use cases: "Perfect for weekend rides or commuting"
  - Materials: "Premium Pakistani full-grain cowhide with YKK zippers"
  - Construction: "Hand-stitched seams, reinforced stress points"
  - Fit: "Modern tailored fit, comfortable for layering under body armor"
  - Care: "Break-in period: 2–4 weeks. Ages beautifully with wear."
  - Warranty: "Lifetime warranty on craftsmanship. [Details]"

**Voice Notes:** Specific, honest, detailed. Not marketing fluff.

---

### 6. Specifications / Technical Info
**Content Needed:**
- Table or definition list:
  - **Material:** Full-Grain Pakistani Cowhide
  - **Weight:** 1.8 kg
  - **Lining:** [Material]
  - **Zippers:** YKK Premium Brass
  - **Hardware:** Stainless Steel Snaps & Rivets
  - **Collar:** [Type: Stand, Notch, Wing]
  - **Fit:** [Tailored, Relaxed, etc.]
  - **Care Instructions:** [Link to leather care guide]
  - **Warranty:** Lifetime on craftsmanship

**Mobile Considerations:** Stack vertically as single-column table or accordion (expandable).

---

### 7. Size Guide & Fit
**Content Needed:**
- Expandable section: "Size Guide"
- Size chart: Table showing chest, sleeve, length for each size (XS–XXL)
- Fit tips: "We recommend sizing up for comfortable layering with armor"
- Model height/weight: "Model is 6'1" wearing size Large"
- Link to full size guide: "View extended size guide"
- Measurement instructions: "How to measure yourself"

**Mobile Considerations:** Scrollable table on mobile (horizontal scroll if needed).

---

### 8. Customer Reviews Section
**Content Needed:**
- Section headline: "Customer Reviews (24 reviews)"
- Average rating: "★★★★★ 4.8 / 5"
- Filter/sort: "Most helpful", "Most recent", "Highest rated", "Lowest rated"
- Review cards (5–10 displayed, "Load More" for additional):
  - Star rating
  - Customer name
  - Date posted (e.g., "3 weeks ago")
  - Verified purchase badge (if from MotoGrip)
  - Review title: "Perfect fit and premium quality"
  - Review text: "This jacket exceeded my expectations..."
  - Customer photos (if attached)
  - "Helpful?" thumbs up/down
- Review form (bottom): "Leave a Review" (required login)

**Voice Notes:** Encourage detailed, specific reviews (not just "Great!" but "The leather broke in perfectly after 2 weeks...").

**Mobile Considerations:** Reviews displayed as single column, full-width cards.

---

### 9. Related Products Section
**Content Needed:**
- Section headline: "You Might Also Like"
- 4–6 related product cards:
  - Similar category (if viewing a biker jacket, show other biker jackets or complementary vests/chaps)
  - Thumbnail, product name, price, rating, "View Details" link
- Carousel (swipeable on mobile) or grid layout

**Mobile Considerations:** 2 products per row on mobile, 3–4 on desktop.

---

### 10. Shipping & Returns
**Content Needed:**
- Collapsible sections:
  - **Shipping:** "We ship to USA, UK, and EU. Standard shipping: 5–7 business days. Express: 2–3 days."
  - **Returns:** "30-day satisfaction guarantee. Free returns if not satisfied. No questions asked."
  - **Warranty:** "Lifetime warranty on craftsmanship. [Details]"
  - **Care Instructions:** Link to "Leather Care Guide" blog post

**Mobile Considerations:** Accordion format (collapsed by default).

---

### 11. Trust Signals / Badges (Small Section)
**Content Needed:**
- Icons/badges (SVG, not generic images):
  - ✓ "Handmade in Sialkot"
  - ✓ "Premium Leather"
  - ✓ "Lifetime Warranty"
  - ✓ "30-Day Returns"
  - ✓ "2–3 Day Shipping to UK/EU/US"

**Mobile Considerations:** 2 columns on mobile, 5 on desktop.

---

### 12. Footer
**Content:** Standard footer (see website-blueprint.md)

---

## Primary CTAs
1. **"Add to Cart"** (hero section, primary color, full-width)
2. **"Customize This Jacket in 3D"** (hero section, secondary style, equal prominence, links to /customize/?product=[id])

## Secondary CTAs
- "Add to Wishlist" (hero section)
- "View Size Guide" (in size section)
- "View Extended Size Guide" (in size section)
- "View Details" (related products)
- "Leave a Review" (in reviews section)
- "View Full Size Guide" (footer link)

---

## Required Content / Assets

| Item | Format | Notes |
|---|---|---|
| Product images (6–10) | WebP, 600×800px+ | Clear product view, detail shots, color variations, fit on model (if available) |
| Model photo (optional) | JPG/WebP, 600×800px | Real person wearing jacket (not stock model) to show fit/scale |
| Size chart | PNG or SVG | Table format, clearly readable |
| Product specification sheet | PDF | For print-it-yourself customers |

---

## Mobile-First Layout

**Portrait (Mobile):**
```
┌──────────────────┐
│  Breadcrumb      │
├──────────────────┤
│  Product Images  │
│  (Full width)    │
│  [Thumbnails]    │
├──────────────────┤
│  Product Name    │
│  Price           │
│  Rating          │
│  Colors/Materials│
├──────────────────┤
│ [Add to Cart]    │
│ [Customize 3D]   │
│ [Wishlist]       │
├──────────────────┤
│ Product Details  │
├──────────────────┤
│ Specifications   │
├──────────────────┤
│ Size Guide       │
├──────────────────┤
│ Reviews          │
├──────────────────┤
│ Related Products │
└──────────────────┘
```

---

## How This Reinforces the Memorable Difference

✅ **"Customize This Jacket in 3D" CTA:** Prominent, equal to "Add to Cart" — drives traffic to configurator  
✅ **Product details:** Specific materials, construction, warranty (justifies premium pricing)  
✅ **Related products:** Encourages customization exploration (e.g., "Thinking of a vest? See our vests too")  
✅ **Trust signals:** "Handmade in Sialkot", "Lifetime Warranty" reinforce premium positioning  
✅ **Reviews:** Showcase customization benefits ("The color customization saved me from returns")  

**Bottom line:** Product detail page is a confidence builder AND a funnel to /customize/. Every element should either sell the product or direct traffic to 3D customization.

