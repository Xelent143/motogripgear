# Clarifications Needed — MotoGrip Gear

**Prepared by:** 01-Intake Agent  
**Date:** 2026-04-10  
**Client:** Chand Rizvi (motogripgear.com)  
**Priority:** Ask before Researcher phase dispatch

---

## CRITICAL (Block Progress)

### 1. 3D Leather Jacket Model Sourcing
**Category:** Technical Asset  
**Question:** Do you have a 3D leather jacket model (GLB/GLTF format) ready for the 3D configurator, or should our Designer source/commission one?  
**Why Critical:** This is the #1 technical risk and the anchor feature differentiating MotoGrip Gear from all competitors. Without a model, the build path changes significantly.  
**Options:**
- You have an existing model → Provide file and any customization notes
- You want Designer to find one → Timeframe? Budget? Preferences? (Sketchfab sourcing vs. custom commission)
- You want to delay → Flag for later and proceed with static product pages first
**Impact:** Affects architecture, timeline, and budget.

### 2. Website Server Issues — About/Contact Pages
**Category:** Information Access  
**Question:** Both /about/ and /contact/ pages on motogripgear.com are returning 500 Server Errors. Are these pages supposed to exist, or are they broken?  
**Why Critical:** Cannot assess contact information, company story, or current messaging.  
**Options:**
- Pages exist but are broken → Fix and re-scan
- Pages don't exist yet → Provide info directly
- Pages should be rebuilt → Confirm for new site
**Impact:** Needed for brand story and contact information.

### 3. Brand Story & Founder Background
**Category:** Content  
**Question:** Tell us about MotoGrip Gear's founding story. When did you start? Any sourcing, manufacturing, or heritage story? What inspired you to start the company?  
**Why Critical:** Directly informs the premium-luxury voice and positioning. Copy, messaging, and design narrative depend on this.  
**Format Requested:** 2–3 sentences minimum; can be expanded by Copywriter later.  
**Impact:** Every page copy and brand narrative depends on this.

---

## HIGH (Unblock Researcher Phase)

### 4. Product Category Inventory — Kids & Bags/Accessories
**Category:** Business Data  
**Question:** Confirm exact product counts for:
- Kids category: How many products?
- Bags category: How many products?
- Accessories category: How many products?  
**Current State:** Men's (200), Women's (97), Limited Edition (60) are confirmed. These three categories are missing.  
**Why Important:** Affects product migration scope, database schema, and competitive messaging (kids is a unique advantage worth highlighting).  
**Impact:** Completeness of product catalog and market differentiation.

### 5. Current Product Images — Format & Quality
**Category:** Technical  
**Question:** Current WooCommerce site stores product images. Can you confirm:
- Approximate resolution/quality of product photos?
- Are images for all 400+ products ready, or are some placeholders?
- Any 360° views or multiple angles per product?
- Any HD/professional photos vs. basic shots?  
**Why Important:** Affects design decisions and whether Designer needs to commission lifestyle/hero shots.  
**Impact:** Visual quality baseline for premium positioning.

### 6. Stripe Integration Status
**Category:** Payments  
**Question:** Do you have a Stripe account set up already, or do we need to help you create one before the build?  
**Current State:** CEO plan assumes Stripe for checkout; no confirmation of existing setup.  
**Details Needed:**
- Stripe account email/ID
- Any existing product IDs or settings we should preserve?
- Preferred payment methods (cards, Apple Pay, Google Pay, Shop Pay)?
**Impact:** Checkout build timeline and pre-launch configuration.

### 7. Email & Newsletter Service
**Category:** Marketing  
**Question:** What email service do you currently use for newsletters (Mailchimp, ConvertKit, Klaviyo, native WP, other)?  
**Current State:** Homepage shows newsletter signup; service unknown.  
**Details Needed:**
- Service name
- API key or integration method
- Current subscriber count (if migrating)
- List preferences/segments  
**Impact:** Newsletter setup in new site and subscriber migration.

### 8. Social Media Presence
**Category:** Marketing  
**Question:** Do you have active social media accounts? Where should links point to?  
**Current State:** No social links found on motogripgear.com homepage or shop pages.  
**Platforms to Confirm:**
- Instagram (motorcycle apparel brands thrive here)
- TikTok (motorcycle content is trending)
- Facebook
- YouTube (product videos, reviews?)
- LinkedIn (B2B opportunities?)
**Impact:** Navigation footer, social integration, content marketing strategy.

---

## MEDIUM (Refine Strategy)

### 9. Geographic Market Priority & Localization
**Category:** Content & Marketing  
**Question:** Of the 6 geo landing pages planned (London, Manchester, New York, Los Angeles, Berlin, Amsterdam), which are most important? Any you'd drop or add?  
**Current State:** CEO plan specifies these 6 as minimum; unknown if Chand agrees or prioritizes differently.  
**Details Needed:**
- Current customer breakdown by geography (% US vs. UK vs. EU)?
- Which city/region drives most revenue?
- Any specific local competitors to beat in each market?
- Language needs beyond English? (e.g., German for Berlin/Amsterdam?)  
**Impact:** Geo landing page content strategy and development scope.

### 10. Kids Category Positioning & Strategy
**Category:** Product Strategy  
**Question:** Kids apparel is mentioned as unique market advantage (competitors don't offer). How do you position this? Any special story or sizing note?  
**Details Needed:**
- Age range (toddler, kids, tweens)?
- How different from adult styles (safety, materials, fit)?
- Estimated % of revenue from kids category?
- Marketing angle ("introducing young riders," family brand, etc.)?  
**Impact:** Product page copy, category messaging, and competitive positioning.

### 11. Product Pricing Strategy — GBP vs. USD vs. EUR
**Category:** Business  
**Question:** Current site shows prices in GBP (£55–£167) and USD ($72–$349). How should the new multi-market site handle pricing?  
**Options:**
- Single primary currency (GBP) with Stripe's auto-conversion?
- Customer-selectable currency dropdown?
- Geo-targeted pricing (show GBP in UK, USD in US, EUR in EU)?
- Different product prices per region?  
**Details Needed:**
- Your preferred approach
- Any tax/VAT handling per region
- Shipping cost handling (affects final price display)  
**Impact:** Frontend currency logic, checkout experience, and regulatory compliance.

### 12. Product SKU & Variant Mapping
**Category:** Technical  
**Question:** Current WooCommerce products have SKUs, sizes (XS–8XL), and colors (Black, Brown, Blue, etc.). How should variants be handled in the new site?  
**Details Needed:**
- Are all size/color combinations in stock, or should we show "out of stock" variants?
- Do variant combinations affect pricing (e.g., premium colors cost more)?
- Any variant images (show product in each color)?  
**Impact:** Variant selection UX and product data schema.

### 13. Blog & Content Strategy
**Category:** Content Marketing  
**Question:** CEO plan enables Blog module. Do you want to:
- Migrate existing WordPress blog posts (if any exist)?
- Start fresh with new motorcycle lifestyle content?
- Focus on SEO keyword topics (leather care, gear reviews, motorcycle safety)?  
**Details Needed:**
- Do you have existing blog content worth migrating?
- Any topics you want covered (leather maintenance, riding gear safety, etc.)?
- How frequently will you publish (weekly, monthly, sporadic)?  
**Impact:** Content migration scope and SEO strategy.

### 14. Admin CMS Self-Management Scope
**Category:** Post-Launch Operations  
**Question:** After launch, you'll self-manage the admin CMS. Confirm what you'll handle vs. what you need support for:
- Adding new products? ✅
- Updating inventory? ✅
- Handling orders & shipping? ✅
- Creating blog posts? ✅ / ❓
- Updating category pages? ✅ / ❓
- Payment reconciliation? ✅ / ❓
- Any other specific workflows?  
**Why Important:** Affects admin panel design and documentation scope.  
**Impact:** Handoff documentation and training needs.

---

## LOW (Nice-to-Have)

### 15. Logo & Brand Asset Files
**Category:** Brand  
**Question:** Can you provide high-resolution versions of:
- Logo (PNG + SVG preferred)
- Logo variants (dark, light, horizontal, square, icon-only)?
- Any brand guidelines or style sheet?
- Approved color codes beyond black and red?  
**Current State:** Logo visible on site (2560×585px placeholder); files must be extracted from WP.  
**Impact:** Brand consistency and Designer efficiency.

### 16. Existing Product Photography — Professional or DIY?
**Category:** Design  
**Question:** Are current product photos professional studio shots, DIY phone photos, or mix? Any plans to re-shoot?  
**Why Helpful:** Informs design system aesthetic and whether lifestyle imagery should match studio quality or lifestyle authenticity.  
**Impact:** Visual consistency and design system baseline.

### 17. Leather Type / Material Story
**Category:** Copywriting  
**Question:** What specific leather grades / materials do you use? Examples:
- Full-grain cowhide (premium)?
- Top-grain?
- Hair-on cow leather (Fashion Series)?
- Suede? Nubuck?
- Lining materials? (Cotton, acetate?)
- Hardware (YKK zippers, etc.)?  
**Why Helpful:** Specificity Test — copy must reference actual materials to sound premium and authentic.  
**Impact:** Product description copy quality and brand credibility.

### 18. Competitor Differentiation Confirmation
**Category:** Strategy  
**Question:** We've identified these as your main competitors: RevZilla, LeatherUp, Goldtop, Daniel Smart, Aero Leather, Lewis Leathers. Do you agree? Any others you're concerned about?  
**Current State:** CEO research completed; confirmation helpful for Researcher phase.  
**Impact:** Competitive positioning and feature prioritization.

### 19. Domain Registrar / Hosting Access
**Category:** Technical  
**Question:** motogripgear.com is currently hosted on WordPress. Can you confirm:
- Domain registrar (GoDaddy, Namecheap, etc.)?
- Current hosting provider?
- Do you have admin access to domain DNS settings?
- Preferred Hostinger plan (Node.js compatible)?  
**Why Helpful:** DNS migration and go-live workflow.  
**Impact:** Deployment and domain switchover timing.

### 20. Budget Confirmation for Paid Services
**Category:** Business  
**Question:** CEO plan flagged budget for:
- Stripe fees (transaction %, ACH costs)
- Hostinger hosting (monthly/annual)
- Image generation credits (for lifestyle photography)
- Gemini API (if auto-listing enabled for catalog)
- Domain transfer (if needed)  
**Current State:** All marked [NEEDS CONFIRMATION]  
**Why Helpful:** Scope and feature decisions.  
**Impact:** Timeline, feature set, and post-launch maintenance costs.

---

## Prioritized Follow-Up Schedule

### Round 1 (ASAP — before Researcher dispatch)
1. 3D jacket model sourcing plan
2. About/Contact page status
3. Brand story & founder background
4. Product counts (Kids, Bags, Accessories)
5. Stripe account status

### Round 2 (Before Designer phase)
6. Geo market priority
7. Kids category positioning
8. Pricing strategy (GBP/USD/EUR)
9. Product photography quality
10. Logo/brand asset files

### Round 3 (Before Copywriter phase)
11. Leather material story
12. Blog content strategy
13. Social media presence
14. SKU/variant handling
15. Competitor confirmation

---

## Response Template for Chand

> **Email Subject:** MotoGrip Gear — Clarifications Needed (Intake Phase)
>
> Hi Chand,
>
> Great to have your site and background materials. Before we move forward with the Researcher phase, I need a few clarifications. Some are critical (block progress), others will help refine strategy.
>
> **CRITICAL (needed ASAP):**
> 1. Do you have a 3D leather jacket model for the configurator, or should Designer source one?
> 2. Your /about/ and /contact/ pages return errors — do these exist or need rebuilding?
> 3. Tell us your founding story. When did you start? Any sourcing/heritage story?
> 4. Exact product counts for Kids, Bags, and Accessories categories?
> 5. Stripe account — already set up, or do we help you create one?
>
> **HIGH (needed before Researcher completes):**
> 6–8. [List HIGH priority items]
>
> [Full list with context]
>
> Please reply with whatever you can answer. We'll follow up with round 2 before Design phase.

---

**Status:** Ready for client follow-up  
**Next Action:** Send clarification request to Chand Rizvi before dispatching Researcher agent
