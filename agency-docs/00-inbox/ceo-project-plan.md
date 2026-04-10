# Project Plan — MotoGrip Gear

**Date:** 2026-04-10
**CEO:** Sialkot AI Masters
**Client:** Chand Rizvi — motogripgear.com

---

## Client Summary

MotoGrip Gear is an e-commerce brand specializing in premium motorcycle leather apparel and accessories. Their current catalog spans leather jackets (biker, bomber, hooded, shearling), vests, pants, chaps, bags, and hats across men's, women's, kids, fashion series (hair-on cow leather), and limited edition collections. They currently run on WordPress/WooCommerce with the Woodmart theme, serving customers primarily in GBP but targeting US, UK, and EU markets.

Chand Rizvi wants a full rebuild on the SSM template — a modern React e-commerce platform with full Stripe checkout, a 3D product configurator (a first in the motorcycle leather market), and a custom admin panel so he can self-manage the store post-launch. The brand voice is premium-luxury: high-end leather craftsmanship with exclusivity.

## Project Objective

**Build MotoGrip Gear a premium e-commerce platform with a 3D leather jacket configurator that no competitor in the motorcycle apparel space currently offers, enabling Chand to sell directly to riders across the US, UK, and EU with a brand presence that competes with heritage names like Goldtop while outpacing them technologically.**

## Memorable Difference

**"The only motorcycle leather store where you can customize your jacket in 3D before buying."** — No competitor (RevZilla, LeatherUp, Goldtop, Daniel Smart, Lewis Leathers, Aero Leather) has a 3D product configurator. Daniel Smart has a basic 2D builder, but nothing immersive. MotoGrip Gear's 3D customizer becomes the anchor experience that every page, every CTA, and every piece of copy points toward.

## SSM Modules to Enable

| Module | Enable? | Justification |
|---|---|---|
| Core marketing (Home, About, Services, Contact, RFQ) | ✅ | Always on |
| Legal (Privacy, Terms, Shipping) | ✅ | Always on |
| Product Catalog (Products, ProductDetail) | ✅ | Core e-commerce — migrating WooCommerce products |
| Shop + Stripe Checkout | ✅ | Client confirmed — full e-commerce with Stripe |
| 3D Configurator (Customize.tsx) | ✅ | **THE memorable difference** — jacket customizer |
| Admin / CMS | ✅ | Client self-manages post-launch |
| Location Landing Pages (GeoLanding) | ✅ | US + UK + EU geo targeting — at least 6 locations |
| Blog | ✅ | Content marketing for SEO — motorcycle lifestyle, leather care guides |
| AI Auto-Listing | ⚙️ Enable if budget allows | Catalog-heavy client — auto-generate product descriptions. [NEEDS CONFIRMATION] on Gemini API budget |
| 2D Label/Branding Designer | ❌ | Not relevant — not an OEM/ODM business |
| TechPack Generator | ❌ | Not relevant — B2C not manufacturing |
| Portfolio | ❌ | Not a service agency — product-based business |

## Tech Stack & Deployment (locked)

- **Frontend:** React 19 + Vite + Tailwind CSS + shadcn/ui + Three.js (for 3D configurator)
- **Backend:** Express + tRPC + Drizzle ORM + MySQL
- **Payments:** Stripe
- **Storage:** AWS S3 (product images)
- **AI (optional):** Gemini for auto-listing
- **Package manager:** pnpm
- **Hosting:** Hostinger (Node.js compatible)
- **Domain:** motogripgear.com (already owned, currently pointing to WordPress — will redirect after launch)

## Sub-Agent Dispatch Order

```
01-Intake (Sonnet)     → Extract brand facts, product categories, story from current site
02-Researcher (Sonnet) → Deep competitive analysis, keyword research, geo opportunities
03-Strategist (Opus)   → Website blueprint, sitemap, page specs, memorable difference lock
04-Designer (Opus)     → Brand identity, design system, all image assets (WebP), 3D model specs
05-Copywriter (Opus)   → Premium-luxury voice, all page copy, product descriptions
06-SEO (Sonnet)        → Meta tags, JSON-LD, geo landing page content, keyword mapping
07-Developer (Sonnet)  → SSM template customization, build, integration
08-QA (Sonnet + Opus)  → Functional test + Uniqueness Doctrine 5-test review (Opus)
09-Deployment (Sonnet) → GitHub delivery, Hostinger setup, DNS, go-live
```

### Custom Instructions per Agent

**01-Intake:** Scrape motogripgear.com to extract all product categories, subcategories, pricing tiers, product count, brand story (if any), contact info, social links. Save product catalog structure for migration.

**02-Researcher:** Focus on the "3D configurator gap" — validate that no competitor has one. Research Three.js leather jacket 3D models (GLB format availability). Research UK/US/EU motorcycle gear SEO keywords.

**03-Strategist:** The memorable difference is LOCKED: "The only motorcycle leather store where you can customize your jacket in 3D." Build the entire sitemap and page strategy around this. Every page must funnel toward the configurator. Geo landing pages for: London, Manchester, New York, Los Angeles, Berlin, Amsterdam (minimum 6).

**04-Designer:** Premium-luxury aesthetic. Extract and refine the existing black + red color scheme — potentially shift to black + deep burgundy/oxblood for a more premium feel over the current aggressive red. Generate all hero images, category images, and location images in WebP. Must spec out the 3D jacket model requirements for the configurator (materials, textures, customization points).

**05-Copywriter:** Premium-luxury voice. Not aggressive biker-bro — think luxury leather goods house that happens to make motorcycle gear. Every claim must pass the Specificity Test. Reference actual materials (full-grain cowhide, YKK zippers, etc.), actual markets served, actual product counts.

**06-SEO:** Geo landing pages are critical — target "leather motorcycle jacket [city]" for each location. Schema markup for Product, LocalBusiness, BreadcrumbList. Multi-currency support considerations.

**07-Developer:** Start from SSM template. Enable Shop + Catalog + 3D Configurator + Admin + GeoLanding + Blog. Migrate product category structure. The 3D configurator is the highest-priority interactive feature — must be lazy-loaded, performant on mobile, and stunning on desktop.

**08-QA:** Run full Uniqueness Doctrine (all 5 tests). Performance budget: Lighthouse 90+ on mobile. Test Stripe checkout flow. Test 3D configurator on mobile/desktop. Test all geo landing pages.

**09-Deployment:** Push to GitHub as `ssm-motogripgear`. Deploy to Hostinger. Set up DNS for motogripgear.com. Write handoff documentation for Chand.

## Image Asset Budget

| Category | Count | Notes |
|---|---|---|
| Hero images (home, about, category heros) | 8 | Premium lifestyle motorcycle shots |
| Product category banners | 8 | One per major category (men's jackets, vests, chaps, women's, kids, bags, limited, fashion) |
| Geo landing page heroes | 6 | London, Manchester, NYC, LA, Berlin, Amsterdam — riders in each city context |
| About/story images | 4 | Craftsmanship, leather workshop, detail shots |
| 3D configurator textures | 5+ | Leather colors/textures for the configurator |
| Misc (CTA backgrounds, blog headers) | 4 | |
| **Total estimated** | **~35** | **~35 Kie.ai credits** |

## Risks and Assumptions

1. **3D model availability:** We're assuming a leather jacket GLB model can be sourced or generated. If not, the Designer agent must find a solution (Sketchfab, custom model, or simplified 3D). This is the single biggest technical risk.
2. **Product migration:** Assuming we can extract product data from the WooCommerce site. If the site has 500+ products, bulk migration tooling may be needed.
3. **Multi-currency:** Site prices are currently in GBP. Serving US + EU markets may require currency display logic. [NEEDS CONFIRMATION] whether Stripe handles this or if we need frontend currency switching.
4. **Gemini API costs:** If AI auto-listing is enabled for the full catalog, credit costs could add up. Client should approve.
5. **Hostinger Node.js:** SSM template runs on Node — must confirm Hostinger plan supports Node.js (not shared PHP hosting).
6. **Client responsiveness:** We need Chand to provide: logo files, brand story, any specific product images he wants featured, Stripe account details, domain registrar access.

## Model Overrides

None — following default assignment table from `skills/model-assignments.md`.
