# Technical SEO Checklist — MotoGrip Gear
**SEO Agent**  
**Date:** 2026-04-10  
**Status:** Ready for Developer Implementation

---

## Overview

This checklist covers all technical SEO requirements for MotoGrip Gear, including robots.txt, canonicals, URL structure, image optimization, Core Web Vitals targets, mobile-first indexing, internal linking, and 301 redirect planning for migrating from WordPress to React.

---

## 1. ROBOTS.TXT CONFIGURATION

**File Location:** `https://motogripgear.com/robots.txt`

**Content:**

```
User-agent: *
Allow: /

# Sitemaps
Sitemap: https://motogripgear.com/sitemap.xml
Sitemap: https://motogripgear.com/sitemap-core.xml
Sitemap: https://motogripgear.com/sitemap-products.xml
Sitemap: https://motogripgear.com/sitemap-blog.xml
Sitemap: https://motogripgear.com/sitemap-images.xml

# Disallow user-generated content to prevent scraping
Disallow: /account/
Disallow: /checkout/
Disallow: /cart/
Disallow: /search?

# Disallow admin/API endpoints
Disallow: /admin/
Disallow: /api/

# Allow crawling of images
Allow: /images/
```

**Verification:**
- [ ] robots.txt accessible at root domain
- [ ] No 404 error when Googlebot requests robots.txt
- [ ] Test with Google Search Console > Settings > Crawl stats
- [ ] Verify Googlebot can access /shop/, /blog/, /customize/

---

## 2. CANONICAL URL STRATEGY

### Core Pages (1:1 Canonical)

**Rule:** Every page has a self-referential canonical tag

```html
<!-- /shop/ -->
<link rel="canonical" href="https://motogripgear.com/shop/" />

<!-- /customize/ -->
<link rel="canonical" href="https://motogripgear.com/customize/" />

<!-- /blog/ -->
<link rel="canonical" href="https://motogripgear.com/blog/" />

<!-- /blog/leather-care-guide/ -->
<link rel="canonical" href="https://motogripgear.com/blog/leather-care-guide/" />
```

### Product Pages (Dynamic Canonical)

**Rule:** Each product has its own canonical, even if accessible via different category paths

```html
<!-- /shop/mens/black-biker/ -->
<link rel="canonical" href="https://motogripgear.com/shop/mens/black-biker/" />

<!-- /shop/featured/black-biker/ (if accessible this way too) -->
<link rel="canonical" href="https://motogripgear.com/shop/mens/black-biker/" />
```

**Important:** Product canonical always points to the primary category path, not alternate paths.

### Geo Pages (With Hreflang)

**Rule:** Canonical + hreflang work together

```html
<!-- /geo/london/ -->
<link rel="canonical" href="https://motogripgear.com/geo/london/" />
<link rel="alternate" hreflang="en-GB" href="https://motogripgear.com/geo/london/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />

<!-- /geo/newyork/ -->
<link rel="canonical" href="https://motogripgear.com/geo/newyork/" />
<link rel="alternate" hreflang="en-US" href="https://motogripgear.com/geo/newyork/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
```

### Filtered/Sorted Pages (Canonical to Base)

**Rule:** When filtering or sorting, canonical points to non-filtered base

```html
<!-- /shop/mens/?color=black&sort=price-asc -->
<link rel="canonical" href="https://motogripgear.com/shop/mens/" />
<!-- NOT the filtered URL -->
```

**Exception:** Pagination uses `rel="next"` and `rel="prev"` (not canonical)

```html
<!-- /shop/mens/?page=2 -->
<link rel="prev" href="https://motogripgear.com/shop/mens/?page=1" />
<link rel="next" href="https://motogripgear.com/shop/mens/?page=3" />
<link rel="canonical" href="https://motogripgear.com/shop/mens/?page=2" />
```

### Blog Pagination

**Rule:** Category/tag pages use pagination; canonicals point to current page

```html
<!-- /blog/?tag=leather-care&page=1 -->
<link rel="canonical" href="https://motogripgear.com/blog/?tag=leather-care&page=1" />
<link rel="next" href="https://motogripgear.com/blog/?tag=leather-care&page=2" />

<!-- /blog/?tag=leather-care&page=2 -->
<link rel="canonical" href="https://motogripgear.com/blog/?tag=leather-care&page=2" />
<link rel="prev" href="https://motogripgear.com/blog/?tag=leather-care&page=1" />
<link rel="next" href="https://motogripgear.com/blog/?tag=leather-care&page=3" />
```

---

## 3. URL STRUCTURE FOR ALL PAGE TYPES

### Core Marketing Pages

```
https://motogripgear.com/              (home)
https://motogripgear.com/about/        (about)
https://motogripgear.com/customize/    (3D customizer)
https://motogripgear.com/contact/      (contact)
https://motogripgear.com/blog/         (blog listing)
```

### Shop Pages

```
https://motogripgear.com/shop/                    (shop root)
https://motogripgear.com/shop/mens/               (category)
https://motogripgear.com/shop/womens/             (category)
https://motogripgear.com/shop/kids/               (category)
https://motogripgear.com/shop/vests/              (category)
https://motogripgear.com/shop/limited/            (category)

https://motogripgear.com/shop/mens/black-biker/   (product: /shop/[category]/[slug]/)
```

**Product URL Rules:**
- Format: `/shop/[category]/[product-slug]/`
- Slug: kebab-case, no special characters, max 50 chars
- Example slugs:
  - `black-classic-biker-jacket`
  - `brown-cafe-racer-jacket`
  - `burgundy-bomber-jacket`
  - `womens-fitted-crop-jacket`

### Blog Pages

```
https://motogripgear.com/blog/                               (blog listing)
https://motogripgear.com/blog/leather-care-complete-guide/   (blog post)
```

**Blog URL Rules:**
- Format: `/blog/[post-slug]/`
- Slug: kebab-case, max 60 chars
- Include primary keyword in slug (helps CTR in SERP)

### Geo Pages

```
https://motogripgear.com/geo/london/
https://motogripgear.com/geo/manchester/
https://motogripgear.com/geo/newyork/
https://motogripgear.com/geo/losangeles/
https://motogripgear.com/geo/berlin/
https://motogripgear.com/geo/amsterdam/
```

### Legal Pages

```
https://motogripgear.com/privacy/
https://motogripgear.com/terms/
https://motogripgear.com/shipping/
```

### Old WordPress URLs (For 301 Redirects)

```
OLD: https://motogripgear.com/product/black-biker-jacket/
NEW: https://motogripgear.com/shop/mens/black-biker-jacket/

OLD: https://motogripgear.com/shop/
NEW: https://motogripgear.com/shop/

OLD: https://motogripgear.com/category/mens-jackets/
NEW: https://motogripgear.com/shop/mens/
```

---

## 4. IMAGE ALT TEXT REQUIREMENTS

### Product Images

**Rule:** Every product image has descriptive, keyword-aware alt text

**Format:** `[Color] [Material] [Style] [Category] [Modifier]`

**Examples:**

```html
<img 
  src="black-classic-biker-1.webp"
  alt="Black full-grain leather classic biker jacket with YKK zippers"
/>

<img 
  src="brown-cafe-racer-2.webp"
  alt="Brown vintage cafe racer leather jacket, hand-stitched detail"
/>

<img 
  src="womens-fitted-crop-3.webp"
  alt="Women's fitted crop leather jacket, burgundy suede, modern tailoring"
/>
```

### Category Images

**Format:** `[Category] [Descriptor]`

```html
<img 
  src="mens-hero.webp"
  alt="Men's leather motorcycle jackets collection: biker, bomber, cafe racer styles"
/>

<img 
  src="vests-category.webp"
  alt="Leather motorcycle vests: classic, sherpa-lined, custom motorcycle apparel"
/>
```

### Geo Page Hero Images

**Format:** `[City] [Context] leather motorcycle [descriptor]`

```html
<img 
  src="london-hero.webp"
  alt="London motorcycle rider wearing premium leather jacket with Big Ben in background"
/>

<img 
  src="berlin-hero.webp"
  alt="Berlin rider on Autobahn in custom leather motorcycle jacket"
/>
```

### Blog Post Images

**Format:** `[Topic] - [Descriptor]`

```html
<img 
  src="leather-care-cleaning.webp"
  alt="Leather care tutorial: cleaning full-grain leather jacket with specialized brush"
/>

<img 
  src="cafe-racer-style.webp"
  alt="Cafe racer motorcycle jacket style guide: vintage leather with modern fit"
/>
```

---

## 5. CORE WEB VITALS TARGETS (Mandatory)

### LCP (Largest Contentful Paint)

| Device | Target | Threshold |
|---|---|---|
| Mobile | < 2.0 seconds | PASS |
| Desktop | < 1.5 seconds | PASS |

**Optimization Strategy:**
- Preload critical images (hero, product primary image)
- Lazy load below-fold images
- Minify CSS/JS; defer non-critical
- Use WebP format (smaller file size)

### INP (Interaction to Next Paint)

| Device | Target | Threshold |
|---|---|---|
| Mobile | < 200ms | PASS |
| Desktop | < 200ms | PASS |

**Optimization Strategy:**
- Defer long tasks (JS processing >50ms)
- Use code-splitting per route
- Debounce input handlers (search, filters)
- Monitor 3D configurator interaction time

### CLS (Cumulative Layout Shift)

| Device | Target | Threshold |
|---|---|---|
| Mobile | < 0.05 | PASS |
| Desktop | < 0.05 | PASS |

**Optimization Strategy:**
- Reserve space for images (explicit width/height)
- No banner ads that push content down
- Sticky header: fixed height (no dynamic resizing)
- Font loading: `font-display: swap` (prevent invisible text)

### TTFB (Time to First Byte)

| Device | Target |
|---|---|
| Mobile | < 600ms |
| Desktop | < 400ms |

**Optimization Strategy:**
- Edge caching (Hostinger or CDN)
- Brotli compression enabled
- Database query optimization
- No blocking third-party scripts

---

## 6. MOBILE-FIRST INDEXING REQUIREMENTS

### Responsive Design (Mobile First)

**Rule:** Design mobile first; desktop is secondary

- [ ] All content accessible on 360px viewport
- [ ] Touch targets ≥ 44×44px
- [ ] Viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- [ ] No horizontal scroll
- [ ] No pinch-to-zoom required

### Critical Rendering Path (Mobile)

```html
<head>
  <!-- Critical (block rendering) -->
  <link rel="stylesheet" href="/styles/critical.css">
  
  <!-- Non-critical (defer) -->
  <link rel="preload" href="/styles/main.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
  
  <!-- Fonts -->
  <link rel="preload" href="/fonts/montserrat-bold.woff2" as="font" type="font/woff2" crossorigin>
  
  <!-- Third-party (defer) -->
  <script defer src="https://cdn.jsdelivr.net/npm/analytics@4/dist/index.min.js"></script>
</head>
```

### Mobile Performance Targets

| Metric | Mobile Target | Desktop Target |
|---|---|---|
| Lighthouse Performance | ≥ 90 | ≥ 95 |
| Lighthouse Accessibility | ≥ 95 | ≥ 95 |
| Lighthouse Best Practices | ≥ 95 | ≥ 95 |
| Lighthouse SEO | 100 | 100 |

---

## 7. INTERNAL LINKING ARCHITECTURE

### Navigation-Based Links (Header/Footer)

**Header Navigation:**
- Home
- Shop (dropdown: Men's, Women's, Kids, Vests, Limited)
- 3D Customize (primary CTA)
- About
- Blog
- Contact
- Account

**Footer Links:**
- Shop categories (Men's, Women's, Kids, Vests, Limited)
- Geo pages (London, Manchester, NYC, LA, Berlin, Amsterdam)
- Blog (recent posts)
- Company (About, Contact, Careers)
- Customer Service (FAQ, Shipping, Returns)
- Legal (Privacy, Terms)

### Contextual Links (Within Content)

**Product Page → Related Products:**
```
"Browse more [category] jackets"
"Shop all [color] leather apparel"
"Explore [style] jackets in other colors"
```

**Product Page → Customize:**
```
"Customize this jacket in 3D" (prominent CTA)
"Design your own [product type]" (hero section)
```

**Blog → Product Pages:**
```
"See our custom 3D leather jackets"
"Shop [product type] featured in this guide"
```

**Blog → Geo Pages:**
```
"Serving London, Manchester, NYC, LA, Berlin, Amsterdam riders"
"Find [product] delivered to your city"
```

### Breadcrumb Links

**Format:** `Home > [Category] > [Subcategory] > [Product/Post]`

**Examples:**
- Product: `Home > Shop > Men's Jackets > Black Classic Biker Jacket`
- Blog: `Home > Blog > Leather Care > Complete Leather Care Guide`
- Geo: `Home > Locations > London` (optional)

**Implementation:** BreadcrumbList JSON-LD + visible breadcrumb (optional on page)

### Link Distribution (Per Page Type)

| Page Type | Outbound Links | Internal Links | External Links |
|---|---|---|---|
| Home | 15-20 | 10-15 | 2-3 |
| Product | 8-12 | 6-10 | 1 |
| Blog | 5-8 | 4-6 | 2-3 |
| Category | 12-18 | 10-12 | 1-2 |
| Geo | 10-15 | 8-12 | 1 |

---

## 8. 301 REDIRECT PLAN (WordPress → React Migration)

### High-Priority Redirects (Indexed Pages)

| Old URL | New URL | Priority |
|---|---|---|
| `/product/[old-product-slug]/` | `/shop/[category]/[new-product-slug]/` | P0 |
| `/shop/` | `/shop/` | P0 |
| `/category/mens-jackets/` | `/shop/mens/` | P0 |
| `/category/womens-jackets/` | `/shop/womens/` | P0 |
| `/category/kids-gear/` | `/shop/kids/` | P0 |
| `/category/vests-chaps/` | `/shop/vests/` | P0 |
| `/category/limited-edition/` | `/shop/limited/` | P0 |
| `/blog/` | `/blog/` | P0 |
| `/blog/[old-post-slug]/` | `/blog/[new-post-slug]/` | P1 |
| `/about/` | `/about/` | P0 |
| `/contact/` | `/contact/` | P0 |

### Redirect Implementation

**Server-Level (Hostinger Node.js):**

```javascript
// In Express router
app.get('/product/:slug', (req, res) => {
  const productMap = {
    'old-black-jacket': '/shop/mens/black-classic-biker/',
    'old-brown-jacket': '/shop/mens/brown-cafe-racer/',
    // ... map all old slugs to new URLs
  };
  const newUrl = productMap[req.params.slug];
  if (newUrl) {
    res.redirect(301, newUrl);
  } else {
    res.status(404).send('Product not found');
  }
});

app.get('/category/:category', (req, res) => {
  const categoryMap = {
    'mens-jackets': '/shop/mens/',
    'womens-jackets': '/shop/womens/',
    'kids-gear': '/shop/kids/',
    // ... map all old categories
  };
  const newUrl = categoryMap[req.params.category];
  if (newUrl) {
    res.redirect(301, newUrl);
  }
});
```

### Redirect Verification

- [ ] Test 10 random old URLs with Redirect Checker tool
- [ ] Verify 301 status code (not 302 temporary)
- [ ] Check Google Search Console: Crawl Errors report (should show 0 within 1 week)
- [ ] Monitor old URLs in GSC; should see "redirect found" message
- [ ] After 3 months, old URLs should be replaced with new in GSC index

---

## 9. PERFORMANCE BUDGET (Hard Targets)

### File Size Limits (Above the Fold)

| Metric | Mobile Limit | Desktop Limit |
|---|---|---|
| Total Page Weight | < 500 KB | < 800 KB |
| CSS | < 50 KB | < 75 KB |
| JS (critical path) | < 50 KB | < 75 KB |
| Images | < 300 KB | < 500 KB |

### Image Optimization

**Format:** WebP only (no JPEG/PNG)

**Quality Settings:**
- Product images: 75-80 quality
- Hero images: 80-85 quality
- Thumbnails: 60-70 quality

**Responsive Images (srcset):**

```html
<img 
  src="black-biker-600.webp"
  srcset="black-biker-600.webp 600w,
          black-biker-1000.webp 1000w,
          black-biker-1600.webp 1600w"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 800px"
  loading="lazy"
  decoding="async"
/>
```

### Script Optimization

**Critical Path:**
- Inline critical CSS (above-fold styles only)
- Defer non-critical JS
- No third-party scripts in `<head>`

**Third-Party Scripts:**
- Analytics: Load after `window.load` event
- Ad networks: Load asynchronously
- Chat/support: Load on demand (lazy)

---

## 10. HREFLANG IMPLEMENTATION

### Geo Pages (Multilingual Targeting)

```html
<!-- /geo/london/ (English, UK) -->
<link rel="canonical" href="https://motogripgear.com/geo/london/" />
<link rel="alternate" hreflang="en-GB" href="https://motogripgear.com/geo/london/" />
<link rel="alternate" hreflang="en" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />

<!-- /geo/berlin/ (German) -->
<link rel="canonical" href="https://motogripgear.com/geo/berlin/" />
<link rel="alternate" hreflang="de-DE" href="https://motogripgear.com/geo/berlin/" />
<link rel="alternate" hreflang="de" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />

<!-- /geo/amsterdam/ (Dutch) -->
<link rel="canonical" href="https://motogripgear.com/geo/amsterdam/" />
<link rel="alternate" hreflang="nl-NL" href="https://motogripgear.com/geo/amsterdam/" />
<link rel="alternate" hreflang="nl" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
```

### Non-Geo Pages (x-default only)

```html
<!-- /shop/, /blog/, /about/, etc. -->
<link rel="canonical" href="https://motogripgear.com/shop/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/shop/" />
```

### Hreflang Validation

- [ ] Test with Google Search Console > International Targeting report
- [ ] Verify no hreflang errors reported
- [ ] Confirm each geo page shows correct language targeting

---

## 11. STRUCTURED DATA (JSON-LD) VERIFICATION

### Validate All Schemas

```bash
# Test with Google Rich Results Test
https://search.google.com/test/rich-results

# Validate with Schema.org Validator
https://validator.schema.org/
```

### Required Schemas

- [ ] Organization (home page)
- [ ] LocalBusiness (6 geo pages)
- [ ] Product (all product pages)
- [ ] BreadcrumbList (all non-home pages)
- [ ] FAQPage (contact + customize pages)
- [ ] BlogPosting (all blog posts)
- [ ] WebSite SearchAction (home page)
- [ ] ItemList (shop categories + blog listing)

### Validation Checklist

- [ ] 0 JSON-LD parsing errors in Google Rich Results Test
- [ ] All prices in correct currency format
- [ ] All dates in ISO 8601 format
- [ ] No hardcoded "PLACEHOLDER" values in production schemas
- [ ] Review schema shows actual ratings (if reviews live)

---

## 12. LAUNCH CHECKLIST

### Pre-Launch (Week -1)

- [ ] All redirects configured (301s from old WordPress URLs)
- [ ] Robots.txt deployed to production
- [ ] Sitemap index deployed (sitemap.xml + 4 sub-sitemaps)
- [ ] Canonical tags on all pages (self-referential or proper)
- [ ] Hreflang tags on geo pages
- [ ] All images optimized (WebP, <100KB product images, <200KB heroes)
- [ ] Alt text on all images
- [ ] Meta title/description unique on all pages
- [ ] Open Graph tags on all pages
- [ ] Twitter Card tags on all pages
- [ ] JSON-LD schemas on all pages (validated, no errors)
- [ ] Core Web Vitals: Mobile 90+, Desktop 95+ Lighthouse
- [ ] No 404 errors on key pages
- [ ] SSL certificate active (HTTPS only)

### Launch Day (Day 0)

- [ ] Deploy site to production (motogripgear.com)
- [ ] Verify all pages accessible (spot-check 10 key URLs)
- [ ] Verify redirects working (test 3 old WordPress URLs)
- [ ] Verify robots.txt accessible at root
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Monitor server logs for 5xx errors

### Post-Launch (Week 1)

- [ ] Check Google Search Console: Coverage report
  - Should show 0 errors
  - 400-500 products indexed
  - 50+ blog posts indexed
  - 6 geo pages indexed
  - 17 core pages indexed
- [ ] Check Bing Webmaster Tools: Index status
- [ ] Monitor Core Web Vitals in GSC
- [ ] Check Lighthouse on 3 key pages (desktop + mobile)
- [ ] Verify redirects in GSC: "Crawl > Redirects" report
- [ ] Monitor organic traffic (expect 0-10 sessions week 1; ramp to 50-100 by week 4)

### Post-Launch (Month 1)

- [ ] All 6 geo pages should be indexed
- [ ] All product pages should be indexed
- [ ] Monitor rankings for primary keywords
  - London: "leather motorcycle jacket London" (target: top 50 by end of month 1)
  - NYC: "custom leather jacket New York" (target: top 50)
- [ ] Check Core Web Vitals: All should be GREEN by week 2
- [ ] Verify no mobile usability issues in GSC

---

## Performance Monitoring Dashboard

Set up monitoring for:

1. **Google Search Console:**
   - Coverage (errors, warnings, valid)
   - Performance (impressions, clicks, CTR, average position)
   - Core Web Vitals (mobile + desktop)
   - International Targeting (hreflang issues)

2. **Google PageSpeed Insights:**
   - Weekly tests on key pages (home, product, blog, customize)
   - Monitor LCP, INP, CLS, TTFB
   - Track Lighthouse scores over time

3. **Ahrefs / SEMrush (Optional):**
   - Rank tracking for primary keywords
   - Backlink monitoring
   - Competitor comparison

---

## Summary

| Requirement | Status | Owner |
|---|---|---|
| Robots.txt configured | [ ] | Developer |
| Canonical tags implemented | [ ] | Developer |
| URL structure locked | [ ] | Developer |
| Image alt text documented | [ ] | Copywriter |
| Core Web Vitals targets set | [ ] | Developer/QA |
| Mobile-first responsive design | [ ] | Developer |
| Internal linking architecture | [ ] | Developer |
| 301 redirects configured | [ ] | Developer |
| Performance budget targets | [ ] | Developer/QA |
| Hreflang tags on geo pages | [ ] | Developer |
| JSON-LD schemas validated | [ ] | Developer/SEO |
| Launch checklist completed | [ ] | Project Manager |

