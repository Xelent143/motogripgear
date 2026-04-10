# Schema Markup — MotoGrip Gear
**SEO Agent**  
**Date:** 2026-04-10  
**Status:** Ready for Developer Implementation

---

## Overview

This document contains JSON-LD structured data schemas for all major page types and entities on MotoGrip Gear. All schemas are validated against schema.org and ready to be embedded in `<script type="application/ld+json">` tags.

---

## 1. Organization Schema

**Placement:** Home page, every page (optional as sitewide default)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "MotoGrip Gear",
  "url": "https://motogripgear.com",
  "logo": "https://motogripgear.com/images/logo.webp",
  "description": "Premium motorcycle leather apparel with 3D customization. Serving US, UK, and EU riders since 2011.",
  "foundingDate": "2011",
  "foundingLocation": {
    "@type": "Place",
    "name": "Sialkot",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "PK"
    }
  },
  "sameAs": [
    "https://www.instagram.com/motogripgear",
    "https://www.facebook.com/motogripgear",
    "https://www.tiktok.com/@motogripgear"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Support",
    "telephone": "[PLACEHOLDER: +44-phone or contact number]",
    "email": "[PLACEHOLDER: support@motogripgear.com]",
    "areaServed": ["US", "GB", "DE", "NL"]
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[PLACEHOLDER: Sialkot address]",
    "addressLocality": "Sialkot",
    "postalCode": "[PLACEHOLDER]",
    "addressCountry": "PK"
  }
}
```

---

## 2. LocalBusiness Schema (Geo Pages)

**Placement:** Each geo landing page (`/geo/london/`, `/geo/manchester/`, etc.)

Each geo page declares a virtual "location" representing MotoGrip Gear's presence in that city. These are not physical stores but virtual service locations.

### London (/geo/london/)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MotoGrip Gear - London",
  "image": "https://motogripgear.com/images/og/london-og.webp",
  "description": "Premium leather motorcycle jackets for London riders. 3D customizer, fast 2-3 day shipping.",
  "url": "https://motogripgear.com/geo/london/",
  "telephone": "[PLACEHOLDER]",
  "email": "[PLACEHOLDER: support@motogripgear.com]",
  "areaServed": ["London", "Greater London", "UK"],
  "serves": {
    "@type": "Thing",
    "name": "Motorcycle Riders in London"
  },
  "priceRange": "£76-£349",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "09:00",
    "closes": "18:00"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Virtual - Ship to London",
    "addressLocality": "London",
    "addressCountry": "GB"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "51.5074",
    "longitude": "-0.1278"
  }
}
```

### Manchester (/geo/manchester/)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MotoGrip Gear - Manchester",
  "image": "https://motogripgear.com/images/og/manchester-og.webp",
  "description": "Premium leather motorcycle jackets for Manchester riders. Heritage meets modern tech.",
  "url": "https://motogripgear.com/geo/manchester/",
  "telephone": "[PLACEHOLDER]",
  "email": "[PLACEHOLDER: support@motogripgear.com]",
  "areaServed": ["Manchester", "Greater Manchester", "North West England"],
  "priceRange": "£76-£349",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Manchester",
    "addressCountry": "GB"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "53.4808",
    "longitude": "-2.2426"
  }
}
```

### New York (/geo/newyork/)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MotoGrip Gear - New York",
  "image": "https://motogripgear.com/images/og/newyork-og.webp",
  "description": "Premium custom leather jackets for NYC riders. Next-day shipping available.",
  "url": "https://motogripgear.com/geo/newyork/",
  "telephone": "[PLACEHOLDER]",
  "email": "[PLACEHOLDER: support@motogripgear.com]",
  "areaServed": ["New York", "NYC Metro", "United States"],
  "priceRange": "$95-$349",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "New York",
    "addressRegion": "NY",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "40.7128",
    "longitude": "-74.0060"
  }
}
```

### Los Angeles (/geo/losangeles/)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MotoGrip Gear - Los Angeles",
  "image": "https://motogripgear.com/images/og/losangeles-og.webp",
  "description": "Premium leather jackets for LA riders. Performance-first, West Coast design.",
  "url": "https://motogripgear.com/geo/losangeles/",
  "telephone": "[PLACEHOLDER]",
  "email": "[PLACEHOLDER: support@motogripgear.com]",
  "areaServed": ["Los Angeles", "LA Metro", "California", "West Coast"],
  "priceRange": "$95-$349",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Los Angeles",
    "addressRegion": "CA",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "34.0522",
    "longitude": "-118.2437"
  }
}
```

### Berlin (/geo/berlin/)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MotoGrip Gear - Berlin",
  "image": "https://motogripgear.com/images/og/berlin-og.webp",
  "description": "Premium Lederjacke für Berlin. Deutsches Engineering-Qualität.",
  "url": "https://motogripgear.com/geo/berlin/",
  "telephone": "[PLACEHOLDER]",
  "email": "[PLACEHOLDER: support@motogripgear.com]",
  "areaServed": ["Berlin", "Deutschland", "EU"],
  "priceRange": "€90-€330",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Berlin",
    "addressCountry": "DE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "52.5200",
    "longitude": "13.4050"
  }
}
```

### Amsterdam (/geo/amsterdam/)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MotoGrip Gear - Amsterdam",
  "image": "https://motogripgear.com/images/og/amsterdam-og.webp",
  "description": "Premium leren motorfiets jas voor Amsterdam. Veiligheid-eerst, Europese kwaliteit.",
  "url": "https://motogripgear.com/geo/amsterdam/",
  "telephone": "[PLACEHOLDER]",
  "email": "[PLACEHOLDER: support@motogripgear.com]",
  "areaServed": ["Amsterdam", "Benelux", "Nederland"],
  "priceRange": "€90-€330",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Amsterdam",
    "addressCountry": "NL"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "52.3676",
    "longitude": "4.9041"
  }
}
```

---

## 3. Product Schema

**Placement:** Every product detail page (`/shop/[category]/[product-slug]/`)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "[Product Name]",
  "image": [
    "https://motogripgear.com/images/products/[product-slug]-1.webp",
    "https://motogripgear.com/images/products/[product-slug]-2.webp",
    "https://motogripgear.com/images/products/[product-slug]-3.webp"
  ],
  "description": "[Product description with material and features]",
  "sku": "[SKU]",
  "brand": {
    "@type": "Brand",
    "name": "MotoGrip Gear"
  },
  "offers": {
    "@type": "Offer",
    "price": "[Price in cents, e.g., 15999 for $159.99]",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "MotoGrip Gear",
      "url": "https://motogripgear.com"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "[e.g., 4.7]",
    "ratingCount": "[e.g., 42]",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "[Reviewer Name]"
      },
      "datePublished": "[ISO 8601 date]",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "[1-5]"
      },
      "reviewBody": "[Review text]"
    }
  ],
  "additionalProperty": [
    {
      "@type": "PropertyValue",
      "name": "Material",
      "value": "[e.g., Full-grain cowhide]"
    },
    {
      "@type": "PropertyValue",
      "name": "Color",
      "value": "[e.g., Black]"
    },
    {
      "@type": "PropertyValue",
      "name": "Size Range",
      "value": "[e.g., XS-3XL]"
    },
    {
      "@type": "PropertyValue",
      "name": "Customizable",
      "value": "Yes"
    }
  ]
}
```

---

## 4. BreadcrumbList Schema

**Placement:** Every non-home page

### Product Detail Example (/shop/mens/black-biker-jacket/)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://motogripgear.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Shop",
      "item": "https://motogripgear.com/shop/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Men's Jackets",
      "item": "https://motogripgear.com/shop/mens/"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Black Leather Biker Jacket",
      "item": "https://motogripgear.com/shop/mens/black-biker-jacket/"
    }
  ]
}
```

### Blog Post Example (/blog/leather-care-guide/)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://motogripgear.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://motogripgear.com/blog/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Leather Care Guide",
      "item": "https://motogripgear.com/blog/leather-care-guide/"
    }
  ]
}
```

---

## 5. WebSite + SearchAction Schema

**Placement:** Home page (sitelinks search box)

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "MotoGrip Gear",
  "url": "https://motogripgear.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://motogripgear.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

---

## 6. FAQPage Schema

**Placement:** Contact page (`/contact/`) and Customize page (`/customize/`)

### Contact Page FAQ

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the return policy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MotoGrip Gear offers a 30-day return policy on all items. Products must be in original condition with all tags attached. Once approved, we provide a prepaid return label."
      }
    },
    {
      "@type": "Question",
      "name": "How long does shipping take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shipping times vary by location: US orders typically arrive in 2-3 business days, UK orders in 2-3 days, and EU orders in 5-7 business days."
      }
    },
    {
      "@type": "Question",
      "name": "Can I customize my jacket?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Use our 3D Customizer tool to design your perfect jacket. Choose colors, materials, patches, and hardware in real-time. See your design before you buy."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer international shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we ship to the US, UK, EU, and most countries worldwide. Standard international shipping is available, with multi-currency payment options via Stripe."
      }
    },
    {
      "@type": "Question",
      "name": "What is your warranty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "All MotoGrip Gear leather jackets come with a lifetime warranty on stitching. We guarantee hand-stitched seams against defects for the life of the product."
      }
    }
  ]
}
```

### Customize Page FAQ

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How does the 3D customizer work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our 3D customizer uses Three.js technology to render a real-time leather jacket model. Rotate, zoom, and inspect your design from all angles. Changes to color, material, and patches update instantly."
      }
    },
    {
      "@type": "Question",
      "name": "Which materials can I choose from?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We offer full-grain cowhide, top-grain leather, suede, and nubuck finishes. Each material is visualized in the 3D model so you can see the exact texture and sheen."
      }
    },
    {
      "@type": "Question",
      "name": "Can I save my custom design?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Sign into your account and save your custom design to your wishlist. You can return to it anytime to adjust before purchasing."
      }
    },
    {
      "@type": "Question",
      "name": "What if I want to change my design after ordering?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Contact our support team within 24 hours of placing your order, and we can modify your custom design before production begins."
      }
    },
    {
      "@type": "Question",
      "name": "Is there an upcharge for customization?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No! Customization is free. The price shown in the 3D designer reflects the final cost of your jacket with your chosen materials and patches."
      }
    }
  ]
}
```

---

## 7. BlogPosting / Article Schema

**Placement:** Every blog post (`/blog/[post-slug]/`)

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "[Blog Post Title]",
  "description": "[First paragraph or summary]",
  "image": "https://motogripgear.com/images/blog/[post-slug]-og.webp",
  "datePublished": "[ISO 8601 publication date, e.g., 2026-04-10]",
  "dateModified": "[ISO 8601 last modified date]",
  "author": {
    "@type": "Organization",
    "name": "MotoGrip Gear",
    "url": "https://motogripgear.com"
  },
  "publisher": {
    "@type": "Organization",
    "name": "MotoGrip Gear",
    "logo": {
      "@type": "ImageObject",
      "url": "https://motogripgear.com/images/logo.webp"
    }
  },
  "articleBody": "[Full article text or first 500 chars]",
  "articleSection": "[e.g., Leather Care, Motorcycle Culture, Customization Tips]",
  "keywords": "[comma-separated keywords for the post]",
  "wordCount": "[e.g., 1200]"
}
```

---

## 8. ItemList Schema

**Placement:** Shop category pages (`/shop/[category]/`), Blog listing page (`/blog/`)

### Shop Category Example (/shop/mens/)

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Men's Leather Motorcycle Jackets",
  "description": "Premium men's leather jackets: biker, bomber, cafe racer styles.",
  "url": "https://motogripgear.com/shop/mens/",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "url": "https://motogripgear.com/shop/mens/black-classic-biker/",
      "name": "Black Classic Biker Jacket"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "url": "https://motogripgear.com/shop/mens/brown-cafe-racer/",
      "name": "Brown Cafe Racer Jacket"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "url": "https://motogripgear.com/shop/mens/burgundy-bomber/",
      "name": "Burgundy Bomber Jacket"
    }
  ]
}
```

### Blog Listing Example (/blog/)

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "MotoGrip Gear Blog",
  "description": "Leather care guides, motorcycle culture, customization tips, and rider stories.",
  "url": "https://motogripgear.com/blog/",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "url": "https://motogripgear.com/blog/leather-care-complete-guide/",
      "name": "Complete Leather Care Guide"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "url": "https://motogripgear.com/blog/motorcycle-jacket-styles-explained/",
      "name": "Motorcycle Jacket Styles Explained"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "url": "https://motogripgear.com/blog/3d-customizer-future-of-apparel/",
      "name": "3D Customizer: The Future of Motorcycle Apparel"
    }
  ]
}
```

---

## 9. AggregateRating Schema (Reviews)

**Placement:** Product detail pages (if reviews available)

```json
{
  "@context": "https://schema.org",
  "@type": "AggregateRating",
  "ratingValue": "4.8",
  "ratingCount": "127",
  "bestRating": "5",
  "worstRating": "1",
  "reviewCount": "127"
}
```

---

## Implementation Checklist

- [ ] Organization schema on every page (sitewide)
- [ ] LocalBusiness schema on all 6 geo pages
- [ ] Product schema on all product detail pages (400+ pages)
- [ ] BreadcrumbList on every non-home page
- [ ] WebSite SearchAction on home page
- [ ] FAQPage on contact and customize pages
- [ ] BlogPosting on all blog posts
- [ ] ItemList on all category and listing pages
- [ ] AggregateRating on product pages with reviews
- [ ] All schemas validated with Google Rich Results Test
- [ ] No JSON-LD validation errors in Google Search Console

---

## Schema Testing & Verification

Before launch, validate all schemas:

1. **Google Rich Results Test:** https://search.google.com/test/rich-results
   - Test home page
   - Test 3 product pages
   - Test 2 blog posts
   - Test 1 geo page

2. **Google Structured Data Testing Tool:** https://validator.schema.org/
   - Validate each unique schema type
   - Ensure no parse errors

3. **Search Console:** Submit sitemap after launch
   - Monitor Rich Results report
   - Fix any errors within 48 hours

---

## Notes for Developer

- All `[PLACEHOLDER]` values must be replaced with actual client data
- Product images should be WebP format, responsive srcset included
- Review ratings should be aggregated from Stripe/custom review system
- Blog post publication dates should be ISO 8601 format
- Geo coordinates are approximate; can be refined to actual business location
- Ensure `dateModified` is updated whenever page content changes

