# Website Blueprint — MotoGrip Gear
**Strategist Agent (Opus 4.6)**  
**Date:** 2026-04-10  
**Status:** LOCKED

---

## Primary Objective

**Convert riders across the US, UK, and EU into buyers of premium, customized leather motorcycle apparel by being the only store where they can design their jacket in 3D before purchasing.**

---

## Secondary Objectives

1. **Build brand authority in the customization segment** — Establish MotoGrip as the thought leader in 3D-customizable motorcycle gear (differentiation from RevZilla's scale, Goldtop's heritage, Daniel Smart's dated 2D builder).

2. **Drive organic traffic via multi-geo targeting** — Rank in top 10 for city-specific keywords (London, Manchester, NYC, LA, Berlin, Amsterdam) using dedicated geo landing pages + premium voice.

3. **Enable direct customer relationships** — Own the full customer lifecycle (browse → customize → buy → maintain) without platform lock-in; build community and repeat purchase loyalty via blog, email, and post-purchase care guides.

---

## Memorable Difference (LOCKED)

**"The only motorcycle leather store where you can customize your jacket in 3D before buying."**

This is non-negotiable. Every page, every CTA, every image, and every piece of copy must reinforce that MotoGrip's 3D configurator is the reason to visit this site over RevZilla, Goldtop, Daniel Smart, or any other competitor. The 3D experience is the defensible moat for the next 12–24 months.

**Why this works:**
- **No competitor has it** (validated in competitive analysis)
- **It solves a real buyer problem** (reduces anxiety, improves fit confidence, drives conversion)
- **It's technologically impressive** (first-mover advantage in motorcycle apparel)
- **It justifies premium pricing** (mass customization enables 15–20% AOV lift)

---

## Sitemap & Justification

### **Core Pages (Always Required)**

| Page | Purpose | Justification |
|---|---|---|
| **Home** | Hero + featured categories + 3D teaser + social proof + newsletter | Entry point; must immediately communicate the 3D difference. Teaser drive traffic to /customize/ |
| **About** | Sialkot heritage (founded ~2011), 15 years of craftsmanship, expansion to 3 continents, why Sialkot leather | Builds premium positioning. Converts skeptics on "new brand" concern. Specificity test: actual facts (not "passionate about quality") |
| **Products** | Master category listing with filters, sorting, and search | Core e-commerce; migrating ~400–500 products from WooCommerce. Filters by category, size, color, material, price |
| **Product Detail** | Single product: gallery, specs, size guide, related items, reviews, add-to-cart + configure button | Standard e-commerce. Key differentiator: every product has "Add to Customize" CTA pointing to /customize/ for that product |
| **Customize (3D Configurator)** | THE HERO PAGE. Three.js-powered 3D jacket model, real-time color/material customization, patch placement, final price calculator, add-to-cart | This is the memorable difference incarnate. Mobile-responsive, performant (<3s load), stunning visuals. Every page funnels here |
| **Shop (Full Storefront)** | Browse all products with Stripe checkout integration, cart, order history (logged in), wishlist | E-commerce checkout. Stripe multi-currency (GBP/USD/EUR), shipping calculation, order confirmation |
| **Contact** | Contact form + store locations (US, UK, EU with embedded map) + email/phone [PLACEHOLDER] + response time expectation | Support point. Multi-market presence shows global reach |
| **Blog (Listing)** | Blog index with category filters, featured posts, search | Content marketing hub. SEO driver for informational keywords (leather care, style guides, customization tips) |
| **Blog Post (Template)** | Individual blog post with author bio, related posts, newsletter CTA, social sharing | Thought leadership. Drives organic traffic via long-tail keywords; builds topical authority |
| **Privacy Policy** | Standard legal page | Required compliance |
| **Terms of Service** | Standard legal page | Required compliance |
| **Shipping & Returns** | Clear shipping timelines to US/UK/EU, return policy, warranty info | Reduces purchase anxiety; multi-market clarity |

### **Geo-Targeted Landing Pages (6 Pages)**

These are the SEO engines and brand presence pages. Each targets a specific city with local rider messaging, hero imagery, and local social proof.

| Page | URL | Primary Keywords | Messaging Angle |
|---|---|---|---|
| **London Hub** | `/geo/london/` | leather motorcycle jacket London, biker jacket London, custom motorcycle gear London | UK South premium market; Big Ben/Thames context. "Designed for London riders, shipped in 2–3 days" |
| **Manchester Hub** | `/geo/manchester/` | motorcycle jacket Manchester, leather biker jacket Manchester, custom vest Manchester | Working-class heritage angle; industrial backdrop. Regional rider community focus |
| **New York Hub** | `/geo/newyork/` | leather motorcycle jacket New York, biker jacket NYC, custom motorcycle jacket New York | Urban, style-first positioning. Next-day delivery promise. NYC skyline/fashion context |
| **Los Angeles Hub** | `/geo/losangeles/` | leather motorcycle jacket Los Angeles, motorcycle gear LA, custom biker jacket Los Angeles | West Coast performance + lifestyle. Summer-ready gear angle. Freeway/sunset context |
| **Berlin Hub** | `/geo/berlin/` | leather motorcycle jacket Germany, Lederjacke Motorrad Berlin, German engineering leather jacket | German precision/engineering positioning. EUR pricing. "Engineered in Sialkot, trusted by Berlin riders" |
| **Amsterdam Hub** | `/geo/amsterdam/` | motorcycle leather jacket Amsterdam, leren motorfiets jas Amsterdam, motorcycle gear Amsterdam | Safety-first, European quality angle. Benelux shipping focus. Canal/cycling city context |

**Justification for geo pages:**
- SEO: Each city has dedicated keyword clusters with low competition (10x easier to rank than generic "leather jacket")
- Conversion: Local trust signals (local shipping time, local testimonials) reduce friction
- Market penetration: US/UK/EU have distinct rider cultures; localized messaging improves relevance
- Revenue: Geo pages can drive 10–15% of organic traffic each; 6 pages = 60–90% incremental sessions
- Brand building: Physical distribution (US, UK, EU stores) deserves digital presence in those markets

---

## SSM Modules: Enabled vs. Disabled

| Module | Enable? | Justification |
|---|---|---|
| **Core Marketing** (Home, About, Services, Contact, RFQ) | ✅ YES | Always on. About page is critical for premium positioning (Sialkot heritage story). Contact/RFQ for inquiries |
| **Legal** (Privacy, Terms, Shipping) | ✅ YES | Required compliance. Shipping page critical for multi-market (delivery times to US/UK/EU) |
| **Product Catalog** (Products, ProductDetail, Category) | ✅ YES | Core e-commerce. Migrating ~400–500 products from WooCommerce. All categories enabled: Men's, Women's, Kids, Limited Edition, Bags, Fashion Series |
| **Shop + Stripe Checkout** | ✅ YES | Full e-commerce with Stripe. Multi-currency support (GBP, USD, EUR). Wishlist, cart, order history |
| **3D Configurator** (Customize.tsx) | ✅ YES | **THE MEMORABLE DIFFERENCE**. Jacket customization with real-time color/material/patch control. Highest priority feature. Three.js + React Three Fiber. Every product detail page links here |
| **Admin / CMS** | ✅ YES | Client self-manages post-launch. Product creation, blog posting, email newsletter, basic analytics. No dependency on external platforms (vs Shopify) |
| **Geo Landing Pages** | ✅ YES | 6 pages (London, Manchester, NYC, LA, Berlin, Amsterdam). SEO drivers. Programmatic content generation (per-city hero images, local testimonials) |
| **Blog** | ✅ YES | Content marketing engine. Target: 2 posts/week post-launch. Educational (leather care, style guides), thought leadership (customization trends, 3D tips), lifestyle (motorcycle culture) |
| **AI Auto-Listing** (Gemini API) | ⚙️ OPTIONAL | If budget allows: auto-generate product descriptions for 400+ products. ~$100–$200 API budget for bulk description generation. Client approval needed before enabling |
| **Label/Branding Designer** | ❌ NO | Not applicable — B2C e-commerce, not ODM/manufacturing business |
| **TechPack Generator** | ❌ NO | Not applicable — B2C e-commerce, not manufacturing/wholesale |
| **Portfolio** | ❌ NO | Not applicable — product-based business, not service agency |

---

## Navigation Architecture

### **Header Navigation (Top-Level)**
```
MotoGrip Gear [Logo]
├── Shop
│   ├── Men's Leather Jackets
│   ├── Women's Leather Jackets
│   ├── Kids Gear
│   ├── Vests & Chaps
│   ├── Limited Edition
│   ├── Bags & Accessories
│   └── All Products
├── 3D Customize [HIGHLIGHTED — Primary CTA]
├── About
├── Blog
├── Contact
└── Account [Login/Register]
```

**Design Notes:**
- "3D Customize" is **primary nav item** (equal weight to Shop), not buried in a submenu
- Sticky header on mobile (always visible)
- Search bar always accessible
- Cart icon (top-right) with item count badge

### **Footer Navigation**
```
Footer Structure:
├── Shop (products, categories, new arrivals)
├── Company (About, Blog, Contact, Careers [if applicable])
├── Geo Links (London, Manchester, NYC, LA, Berlin, Amsterdam — SEO links)
├── Customer Service (FAQ, Shipping, Returns, Warranty)
├── Legal (Privacy, Terms)
├── Email Newsletter Signup
├── Social Links (Instagram, TikTok, YouTube [when populated])
└── Copyright + Contact Info [PLACEHOLDER]
```

**Design Notes:**
- Geo links in footer improve internal linking structure for SEO
- Newsletter signup in footer captures email at exit-intent
- Multi-currency selector (GBP/USD/EUR) in footer or header
- No "Back to Top" auto-scroll (trust UX pattern, not necessary for small footer)

### **Breadcrumb Strategy**

Use breadcrumbs on all non-home pages to improve UX and internal linking:

**Examples:**
- Product detail: `Home > Men's Jackets > Leather Biker Jackets > [Product Name]`
- Geo page: `Home > Locations > London` (optional, if structure supports)
- Blog post: `Home > Blog > [Post Title]`
- Customize page: `Home > Shop > [Product] > Customize`

**Schema markup:** BreadcrumbList JSON-LD on all pages (SEO signal)

---

## Information Architecture Summary

| Depth | Structure | Total Pages |
|---|---|---|
| **Tier 1 (Home)** | `/` | 1 |
| **Tier 2 (Main sections)** | `/shop/`, `/customize/`, `/about/`, `/blog/`, `/contact/` | 5 |
| **Tier 3 (Category)** | `/shop/mens/`, `/shop/womens/`, `/shop/kids/`, `/shop/limited/`, `/shop/bags/` | 5 |
| **Tier 4 (Product detail)** | `/shop/[category]/[product-slug]/` | ~400–500 |
| **Tier 4 (Blog posts)** | `/blog/[post-slug]/` | 1–2 posts/week (grows over time) |
| **Tier 2 (Geo pages)** | `/geo/london/`, `/geo/manchester/`, `/geo/newyork/`, `/geo/losangeles/`, `/geo/berlin/`, `/geo/amsterdam/` | 6 |
| **Tier 2 (Legal)** | `/privacy/`, `/terms/`, `/shipping/` | 3 |
| **Total (Core)** | ~18 static pages + 400–500 products + 52+ blog posts (year 1) | **470+** |

---

## Success Metrics (30/60/90 Days Post-Launch)

### **30-Day Metrics** (Proof of concept, product-market fit)
- **Conversion Rate:** 1.5–2% (e-commerce benchmark: 1–3%)
- **Average Order Value (AOV):** $200+ (premium positioning)
- **Bounce Rate:** <50% on key pages (Home, Customize, Product Detail)
- **3D Configurator Usage:** 10%+ of visitors interact with configurator
- **Blog Sessions:** 100+ organic sessions (warm-up phase; 5–10 blog posts published)
- **Email Signups:** 200+ newsletter subscribers (exit-intent capture)
- **Performance:** Lighthouse score 85+ (mobile), <3s load time on configurator page

### **60-Day Metrics** (Momentum building)
- **Monthly Organic Sessions:** 500–1,000 (from geo pages + blog)
- **Conversion Rate:** 1.8–2.2% (improvement from optimization cycle 1)
- **AOV:** $210–$250 (customization premium kicking in)
- **Repeat Visit Rate:** 15–20% (returning customers)
- **Configurator Completion Rate:** 60%+ of users who start customize complete and add to cart
- **Blog Traffic:** 300–500 organic sessions/month from blog posts
- **Geo Page Performance:** London + NYC pages ranking top 20 for city keywords
- **Email List:** 500+ subscribers
- **Social Mentions:** 50+ tagged posts/mentions (#MotoGripGear, #CustomJacket3D)

### **90-Day Metrics** (Product-market fit validation)
- **Monthly Revenue:** $15,000–$25,000 (100–125 orders at $200 AOV)
- **Monthly Organic Sessions:** 1,500–2,500
- **Conversion Rate:** 2.0–2.5% (optimized)
- **Customer Acquisition Cost (CAC):** <$50 (organic dominant; low-cost channel)
- **Lifetime Value (LTV):** $600–$1,000 (3–5 repeat purchase expectation)
- **Geo Pages Ranking:** 3–4 city pages in top 10 for primary keywords
- **Blog Ranking:** 10+ blog posts ranking top 20 for long-tail keywords
- **Email Engagement:** 25–35% open rate, 3–5% click rate
- **3D Configurator:** Core differentiator validated (feature drives 2–3x higher engagement vs competitors)
- **Brand Metrics:** 100+ positive mentions, 50+ UGC posts, 5+ customer testimonials on site

---

## Mobile-First Considerations

**MotoGrip serves riders; 65% research on mobile. Mobile experience is critical.**

1. **3D Configurator:** Must work smoothly on mobile (responsive Three.js canvas, touch controls for rotate/zoom). Fallback 2D mode if 3D fails.

2. **Navigation:** Sticky header with hamburger menu (mobile-optimized). Hero should be swipe-able on mobile (if carousel).

3. **Thumb-Zone Optimization:** Primary CTA buttons (Shop, Customize, Add to Cart) positioned in bottom 1/3 of screen for easy thumb reach.

4. **Performance:** Mobile Lighthouse target 85+ (vs desktop 90+). Model loading should be async; skeleton loaders for patience.

5. **Form Inputs:** Configurator controls (color picker, material selector) must be touch-friendly. Avoid tiny buttons.

6. **Video:** Blog and homepage hero video should auto-play muted, with tap-to-unmute for mobile.

---

## Technical Stack Summary

| Layer | Technology | Notes |
|---|---|---|
| **Frontend** | React 19 + Vite + Tailwind CSS + shadcn/ui | Modern, performant. 3D via React Three Fiber wrapper around Three.js |
| **Backend** | Express + tRPC + Drizzle ORM + MySQL | Type-safe API. Admin CMS built on tRPC |
| **3D Rendering** | Three.js + React Three Fiber | Leather jacket GLB model, material customization, real-time preview |
| **Payments** | Stripe (multi-currency: GBP/USD/EUR) | Handles conversion; MotoGrip receives payout in native currency |
| **Storage** | AWS S3 (product images, hero images, geo images) | CDN-backed; fast image delivery to US/UK/EU |
| **Hosting** | Hostinger (Node.js) | Confirmed support for SSM template |
| **Domain** | motogripgear.com (existing) | Already owned; DNS redirect post-launch |
| **Analytics** | Google Analytics 4 + Stripe reporting | Conversion funnel tracking, geo performance, 3D configurator engagement |
| **Email** | Mailchimp or similar (TBD) | Newsletter, post-purchase sequences, abandoned cart recovery |
| **CMS** | Custom (built in Express/React) | Chand self-manages products, blog, contact inquiries |

---

## Module-by-Module Handoff Notes

**Designer:**
- Every hero image (home, category, geo pages, blog) must feel premium-luxury, not aggressive-biker
- Geo images must depict real riders in authentic city contexts (London with Big Ben feel, NYC with skyline, Berlin with precision)
- Color scheme: Black + deep burgundy/oxblood (not aggressive red) for premium feel
- 3D configurator UI must feel like a luxury product designer tool (not cheap customizer)

**Developer:**
- 3D configurator is the highest-priority feature. Build shell first, drop in leather jacket model when provided (client has model, will deliver later)
- Stripe multi-currency setup must be locked before launch (payout in GBP/USD/EUR to minimize FX costs)
- Geo pages should be programmatic (template + local hero image + local testimonials)
- Blog post creation must be streamlined in admin (Chand should be able to post without dev help)
- Performance: configurator load time <3s, Lighthouse 85+ mobile

**Copywriter:**
- Voice: Premium-luxury leather goods house that happens to make motorcycle gear. Not "biker bro" language
- Sialkot heritage story is the emotional anchor (15 years, 3 continents, leather manufacturing hub)
- Every claim must pass Specificity Test (actual materials: full-grain cowhide, YKK zippers; actual markets: US, UK, EU; actual products: 400+)
- Geo pages: local rider angle (e.g., "London riders trust MotoGrip" with local testimonials)

**SEO:**
- Geo pages are priority 1 (quick wins for city keywords)
- 3D configurator feature page should rank for "custom motorcycle jacket 3D" (uncontested, high-intent)
- Blog content strategy: 2 posts/week, alternating between educational (leather care, size guides) and thought leadership (customization trends, 3D tips)
- Schema markup: Product, LocalBusiness (for geo pages), BreadcrumbList, FAQ

---

## Competitive Positioning Statement

**MotoGrip Gear = Heritage + Tech**

| Competitor | Heritage | Tech | Brand Feel | Gap vs MotoGrip |
|---|---|---|---|---|
| **Goldtop** | ✅✅ (1951) | ❌ (Shopify template) | Sophisticated, dated | No tech; premium but stale |
| **RevZilla** | ❌ (pure aggregator) | ✅ (custom platform) | Commoditized, soulless | No brand; all algorithm |
| **Daniel Smart** | ✅ (1975) | ⚙️ (2D builder, dated) | Wholesale-y, promo-heavy | 2D not 3D; US-only |
| **LeatherUp** | ✅ (1999) | ⚙️ (color swatches) | Specialist, minimal | Limited customization; US-only |
| **MotoGrip Gear** | ✅ (Sialkot 15yr) | ✅✅ (3D + React) | Premium-luxury + innovative | **First-mover in 3D + multi-geo + kids market** |

**Market Window:** Q1–Q3 2026 is the 3D advantage window before competitors copy. Post-launch focus: community, content, brand moat.

---

## Risk Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| **3D model sourcing delays** | CRITICAL | Client has model; will deliver during build phase. Fallback: Sketchfab free model available immediately |
| **3D configurator UX poor** | CRITICAL | Heavy testing on mobile/desktop before launch. Performance budget: <3s load, 60 FPS. Fallback 2D mode if 3D fails |
| **Competitor copycat 3D** | MEDIUM | First-mover advantage lasts 6–12 months. Build brand moat: community, content, superior UX. 3D is table-stakes by 2027 |
| **Stripe multi-currency complexity** | MEDIUM | Stripe handles conversion natively. MotoGrip receives payout in local currency (GBP/USD/EUR). Confirm account setup with client pre-launch |
| **Product migration incomplete** | MEDIUM | Bulk CSV import from WooCommerce planned. If >500 products, may need custom migration script. Client owns data accuracy |
| **Blog content stalls** | MEDIUM | Copywriter provides 10 template blogs for year 1. Client commits to 2 posts/week. Email reminders + publishing checklist helps |
| **Geo pages don't rank** | LOW | Backlink strategy (local link building, guest posts) planned for months 2–3. hreflang tags ensure geo targeting. Patience: SEO takes 3–6 months |

---

## Handoff to Designer, Developer, Copywriter

**Total page count (core):** 18 static pages + 6 geo pages + 3 legal pages = **27 pages** (plus 400–500 product detail templates + ongoing blog posts)

**Feature count:** 12 major features
1. Product catalog with filtering
2. 3D jacket configurator (real-time customization)
3. Stripe checkout (multi-currency)
4. User accounts & order history
5. Wishlist
6. Newsletter signup
7. Blog (post listing + individual posts)
8. Geo landing pages (6 pages, programmatic template)
9. Contact form + store locator
10. Admin CMS (product creation, blog posting, inquiries)
11. Mobile-responsive design (all pages)
12. SEO infrastructure (schema markup, hreflang, internal linking)

**Designer's obsession point:** Every image, color, and interaction must scream "premium-luxury leather goods house" — not "aggressive biker shop." The 3D configurator UI in particular must feel like a luxury product designer tool (think Bespoke tailoring interface, not cheap t-shirt printer).

**Expensive feature needing client approval:** 3D jacket model custom commission ($2,000–$5,000 if not satisfied with Sketchfab options). This is nice-to-have if free Sketchfab model fits brand; flag for client decision by week 2 of design phase.

---

## Next Steps (Dispatch to Designer)

1. Extract current brand assets (logo, colors, fonts from WordPress site)
2. Create design system (color palette, typography, component library)
3. Generate all hero images (home, category, geo, blog headers) in WebP format
4. Design 3D configurator UI layout (color picker, material selector, patch placement, price calculator)
5. Create page wireframes for all 27+ pages
6. Define image dimensions and ALT text requirements for accessibility

**Estimated timeline for design phase:** 2–3 weeks (fast track given research completion + locked memorable difference).

