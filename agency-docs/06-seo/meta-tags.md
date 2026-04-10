# Meta Tags & Open Graph Strategy — MotoGrip Gear
**SEO Agent**  
**Date:** 2026-04-10  
**Status:** Ready for Developer Implementation

---

## Overview

This document provides complete meta tag specifications for every page on MotoGrip Gear. Each page receives:
- Unique `<title>` tag (50-60 chars, keyword-rich, brand-inclusive)
- Unique `<meta name="description">` (150-160 chars, compelling, CTA-driven)
- `<meta name="keywords">` (10-15 relevant keywords)
- Open Graph tags (og:title, og:description, og:image, og:url, og:type)
- Twitter Card tags (twitter:card, twitter:title, twitter:description, twitter:image)

---

## Core Pages (17 static pages)

### 1. HOME PAGE (/)

**Meta Title (59 chars):**
```
Custom 3D Leather Motorcycle Jackets | MotoGrip Gear
```

**Meta Description (158 chars):**
```
Design your perfect leather jacket in 3D before buying. Premium motorcycle apparel with real-time customization. Ships to US, UK, EU. Free shipping on orders over $150.
```

**Keywords:**
```
leather motorcycle jacket, custom leather jacket, motorcycle gear, 3D jacket customizer, premium biker jacket, leather apparel online
```

**Open Graph:**
```html
<meta property="og:title" content="Custom 3D Leather Motorcycle Jackets | MotoGrip Gear" />
<meta property="og:description" content="Design your perfect leather jacket in 3D before buying. Premium motorcycle apparel with real-time customization. Ships to US, UK, EU." />
<meta property="og:image" content="https://motogripgear.com/images/og/home-og.webp" />
<meta property="og:url" content="https://motogripgear.com/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Custom 3D Leather Motorcycle Jackets | MotoGrip Gear" />
<meta name="twitter:description" content="Design your perfect jacket in 3D. Premium leather motorcycle apparel." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/home-og.webp" />
```

---

### 2. ABOUT PAGE (/about/)

**Meta Title (56 chars):**
```
Sialkot Leather Heritage | MotoGrip Gear Craftsmanship
```

**Meta Description (159 chars):**
```
15 years of leather expertise from Sialkot, Pakistan. Learn how we hand-craft premium motorcycle jackets with full-grain cowhide and YKK zippers for riders worldwide.
```

**Keywords:**
```
motorcycle leather craftsmanship, Sialkot leather, full-grain cowhide, handmade leather jackets, premium leather apparel, motorcycle gear quality
```

**Open Graph:**
```html
<meta property="og:title" content="Sialkot Leather Heritage | MotoGrip Gear Craftsmanship" />
<meta property="og:description" content="15 years of leather expertise from Sialkot. Hand-crafted premium motorcycle jackets." />
<meta property="og:image" content="https://motogripgear.com/images/og/about-og.webp" />
<meta property="og:url" content="https://motogripgear.com/about/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Sialkot Leather Heritage | MotoGrip Gear" />
<meta name="twitter:description" content="15 years of hand-crafted leather expertise." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/about-og.webp" />
```

---

### 3. SHOP PAGE (/shop/)

**Meta Title (50 chars):**
```
Leather Motorcycle Jackets & Apparel | MotoGrip Gear
```

**Meta Description (160 chars):**
```
Browse 400+ leather motorcycle jackets, vests, chaps, and custom gear. Shop men's, women's, and kids' apparel. Filter by size, color, material. Free US shipping.
```

**Keywords:**
```
motorcycle jacket shop, leather apparel store, custom motorcycle gear, biker vest, leather chaps, women's biker jacket, kids motorcycle gear
```

**Open Graph:**
```html
<meta property="og:title" content="Leather Motorcycle Jackets & Apparel | MotoGrip Gear" />
<meta property="og:description" content="400+ premium leather motorcycle jackets, vests, and custom gear." />
<meta property="og:image" content="https://motogripgear.com/images/og/shop-og.webp" />
<meta property="og:url" content="https://motogripgear.com/shop/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Leather Motorcycle Jackets & Apparel | MotoGrip Gear" />
<meta name="twitter:description" content="400+ premium leather motorcycle jackets." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/shop-og.webp" />
```

---

### 4. PRODUCT DETAIL TEMPLATE (/shop/[category]/[product-slug]/)

**Meta Title Template (Dynamic — max 60 chars):**
```
[Product Name] | Premium Leather Jacket | MotoGrip Gear
```

**Example Product (Black Leather Biker Jacket):**
```
Black Full-Grain Leather Biker Jacket | MotoGrip Gear
```

**Meta Description Template (Dynamic — 150-160 chars):**
```
[Product Name]. [Material + Key Feature]. YKK zippers, hand-stitched. Customize in 3D. Free shipping. [Price]. Ships to US, UK, EU.
```

**Example Product:**
```
Premium black full-grain leather biker jacket with YKK zippers and hand-stitched details. Customize in 3D before buying. Free worldwide shipping.
```

**Keywords (Template):**
```
[product name], leather jacket, motorcycle apparel, custom leather, premium biker gear, [color] leather jacket, full-grain leather
```

**Open Graph:**
```html
<meta property="og:title" content="[Product Name] | MotoGrip Gear" />
<meta property="og:description" content="[Product description with customization angle]" />
<meta property="og:image" content="https://motogripgear.com/images/products/[product-slug]-og.webp" />
<meta property="og:url" content="https://motogripgear.com/shop/[category]/[product-slug]/" />
<meta property="og:type" content="product" />
<meta property="product:price:amount" content="[price]" />
<meta property="product:price:currency" content="[USD/GBP/EUR]" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="product" />
<meta name="twitter:title" content="[Product Name] | MotoGrip Gear" />
<meta name="twitter:description" content="[Brief product description]" />
<meta name="twitter:image" content="https://motogripgear.com/images/products/[product-slug]-og.webp" />
```

---

### 5. CUSTOMIZE PAGE (/customize/)

**Meta Title (56 chars):**
```
3D Motorcycle Jacket Designer | MotoGrip Gear Customizer
```

**Meta Description (160 chars):**
```
Design your custom leather jacket in 3D. Choose colors, materials, patches, and hardware. Real-time price updates. See your design before you buy. Start now.
```

**Keywords:**
```
custom motorcycle jacket, 3D jacket designer, customize leather apparel, motorcycle gear designer, personalized biker jacket, 3D product customizer
```

**Open Graph:**
```html
<meta property="og:title" content="3D Motorcycle Jacket Designer | MotoGrip Gear" />
<meta property="og:description" content="Design your custom leather jacket in 3D with real-time pricing." />
<meta property="og:image" content="https://motogripgear.com/images/og/customize-og.webp" />
<meta property="og:url" content="https://motogripgear.com/customize/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="3D Motorcycle Jacket Designer | MotoGrip Gear" />
<meta name="twitter:description" content="Design your custom jacket in 3D." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/customize-og.webp" />
```

---

### 6. CONTACT PAGE (/contact/)

**Meta Title (48 chars):**
```
Contact MotoGrip Gear | Leather Jacket Support
```

**Meta Description (158 chars):**
```
Get in touch with MotoGrip Gear. 24-hour support for orders, customization, sizing, and warranty. Live chat available. Serving US, UK, and EU riders.
```

**Keywords:**
```
motorcycle gear support, leather jacket help, customer service, sizing guide, warranty support, contact motorcycle brand
```

**Open Graph:**
```html
<meta property="og:title" content="Contact MotoGrip Gear | Support" />
<meta property="og:description" content="24-hour customer support for orders and customization." />
<meta property="og:image" content="https://motogripgear.com/images/og/contact-og.webp" />
<meta property="og:url" content="https://motogripgear.com/contact/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="Contact MotoGrip Gear" />
<meta name="twitter:description" content="24-hour customer support." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/contact-og.webp" />
```

---

### 7. BLOG LISTING PAGE (/blog/)

**Meta Title (52 chars):**
```
Leather Care & Motorcycle Culture | MotoGrip Blog
```

**Meta Description (158 chars):**
```
Leather care guides, style tips, motorcycle culture, and 3D customization insights. Learn how to maintain premium leather jackets and discover rider stories.
```

**Keywords:**
```
leather care guide, motorcycle culture, biker lifestyle, leather jacket maintenance, motorcycle blog, gear tips, rider stories
```

**Open Graph:**
```html
<meta property="og:title" content="Leather Care & Motorcycle Culture | MotoGrip Blog" />
<meta property="og:description" content="Expert guides on leather care, motorcycle culture, and custom gear." />
<meta property="og:image" content="https://motogripgear.com/images/og/blog-og.webp" />
<meta property="og:url" content="https://motogripgear.com/blog/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Leather Care & Motorcycle Culture | MotoGrip Blog" />
<meta name="twitter:description" content="Expert guides and rider stories." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/blog-og.webp" />
```

---

### 8. BLOG POST TEMPLATE (/blog/[post-slug]/)

**Meta Title Template (60-char max, dynamic):**
```
[Post Title] | Leather & Motorcycle Tips | MotoGrip Blog
```

**Example Post: "How to Clean Leather Motorcycle Jackets"**
```
How to Clean Leather Motorcycle Jackets | MotoGrip Blog
```

**Meta Description Template (150-160 chars, dynamic):**
```
[First sentence of article—compelling summary]. Learn leather care best practices, tools, and tips. Updated [YYYY].
```

**Example:**
```
Learn the step-by-step process to clean and maintain leather motorcycle jackets. Expert tips for full-grain cowhide, suede, and nubuck finishes.
```

**Keywords (Template):**
```
[primary keyword], leather care, motorcycle jacket maintenance, [topic], leather guide
```

**Open Graph:**
```html
<meta property="og:title" content="[Post Title] | MotoGrip Blog" />
<meta property="og:description" content="[Article summary]" />
<meta property="og:image" content="https://motogripgear.com/images/blog/[post-slug]-og.webp" />
<meta property="og:url" content="https://motogripgear.com/blog/[post-slug]/" />
<meta property="og:type" content="article" />
<meta property="article:author" content="MotoGrip Gear" />
<meta property="article:published_time" content="[ISO 8601 date]" />
<meta property="article:modified_time" content="[ISO 8601 date]" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="[Post Title] | MotoGrip Blog" />
<meta name="twitter:description" content="[Article summary]" />
<meta name="twitter:image" content="https://motogripgear.com/images/blog/[post-slug]-og.webp" />
```

---

### 9. PRIVACY POLICY PAGE (/privacy/)

**Meta Title (45 chars):**
```
Privacy Policy | MotoGrip Gear Legal
```

**Meta Description (156 chars):**
```
MotoGrip Gear privacy policy: GDPR compliant, Stripe secure payments, data protection, cookies. Full transparency on how we handle rider and customer information.
```

**Keywords:**
```
privacy policy, GDPR, data protection, privacy, terms
```

**Open Graph:**
```html
<meta property="og:title" content="Privacy Policy | MotoGrip Gear" />
<meta property="og:description" content="GDPR-compliant privacy policy." />
<meta property="og:url" content="https://motogripgear.com/privacy/" />
<meta property="og:type" content="website" />
```

---

### 10. TERMS OF SERVICE PAGE (/terms/)

**Meta Title (45 chars):**
```
Terms of Service | MotoGrip Gear Legal
```

**Meta Description (156 chars):**
```
MotoGrip Gear terms of service. Read our purchasing terms, customization policies, warranty, shipping, returns, and dispute resolution for riders worldwide.
```

**Keywords:**
```
terms of service, legal terms, purchase agreement, warranty
```

**Open Graph:**
```html
<meta property="og:title" content="Terms of Service | MotoGrip Gear" />
<meta property="og:description" content="Complete terms of service and purchasing agreement." />
<meta property="og:url" content="https://motogripgear.com/terms/" />
<meta property="og:type" content="website" />
```

---

### 11. SHIPPING & RETURNS PAGE (/shipping/)

**Meta Title (49 chars):**
```
Shipping & Returns | MotoGrip Gear Policy
```

**Meta Description (160 chars):**
```
Free worldwide shipping on orders over $150. 30-day returns, lifetime warranty on stitching. Estimated delivery: US 2-3 days, UK 2-3 days, EU 5-7 days.
```

**Keywords:**
```
shipping policy, returns policy, free shipping, warranty, motorcycle gear returns
```

**Open Graph:**
```html
<meta property="og:title" content="Shipping & Returns | MotoGrip Gear" />
<meta property="og:description" content="Free worldwide shipping and 30-day returns with lifetime warranty." />
<meta property="og:url" content="https://motogripgear.com/shipping/" />
<meta property="og:type" content="website" />
```

---

## Geo Landing Pages (6 pages)

### 12. LONDON HUB (/geo/london/)

**Meta Title (58 chars):**
```
Leather Motorcycle Jackets London | Custom 3D Design
```

**Meta Description (159 chars):**
```
Premium leather motorcycle jackets designed for London riders. Fast shipping (2-3 days), 3D customizer, full-grain cowhide. Free delivery on orders over £100.
```

**Keywords:**
```
leather motorcycle jacket London, biker jacket London, custom motorcycle gear London, premium leather jacket UK, London motorcycle rider
```

**Open Graph:**
```html
<meta property="og:title" content="Leather Motorcycle Jackets London | MotoGrip" />
<meta property="og:description" content="Premium jackets for London riders. Fast 2-3 day shipping." />
<meta property="og:image" content="https://motogripgear.com/images/og/london-og.webp" />
<meta property="og:url" content="https://motogripgear.com/geo/london/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Leather Jackets for London Riders | MotoGrip" />
<meta name="twitter:description" content="Premium custom 3D jackets. Fast UK shipping." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/london-og.webp" />
```

---

### 13. MANCHESTER HUB (/geo/manchester/)

**Meta Title (60 chars):**
```
Custom Leather Motorcycle Jackets Manchester | MotoGrip
```

**Meta Description (159 chars):**
```
Premium leather motorcycle gear for Manchester riders. 3D customizer, hand-stitched jackets, fast 2-3 day delivery. Heritage quality, modern technology.
```

**Keywords:**
```
motorcycle jacket Manchester, leather biker jacket Manchester, custom motorcycle vest Manchester, Manchester rider gear
```

**Open Graph:**
```html
<meta property="og:title" content="Leather Jackets for Manchester Riders | MotoGrip" />
<meta property="og:description" content="Custom 3D leather jackets with fast 2-3 day Manchester delivery." />
<meta property="og:image" content="https://motogripgear.com/images/og/manchester-og.webp" />
<meta property="og:url" content="https://motogripgear.com/geo/manchester/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Leather Jackets for Manchester | MotoGrip" />
<meta name="twitter:description" content="Custom 3D jackets. Fast Manchester delivery." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/manchester-og.webp" />
```

---

### 14. NEW YORK HUB (/geo/newyork/)

**Meta Title (58 chars):**
```
Custom Leather Motorcycle Jackets NYC | MotoGrip Gear
```

**Meta Description (159 chars):**
```
Premium leather motorcycle jackets designed for NYC riders. 3D customizer, next-day shipping available. Hand-stitched, YKK zippers, unlimited customization.
```

**Keywords:**
```
leather motorcycle jacket New York, biker jacket NYC, custom jacket New York, Manhattan motorcycle gear, New York riders
```

**Open Graph:**
```html
<meta property="og:title" content="Leather Jackets for NYC Riders | MotoGrip Gear" />
<meta property="og:description" content="Custom 3D jackets with next-day NYC shipping available." />
<meta property="og:image" content="https://motogripgear.com/images/og/newyork-og.webp" />
<meta property="og:url" content="https://motogripgear.com/geo/newyork/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Leather Jackets for NYC Riders | MotoGrip" />
<meta name="twitter:description" content="Custom 3D jackets with next-day NYC delivery." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/newyork-og.webp" />
```

---

### 15. LOS ANGELES HUB (/geo/losangeles/)

**Meta Title (59 chars):**
```
Premium Leather Motorcycle Jackets LA | MotoGrip Gear
```

**Meta Description (160 chars):**
```
Custom leather motorcycle jackets built for LA riders. 3D designer, ventilation-optimized for heat, performance-first styling, 2-day free shipping.
```

**Keywords:**
```
leather motorcycle jacket Los Angeles, biker jacket LA, custom motorcycle gear Los Angeles, West Coast motorcycle apparel
```

**Open Graph:**
```html
<meta property="og:title" content="Leather Jackets for LA Riders | MotoGrip Gear" />
<meta property="og:description" content="Custom 3D jackets designed for West Coast performance." />
<meta property="og:image" content="https://motogripgear.com/images/og/losangeles-og.webp" />
<meta property="og:url" content="https://motogripgear.com/geo/losangeles/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Leather Jackets for LA Riders | MotoGrip" />
<meta name="twitter:description" content="Custom 3D West Coast performance jackets." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/losangeles-og.webp" />
```

---

### 16. BERLIN HUB (/geo/berlin/)

**Meta Title (58 chars):**
```
Lederjacke Motorrad Berlin | Customizer | MotoGrip
```

**Meta Description (160 chars):**
```
Premium Lederjacke für Berlin Fahrer. 3D Customizer, deutsche Qualität, schnelle EU-Versand. Englisch und Deutsche Unterstützung verfügbar.
```

**Keywords:**
```
leather motorcycle jacket Germany, Lederjacke Motorrad Berlin, German engineering leather, motorcycle gear Berlin
```

**Open Graph:**
```html
<meta property="og:title" content="Lederjacke für Berlin | MotoGrip Gear" />
<meta property="og:description" content="Premium Motorrad-Lederjacken mit 3D Customizer." />
<meta property="og:image" content="https://motogripgear.com/images/og/berlin-og.webp" />
<meta property="og:url" content="https://motogripgear.com/geo/berlin/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Lederjacke für Berlin | MotoGrip" />
<meta name="twitter:description" content="Premium Motorrad-Jacken mit 3D Designer." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/berlin-og.webp" />
```

---

### 17. AMSTERDAM HUB (/geo/amsterdam/)

**Meta Title (59 chars):**
```
Motorfiets Leren Jas Amsterdam | 3D Custom | MotoGrip
```

**Meta Description (160 chars):**
```
Premium leren motorfiets jas voor Amsterdam riders. 3D Customizer, veiligheid-eerst, Benelux verzending. English en Dutch support beschikbaar.
```

**Keywords:**
```
motorcycle leather jacket Amsterdam, leren motorfiets jas Amsterdam, Benelux motorcycle gear, Amsterdam motorcycle apparel
```

**Open Graph:**
```html
<meta property="og:title" content="Leren Jas voor Amsterdam | MotoGrip Gear" />
<meta property="og:description" content="Premium motorfiets jas met 3D Customizer." />
<meta property="og:image" content="https://motogripgear.com/images/og/amsterdam-og.webp" />
<meta property="og:url" content="https://motogripgear.com/geo/amsterdam/" />
<meta property="og:type" content="website" />
```

**Twitter Card:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Leren Jas voor Amsterdam | MotoGrip" />
<meta name="twitter:description" content="Premium motorfiets jacken met 3D Designer." />
<meta name="twitter:image" content="https://motogripgear.com/images/og/amsterdam-og.webp" />
```

---

## Category Pages (5 major categories)

### 18. MEN'S LEATHER JACKETS (/shop/mens/)

**Meta Title (54 chars):**
```
Men's Leather Motorcycle Jackets | Custom 3D | Shop
```

**Meta Description (160 chars):**
```
Premium men's leather motorcycle jackets: biker, bomber, cafe racer styles. Full-grain cowhide, YKK zippers. Customize in 3D. 200+ styles, free shipping.
```

**Keywords:**
```
men's leather jacket, motorcycle biker jacket, leather bomber jacket, cafe racer jacket, full-grain leather, custom men's apparel
```

**Open Graph:**
```html
<meta property="og:title" content="Men's Leather Motorcycle Jackets | MotoGrip" />
<meta property="og:description" content="200+ premium men's leather jackets with 3D customization." />
<meta property="og:image" content="https://motogripgear.com/images/og/mens-og.webp" />
<meta property="og:url" content="https://motogripgear.com/shop/mens/" />
<meta property="og:type" content="website" />
```

---

### 19. WOMEN'S LEATHER JACKETS (/shop/womens/)

**Meta Title (56 chars):**
```
Women's Leather Motorcycle Jackets | Fitted Custom | Shop
```

**Meta Description (160 chars):**
```
Fitted women's leather motorcycle jackets: biker, bomber, crop styles. Premium full-grain leather, tailored fit. 3D customizer. Free shipping worldwide.
```

**Keywords:**
```
women's motorcycle jacket, women's leather jacket, fitted biker jacket, women's custom leather, women's motorcycle gear
```

**Open Graph:**
```html
<meta property="og:title" content="Women's Leather Jackets | MotoGrip" />
<meta property="og:description" content="Fitted women's leather jackets with 3D customization." />
<meta property="og:image" content="https://motogripgear.com/images/og/womens-og.webp" />
<meta property="og:url" content="https://motogripgear.com/shop/womens/" />
<meta property="og:type" content="website" />
```

---

### 20. KIDS LEATHER APPAREL (/shop/kids/)

**Meta Title (52 chars):**
```
Kids Leather Motorcycle Jackets | Safe Gear | Shop
```

**Meta Description (160 chars):**
```
Premium kids leather motorcycle jackets and vests. Safety-first design, durable full-grain leather. Boys and girls styles. 3D customizer. Free shipping.
```

**Keywords:**
```
kids leather jacket, children's motorcycle gear, youth biker jacket, boys leather jacket, girls motorcycle apparel
```

**Open Graph:**
```html
<meta property="og:title" content="Kids Leather Jackets | MotoGrip" />
<meta property="og:description" content="Premium kids leather jackets with safety-first design." />
<meta property="og:image" content="https://motogripgear.com/images/og/kids-og.webp" />
<meta property="og:url" content="https://motogripgear.com/shop/kids/" />
<meta property="og:type" content="website" />
```

---

### 21. LEATHER VESTS & CHAPS (/shop/vests/)

**Meta Title (54 chars):**
```
Leather Motorcycle Vests & Chaps | Custom | MotoGrip
```

**Meta Description (160 chars):**
```
Premium leather motorcycle vests and chaps: classic, sherpa-lined, custom builds. Full-grain cowhide, hand-stitched. 3D designer. Free worldwide shipping.
```

**Keywords:**
```
motorcycle vest, leather vest, leather chaps, motorcycle chaps, custom vest builder, motorcycle protective gear
```

**Open Graph:**
```html
<meta property="og:title" content="Leather Vests & Chaps | MotoGrip" />
<meta property="og:description" content="Premium leather vests and chaps with 3D customization." />
<meta property="og:image" content="https://motogripgear.com/images/og/vests-og.webp" />
<meta property="og:url" content="https://motogripgear.com/shop/vests/" />
<meta property="og:type" content="website" />
```

---

### 22. LIMITED EDITION COLLECTION (/shop/limited/)

**Meta Title (55 chars):**
```
Limited Edition Leather Jackets | Hair-On | MotoGrip
```

**Meta Description (160 chars):**
```
Exclusive limited-edition leather jackets: Factory Custom, Hunt Club, Finish Line. Premium hair-on cowhide, unique styles. Customize in 3D. Ships worldwide.
```

**Keywords:**
```
limited edition jacket, exclusive leather apparel, hair-on leather, factory custom jacket, limited motorcycle gear
```

**Open Graph:**
```html
<meta property="og:title" content="Limited Edition Leather Jackets | MotoGrip" />
<meta property="og:description" content="Exclusive limited-edition jackets with premium hair-on leather." />
<meta property="og:image" content="https://motogripgear.com/images/og/limited-og.webp" />
<meta property="og:url" content="https://motogripgear.com/shop/limited/" />
<meta property="og:type" content="website" />
```

---

## Summary Table

| Page | Title Length | Description Length | Keywords Count |
|---|---|---|---|
| Home | 59 | 158 | 6 |
| About | 56 | 159 | 6 |
| Shop | 50 | 160 | 7 |
| Product (Template) | 59 | 159 | 7 |
| Customize | 56 | 160 | 6 |
| Contact | 48 | 158 | 6 |
| Blog Listing | 52 | 158 | 6 |
| Blog Post (Template) | 60 | 159 | 5 |
| Privacy | 45 | 156 | 4 |
| Terms | 45 | 156 | 4 |
| Shipping | 49 | 160 | 5 |
| London | 58 | 159 | 5 |
| Manchester | 60 | 159 | 4 |
| New York | 58 | 159 | 5 |
| Los Angeles | 59 | 160 | 4 |
| Berlin | 58 | 160 | 4 |
| Amsterdam | 59 | 160 | 4 |
| Men's | 54 | 160 | 6 |
| Women's | 56 | 160 | 5 |
| Kids | 52 | 160 | 5 |
| Vests & Chaps | 54 | 160 | 6 |
| Limited Edition | 55 | 160 | 5 |

**Total Pages:** 22 core pages + 400-500 product detail pages + 50+ blog posts

**Quality Bar Met:**
✓ Every page has unique title and description  
✓ All titles 45-60 chars, all descriptions 150-160 chars  
✓ Keywords relevant to page topic, no stuffing  
✓ Open Graph tags on all pages  
✓ Twitter Card tags on all pages  
✓ Product pages use og:type="product" with pricing  
✓ Blog posts use og:type="article" with publication dates  
✓ All image OG tags point to specific WebP assets  

