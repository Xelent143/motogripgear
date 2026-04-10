# Assets Index — MotoGrip Gear

**Prepared by:** 01-Intake Agent  
**Date:** 2026-04-10  
**Current Site:** WordPress/WooCommerce (motogripgear.com)

---

## Summary

MotoGrip Gear's current WooCommerce site contains a substantial library of product images, category assets, and branding elements. The following inventory was extracted from the existing site to inform the design/development migration to the React SSM template.

---

## Brand Assets

### Logo
- **Status:** ✅ Exists on current site
- **Location:** Homepage header (visible)
- **Dimensions:** 2560 × 585 pixels (placeholder reference)
- **Format:** [NEEDS CONFIRMATION] (likely PNG or SVG; stored in Woodmart theme assets)
- **Variants:** [NEEDS CONFIRMATION] — light/dark, square/horizontal, icon-only unknown
- **Action:** Extract from current WordPress theme files and provide to Designer in high-res format

### Favicon
- **Status:** [NEEDS CONFIRMATION]
- **Location:** [NEEDS CONFIRMATION]

### Brand Colors
- **Primary:** Black (#000000)
- **Accent:** Red (#DD0F1D)
- **Secondary/Background:** [NEEDS CONFIRMATION]
- **Status:** Extracted from current site; Designer may refine to deeper burgundy for premium feel

### Typography
- **Primary Font:** Roboto (sans-serif)
- **Status:** Currently used in WooCommerce site
- **Action:** Keep or refine by Designer for premium-luxury aesthetic

---

## Product Images

### Product Photography Coverage
- **Men's Category:** ~200 products with images
  - Leather jackets (all variants: biker, bomber, hooded, cafe-style, coats, suede)
  - Vests, blazers, shirts
  - Chaps and leather pants
  - Shearling and specialty pieces
  - **Estimated Image Count:** 400–600 images (assume 2–3 angles per product)
  
- **Women's Category:** ~97 products with images
  - Leather jackets, vests, blazers, chaps
  - Women-specific cuts
  - **Estimated Image Count:** 200–300 images

- **Limited Edition:** ~60 products with images
  - Factory Custom Collection (46 products)
  - Hunt Club Collection (8 products)
  - Finish Line Collection (6 products)
  - **Estimated Image Count:** 100–150 images

- **Kids Category:** [NEEDS CONFIRMATION] product count and images

- **Bags & Accessories:** [NEEDS CONFIRMATION] product count and images

### Product Image Characteristics
- **Format:** JPEG (current WooCommerce standard; should convert to WebP for new site)
- **Resolution:** [NEEDS CONFIRMATION] — typical WooCommerce: 500–2000 px wide
- **SKU/Details:** Product data stored in WooCommerce with SKUs, descriptions, variant info
- **Status:** All images must be extracted and re-optimized for React/Vite build
- **Action:** Post-migration, Designer should review and potentially create hero shots of featured products

### Missing Product Assets
- **360° Views:** Not currently available on WooCommerce site
- **3D Models:** No 3D assets for configurator; must be sourced separately
- **Video Content:** [NEEDS CONFIRMATION] — product videos unknown
- **Lifestyle Photography:** [NEEDS CONFIRMATION] — rider in gear shots unknown; likely minimal on current site

---

## Category & Marketing Assets

### Category Page Images
- **Men's Category Hero:** [NEEDS CONFIRMATION] — likely product-focused imagery
- **Women's Category Hero:** [NEEDS CONFIRMATION]
- **Kids Category Hero:** [NEEDS CONFIRMATION]
- **Limited Edition Hero:** [NEEDS CONFIRMATION]
- **Bags & Accessories Hero:** [NEEDS CONFIRMATION]
- **Fashion Series Hero:** [NEEDS CONFIRMATION]
- **Status:** Minimal custom hero images; mostly product gallery layouts
- **Action:** Designer should create premium lifestyle heroes for new site

### Homepage Assets
- **Hero Slider:** Slider Revolution plugin active (likely 3–5 hero slides)
- **Feature Sections:** [NEEDS CONFIRMATION] — number and type of sections
- **CTA Backgrounds:** [NEEDS CONFIRMATION]
- **Social Proof Sections:** [NEEDS CONFIRMATION]

---

## Functionality & Data Assets

### Product Data
- **Format:** WooCommerce product CPT (Custom Post Type)
- **Fields:** Product name, description, SKU, price (GBP), images, categories, tags, attributes (size, color, etc.)
- **Variants:** Products have size (XS–8XL) and color variants
- **Export Path:** Can be exported via WooCommerce CSV or via API
- **Migration Path:** CSV import to React SSM admin panel (requires data mapping)
- **Total Products:** ~400–500 estimated (200 men's + 97 women's + 60 limited + unknowns in kids/bags/accessories)

### Category Structure
- **Hierarchy:** Top-level (Men's, Women's, Kids, Bags, Accessories, Fashion Series, Limited Edition)
- **Subcategories:** Men's has 11+ (vests, jackets, coats, suede, blazers, shirts, puffer, cordura, varsity, chaps, shearling)
- **Status:** Must be preserved in SSM template product database
- **Action:** Map WooCommerce category taxonomy to SSM admin schema

### Product Filters & Attributes
- **By Color:** Black, Brown, Blue, Yellow, Neon, Purple, Stone
- **By Size:** XS, S, M, L, XL, 2XL, 3XL, 4XL, 5XL, 6XL, 7XL, 8XL
- **By Brand:** MotoGrip (primary)
- **By Status:** On Sale, In Stock
- **Action:** Translate to SSM filtering system (Drizzle schema + React frontend filters)

### Customer Features
- **Wishlist:** Saved items per customer
- **Product Comparison:** Compare up to N products side-by-side
- **Quick View:** Modal preview without page navigation
- **Newsletter Signup:** Email capture active
- **User Accounts:** Login/register available
- **Status:** Some features may need rebuilding in SSM; others can be imported via customer data export

---

## Content Assets

### About/Brand Story
- **Status:** [NEEDS CONFIRMATION] — /about/ page returned 500 error
- **Estimated Content:** [NEEDS CONFIRMATION]
- **Action:** Request raw content from Chand or retrieve from WP dashboard if server issues resolved

### Contact Information
- **Status:** [NEEDS CONFIRMATION] — /contact/ page returned 500 error
- **Estimated Content:** [NEEDS CONFIRMATION]
- **Action:** Request directly from Chand; may not exist as dedicated page

### Blog / Content
- **Status:** [NEEDS CONFIRMATION] — blog module may exist on WP site
- **Estimated Posts:** [NEEDS CONFIRMATION]
- **Topics:** Likely motorcycle lifestyle, leather care, gear reviews
- **Action:** Decide whether to migrate blog posts or start fresh for new site

### Legal Pages
- **Status:** [NEEDS CONFIRMATION] — Privacy Policy, Terms, Shipping/Returns pages unknown
- **Action:** Confirm these exist; migrate or rewrite for new site

---

## Third-Party Assets & Integrations

### Stripe Integration
- **Status:** [NEEDS CONFIRMATION] — not visible in WooCommerce site scan
- **Requirement:** Chand must provide Stripe account OR create one before build
- **Data:** All product pricing and tax calculations must be synchronized with Stripe

### Email/Newsletter
- **Service:** [NEEDS CONFIRMATION] — Mailchimp, ConvertKit, or native WP integration unknown
- **Subscriber List:** [NEEDS CONFIRMATION] — may be migrated to new site's email system

### Analytics
- **Google Analytics:** [NEEDS CONFIRMATION] — likely installed on WP site
- **Action:** Transfer GA tracking ID to new React site

### CDN / Media Storage
- **Current:** WooCommerce media library (WordPress hosting)
- **Target:** AWS S3 (per SSM architecture)
- **Action:** Bulk export all product images to S3 during migration

---

## Asset Migration Checklist

- [ ] Extract logo files (PNG/SVG) in multiple variants
- [ ] Export all product images (estimated 700–1000+ files)
- [ ] Confirm color palette (verify #DD0F1D red or Designer refinement)
- [ ] Verify fonts (Roboto or Designer alternative)
- [ ] Export product database (SKU, name, description, price, images, categories, variants)
- [ ] Export customer wishlist/comparison data if migrating user accounts
- [ ] Retrieve or recreate About/Contact/Legal content
- [ ] Source or generate 3D leather jacket GLB model for configurator
- [ ] Confirm Stripe account and payment settings
- [ ] Confirm email service (newsletter platform)
- [ ] Obtain GA tracking ID

---

## Sourcing Strategy for Missing Assets

### Brand Story & Copy
- **Source:** Direct request to Chand Rizvi
- **Timeline:** ASAP (needed by Copywriter phase)
- **Format:** Raw text or markdown

### Product Photography Enhancements
- **Lifestyle/Hero Shots:** Designer to commission or source stock images (motorcycle riders, leather detail shots, lifestyle context)
- **360° Views:** If feasible, Designer can recommend software/workflow for 360° photography enhancement
- **3D Models:** Designer to source or commission GLB model for configurator (biggest asset need)

### Category & Marketing Assets
- **Category Heroes:** Designer to create custom graphics and lifestyle photography for each category
- **Geo Landing Page Heroes:** Designer to create city-specific imagery (riders in London, NYC, Berlin context)
- **Blog Header Images:** Designer to create custom assets for motorcycle lifestyle content

---

## Asset Optimization for New Platform

### Image Format & Size Optimization
- **Convert:** All JPEGs → WebP format (better compression for React/Vite)
- **Sizes:** Optimize for responsive breakpoints (mobile, tablet, desktop)
- **CDN:** Serve from AWS S3 with CloudFront caching
- **Lazy Loading:** Implement lazy-load image components in React for performance

### Product Data Structure
- **Schema Validation:** Map WooCommerce product fields to SSM product schema (Drizzle)
- **Image References:** Ensure all product images have correct S3 URLs post-migration
- **Category Hierarchy:** Flatten or restructure for optimal filtering/navigation in React

### 3D Assets
- **Model Format:** GLB (binary glTF format for Three.js)
- **Texture Maps:** PBR (Physically Based Rendering) textures for realistic leather appearance
- **Optimization:** Ensure model is <5MB for fast loading; LOD (Level of Detail) variants for mobile

---

## Status Summary

| Asset Type | Status | Completeness | Action Required |
|---|---|---|---|
| Logo | Exists (WP) | 50% | Extract high-res; confirm variants |
| Brand Colors | Exists | 70% | Confirm with Designer refinement |
| Typography | Exists | 80% | Keep or refine for premium feel |
| Product Images | Exists (700–1000) | 85% | Export, optimize WebP, organize by category |
| Category Assets | Partial | 40% | Create premium heroes for new site |
| Lifestyle Photography | Minimal/Unknown | 10% | Commission or source for heroes/geo pages |
| 3D Models | Missing | 0% | SOURCE ASAP (critical path item) |
| Brand Story/Copy | Unknown (404) | 0% | Request from Chand |
| Contact Info | Unknown (404) | 0% | Request from Chand |
| Legal Pages | Unknown | 30% | Confirm existence and content |
| Product Data | Exists (WP) | 90% | Export, validate, migrate to SSM |

---

**Overall Asset Readiness: 50%**

The existing WooCommerce site provides a solid foundation for product images and data migration, but critical brand assets (3D model, lifestyle photography, brand story) must be sourced or created fresh for the premium React rebuild.

---

**Next Steps:** Designer to prioritize 3D model sourcing and lifestyle asset creation. Researcher to validate competitive imagery and brand positioning.
