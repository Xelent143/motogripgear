# Sitemap Strategy — MotoGrip Gear
**SEO Agent**  
**Date:** 2026-04-10  
**Status:** Ready for Developer Implementation

---

## Overview

This document outlines the XML sitemap structure, priority levels, changefreq guidelines, and hreflang strategy for multi-market (US/UK/EU) geo targeting.

---

## Part 1: XML Sitemap Structure

### Sitemap Index (sitemap.xml)

The root sitemap index that points to all sub-sitemaps:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://motogripgear.com/sitemap-core.xml</loc>
    <lastmod>2026-04-10</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://motogripgear.com/sitemap-products.xml</loc>
    <lastmod>2026-04-10</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://motogripgear.com/sitemap-blog.xml</loc>
    <lastmod>2026-04-10</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://motogripgear.com/sitemap-images.xml</loc>
    <lastmod>2026-04-10</lastmod>
  </sitemap>
</sitemapindex>
```

---

### Sitemap 1: Core Pages (sitemap-core.xml)

Static pages with priority and changefreq:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

  <!-- HOME PAGE -->
  <url>
    <loc>https://motogripgear.com/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- CORE PAGES -->
  <url>
    <loc>https://motogripgear.com/about/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/shop/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/shop/mens/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/shop/womens/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/shop/kids/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/shop/vests/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/shop/limited/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>bi-weekly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/customize/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.95</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/blog/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/contact/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- LEGAL PAGES -->
  <url>
    <loc>https://motogripgear.com/privacy/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.4</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/terms/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.4</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/shipping/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>quarterly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- GEO PAGES -->
  <url>
    <loc>https://motogripgear.com/geo/london/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <xhtml:link rel="alternate" hreflang="en-GB" href="https://motogripgear.com/geo/london/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
  </url>

  <url>
    <loc>https://motogripgear.com/geo/manchester/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <xhtml:link rel="alternate" hreflang="en-GB" href="https://motogripgear.com/geo/manchester/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
  </url>

  <url>
    <loc>https://motogripgear.com/geo/newyork/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <xhtml:link rel="alternate" hreflang="en-US" href="https://motogripgear.com/geo/newyork/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
  </url>

  <url>
    <loc>https://motogripgear.com/geo/losangeles/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <xhtml:link rel="alternate" hreflang="en-US" href="https://motogripgear.com/geo/losangeles/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
  </url>

  <url>
    <loc>https://motogripgear.com/geo/berlin/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <xhtml:link rel="alternate" hreflang="de-DE" href="https://motogripgear.com/geo/berlin/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
  </url>

  <url>
    <loc>https://motogripgear.com/geo/amsterdam/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <xhtml:link rel="alternate" hreflang="nl-NL" href="https://motogripgear.com/geo/amsterdam/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
  </url>

</urlset>
```

---

### Sitemap 2: Products (sitemap-products.xml)

Generated dynamically; includes all 400-500 product pages:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <!-- EXAMPLE PRODUCTS -->
  <url>
    <loc>https://motogripgear.com/shop/mens/black-classic-biker/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <image:image>
      <image:loc>https://motogripgear.com/images/products/black-classic-biker-1.webp</image:loc>
      <image:title>Black Classic Biker Jacket</image:title>
    </image:image>
    <image:image>
      <image:loc>https://motogripgear.com/images/products/black-classic-biker-2.webp</image:loc>
      <image:title>Detail Shot - Stitching</image:title>
    </image:image>
  </url>

  <!-- [400+ more product URLs] -->

</urlset>
```

**Automation Notes:**
- Generate from product database (MySQL query: SELECT * FROM products)
- Update `lastmod` based on product update timestamp
- Include 2-3 product images per product in image sitemap
- Priority: 0.7 for standard products, 0.8 for featured/best-sellers

---

### Sitemap 3: Blog Posts (sitemap-blog.xml)

Generated dynamically as new blog posts are published:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <url>
    <loc>https://motogripgear.com/blog/leather-care-complete-guide/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/blog/motorcycle-jacket-styles-explained/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://motogripgear.com/blog/3d-customizer-future-of-apparel/</loc>
    <lastmod>2026-04-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>

  <!-- [50+ more blog post URLs] -->

</urlset>
```

**Automation Notes:**
- Generate from blog posts database (MySQL query: SELECT * FROM blog_posts)
- Update `lastmod` based on post publication/update date
- New blog posts automatically crawled by Google within 48 hours
- Priority: 0.7-0.75 (slightly lower than product pages)

---

### Sitemap 4: Images (sitemap-images.xml)

Image sitemap for product and category images:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <url>
    <loc>https://motogripgear.com/shop/mens/black-classic-biker/</loc>
    <image:image>
      <image:loc>https://motogripgear.com/images/products/black-classic-biker-1.webp</image:loc>
      <image:title>Black Classic Biker Jacket - Front View</image:title>
    </image:image>
    <image:image>
      <image:loc>https://motogripgear.com/images/products/black-classic-biker-2.webp</image:loc>
      <image:title>Black Classic Biker Jacket - Detail Stitching</image:title>
    </image:image>
    <image:image>
      <image:loc>https://motogripgear.com/images/products/black-classic-biker-3.webp</image:loc>
      <image:title>Black Classic Biker Jacket - Side View</image:title>
    </image:image>
  </url>

  <!-- [400+ product image URLs] -->

  <!-- CATEGORY HERO IMAGES -->
  <url>
    <loc>https://motogripgear.com/shop/mens/</loc>
    <image:image>
      <image:loc>https://motogripgear.com/images/category/mens-hero.webp</image:loc>
      <image:title>Men's Leather Jackets Collection</image:title>
    </image:image>
  </url>

  <!-- GEO PAGE IMAGES -->
  <url>
    <loc>https://motogripgear.com/geo/london/</loc>
    <image:image>
      <image:loc>https://motogripgear.com/images/geo/london-hero.webp</image:loc>
      <image:title>Premium Leather Jackets for London Riders</image:title>
    </image:image>
  </url>

  <!-- [6 geo page images] -->

</urlset>
```

**Optimization Notes:**
- Include 2-3 images per product (front, detail, side views)
- Include 1 image per category/geo page (hero image)
- Ensure all images are WebP format for performance
- Provide descriptive `<image:title>` for accessibility
- Total image sitemap: ~1,200-1,500 image URLs

---

## Part 2: Priority & Changefreq Guidelines

| Page Type | Priority | Changefreq | Justification |
|---|---|---|---|
| Home | 1.0 | weekly | Entry point; updated frequently with promotions/featured products |
| Customize | 0.95 | monthly | Core differentiator; only changes when features update |
| Shop (category) | 0.9 | weekly | Updated when inventory changes, filters adjust |
| Geo pages | 0.85 | weekly | SEO engines; updated with local testimonials/offers |
| Product detail | 0.7 | monthly | Updated when reviews/inventory changes |
| Blog listing | 0.8 | weekly | Updated with new posts |
| Blog post | 0.7 | monthly | Content ages; updated for typos/clarifications |
| About | 0.8 | monthly | Changes quarterly with company updates |
| Contact | 0.6 | monthly | Changes when hours/contact details update |
| Shipping | 0.6 | quarterly | Policy changes quarterly |
| Legal (Privacy, Terms) | 0.4 | yearly | Legal pages rarely change |

---

## Part 3: Hreflang Strategy for Multi-Geo

### Geo Pages with Hreflang

Each geo page declares language/region targeting:

#### London Page Header

```html
<link rel="canonical" href="https://motogripgear.com/geo/london/" />
<link rel="alternate" hreflang="en-GB" href="https://motogripgear.com/geo/london/" />
<link rel="alternate" hreflang="en" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
```

#### Manchester Page Header

```html
<link rel="canonical" href="https://motogripgear.com/geo/manchester/" />
<link rel="alternate" hreflang="en-GB" href="https://motogripgear.com/geo/manchester/" />
<link rel="alternate" hreflang="en" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
```

#### New York Page Header

```html
<link rel="canonical" href="https://motogripgear.com/geo/newyork/" />
<link rel="alternate" hreflang="en-US" href="https://motogripgear.com/geo/newyork/" />
<link rel="alternate" hreflang="en" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
```

#### Berlin Page Header

```html
<link rel="canonical" href="https://motogripgear.com/geo/berlin/" />
<link rel="alternate" hreflang="de-DE" href="https://motogripgear.com/geo/berlin/" />
<link rel="alternate" hreflang="de" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
```

#### Amsterdam Page Header

```html
<link rel="canonical" href="https://motogripgear.com/geo/amsterdam/" />
<link rel="alternate" hreflang="nl-NL" href="https://motogripgear.com/geo/amsterdam/" />
<link rel="alternate" hreflang="nl" href="https://motogripgear.com/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/" />
```

### Default Hreflang for Non-Geo Pages

All non-geo pages use generic `x-default`:

```html
<link rel="canonical" href="https://motogripgear.com/shop/" />
<link rel="alternate" hreflang="x-default" href="https://motogripgear.com/shop/" />
```

---

## Part 4: Sitemap Submission & Monitoring

### Initial Setup (Pre-Launch)

1. **Submit to Google Search Console:**
   - Add property: motogripgear.com
   - Submit sitemap index: https://motogripgear.com/sitemap.xml
   - Verify 4 sub-sitemaps are discovered within 24 hours

2. **Submit to Bing Webmaster Tools:**
   - Submit same sitemap URL
   - Verify 4 sub-sitemaps are discovered

3. **Test with SEO Tools:**
   - Screaming Frog: Crawl sitemap index, verify all links respond 200 OK
   - Google Search Console: Rich Results report should show 0 errors within 48 hours

### Ongoing Monitoring

**Weekly:**
- Check Google Search Console for sitemap crawl errors
- Monitor "Coverage" report for errors/warnings
- Check that new products/blog posts appear in sitemap within 48 hours

**Monthly:**
- Review search analytics for pages with high impressions/low CTR (optimize meta tags)
- Monitor Google PageSpeed Insights scores for top 10 landing pages

**Quarterly:**
- Audit product inventory; remove discontinued products from sitemap
- Review geo page performance (are London/NYC pages ranking?)

---

## Part 5: robots.txt Configuration

Place at `https://motogripgear.com/robots.txt`:

```
User-agent: *
Allow: /

# Sitemaps
Sitemap: https://motogripgear.com/sitemap.xml
Sitemap: https://motogripgear.com/sitemap-core.xml
Sitemap: https://motogripgear.com/sitemap-products.xml
Sitemap: https://motogripgear.com/sitemap-blog.xml
Sitemap: https://motogripgear.com/sitemap-images.xml

# Disallow crawling of user-generated content (avoid scraping)
Disallow: /account/
Disallow: /checkout/
Disallow: /cart/
Disallow: /search?

# Disallow crawling of admin pages
Disallow: /admin/
Disallow: /api/

# Allow search engines to crawl images
Allow: /images/
```

---

## Part 6: Image Sitemap Best Practices

### Image Naming Convention

Use descriptive WebP filenames:

```
/images/products/black-classic-biker-1.webp (front view)
/images/products/black-classic-biker-2.webp (detail/texture)
/images/products/black-classic-biker-3.webp (side view)
/images/category/mens-hero.webp
/images/geo/london-hero.webp
```

### Image Alt Text

All product images include descriptive alt text:

```html
<img 
  src="https://motogripgear.com/images/products/black-classic-biker-1.webp"
  alt="Black full-grain leather classic biker jacket with YKK zippers"
  loading="lazy"
  decoding="async"
/>
```

### Image Optimization

- Format: WebP (smaller file size than JPEG/PNG)
- Compression: 70-80 quality setting
- Max file size: 100 KB for product images, 200 KB for hero images
- Responsive: Include srcset for multiple resolutions

---

## Part 7: Submission Checklist

Before launch, complete:

- [ ] Generate sitemap-core.xml with all 17 core pages
- [ ] Generate sitemap-products.xml with all 400+ products
- [ ] Generate sitemap-blog.xml (will grow as posts are published)
- [ ] Generate sitemap-images.xml with all product + category + geo images
- [ ] Create sitemap index (sitemap.xml) pointing to all 4 sub-sitemaps
- [ ] Deploy robots.txt to root
- [ ] Test robots.txt with Google Search Console URL Inspector
- [ ] Submit sitemap index to Google Search Console
- [ ] Submit sitemap index to Bing Webmaster Tools
- [ ] Verify all 4 sub-sitemaps discovered within 24 hours
- [ ] Crawl with Screaming Frog; verify 0 404s
- [ ] Monitor Search Console for indexing coverage
- [ ] Validate hreflang tags on all geo pages

---

## Summary

| Metric | Value |
|---|---|
| Total Core Pages | 17 |
| Total Product Pages | 400-500 |
| Total Blog Posts (Year 1) | 50+ |
| Total Images | 1,200-1,500 |
| Geo Pages | 6 |
| Category Pages | 5 |
| Sitemaps | 4 (core, products, blog, images) |
| Hreflang Variants | 6 (London, Manchester, NYC, LA, Berlin, Amsterdam) |

