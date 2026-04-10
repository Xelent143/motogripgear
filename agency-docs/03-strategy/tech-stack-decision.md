# Tech Stack Decision — MotoGrip Gear
**Strategist Agent (Opus 4.6)**  
**Date:** 2026-04-10  
**Status:** LOCKED

---

## Executive Summary

MotoGrip Gear will use the **SSM Template** (React 19 + Vite + Tailwind + Express + MySQL) with custom 3D integration (Three.js). Stack is proven, performant, and supports all required features. No deviations from SSM default unless client skill/budget constraints arise.

---

## Technology Stack (Locked)

### **Frontend**
| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | React 19 | Modern, component-based, excellent performance (Concurrent Rendering for 3D) |
| **Build Tool** | Vite | Fast dev environment, instant HMR, optimized production builds |
| **Styling** | Tailwind CSS | Utility-first; rapid prototyping; excellent mobile-first support |
| **UI Components** | shadcn/ui | Unstyled, accessible components; integrates with Tailwind; zero lock-in |
| **3D Rendering** | Three.js | Industry-standard for WebGL; proven in e-commerce (Vividly, Threekit use it) |
| **3D in React** | React Three Fiber | Declarative 3D; simplifies Three.js integration; excellent DX |
| **State Management** | React Context or Zustand | Simple; sufficient for this project (configurator state, cart state) |
| **Form Handling** | React Hook Form | Lightweight, performant form validation |
| **HTTP Client** | tRPC (backend) / Fetch (frontend) | Type-safe API; no code generation |
| **Animation** | Framer Motion (optional) | Smooth page transitions, hover effects; minimal bundle impact |
| **Testing** | Vitest + React Testing Library | Fast unit/component testing; aligned with Vite |
| **Deployment** | Vercel or Hostinger (Node.js) | SSM supports both; client chose Hostinger |

### **Backend**
| Layer | Technology | Rationale |
|---|---|---|
| **Runtime** | Node.js 20+ | Hostinger supports Node.js; standard for SSM |
| **Framework** | Express | Lightweight, battle-tested; sufficient for API layer |
| **API Layer** | tRPC | End-to-end type safety (TypeScript); eliminates REST boilerplate |
| **Database** | MySQL | SSM default; mature, stable, widely supported; Hostinger provides MySQL hosting |
| **ORM** | Drizzle ORM | Modern, lightweight; TypeScript-first; better DX than Sequelize |
| **Authentication** | JWT (via tRPC middleware) | Stateless; suitable for this project |
| **Email** | Nodemailer (SMTP) or SendGrid | Transactional emails (contact form, order confirmation, newsletter) |
| **File Storage** | AWS S3 or Cloudinary | Product images, hero images, blog content; CDN-backed for fast delivery |
| **Image Processing** | Sharp (server-side) | Optimize images (WebP, JPG) on upload; reduce payload |
| **Validation** | Zod | Runtime schema validation; integrates with tRPC |

### **3D Customizer (Custom Module)**
| Component | Technology | Rationale |
|---|---|---|
| **3D Model Format** | GLB (GLTF 2.0 with Draco) | Web-optimized; compressed (80%+ size reduction); client providing model |
| **Model Loading** | THREE.GLTFLoader | Async loading; handles animations, textures |
| **Material System** | Three.js MeshStandardMaterial | PBR (physically-based rendering); realistic lighting |
| **Customization** | Shader-based color shifts + texture swaps | Efficient; supports infinite color variations |
| **Interaction** | OrbitControls (drei) | Rotate, zoom, pan; touch-friendly |
| **Performance** | Draco compression + LOD | Target: <3s load, 60 FPS desktop, 30+ FPS mobile |
| **Fallback** | 2D image gallery + color picker | If WebGL unavailable, still functional |

### **Payments**
| Service | Technology | Rationale |
|---|---|---|
| **Payment Processor** | Stripe | Multi-currency (GBP, USD, EUR); handles conversion; mature API; preferred by premium brands |
| **Webhook Handler** | Stripe webhooks → tRPC | Order fulfillment (send confirmation, update inventory) |
| **PCI Compliance** | Stripe Elements (hosted) | Never touch card data; PCI DSS 3 compliant |
| **Multi-Currency** | Stripe native | Accept GBP, USD, EUR; customer pays in local currency; MotoGrip receives in chosen currency |

### **Deployment & Hosting**
| Service | Technology | Rationale |
|---|---|---|
| **Hosting** | Hostinger (VPS with Node.js support) | Client preference; supports SSM template; affordable, reliable |
| **Database Hosting** | Hostinger MySQL | Included with VPS; no separate DB host needed |
| **CDN** | Cloudflare (free tier) or AWS CloudFront | Cache static assets, product images, etc. Improve TTFB globally |
| **Domain** | motogripgear.com (already owned) | Existing domain; DNS redirect from WordPress to Node.js app at launch |
| **SSL/TLS** | Let's Encrypt (auto via Hostinger) | Free HTTPS; auto-renews; required for Stripe |
| **Environment Variables** | .env (local dev) + Hostinger dashboard (production) | Secure storage of API keys, DB credentials, etc. |

### **Analytics & Monitoring**
| Service | Technology | Rationale |
|---|---|---|
| **Web Analytics** | Google Analytics 4 (GA4) | Track user behavior, conversion funnel, 3D configurator engagement |
| **Conversion Tracking** | GA4 Events | Custom events for configurator interaction, product view, purchase |
| **Error Tracking** | Sentry (optional) | Monitor runtime errors; alert on failures |
| **Performance Monitoring** | Lighthouse CI (via GitHub) | Track Lighthouse scores across deployments |
| **Server Logs** | Hostinger logs / Winston (optional) | Debug production issues |

### **Search & SEO**
| Service | Technology | Rationale |
|---|---|---|
| **Search Engine Indexing** | Google Search Console | Monitor crawling, index status, query impressions |
| **Schema Markup** | JSON-LD (generated server-side) | Product, LocalBusiness, BreadcrumbList, FAQ schemas |
| **Sitemap** | XML sitemap (auto-generated) | Help Google crawl all pages; updated on product/blog changes |
| **hreflang** | Meta tags (server-side) | Signal multi-geo targeting to Google |

### **Email & Marketing**
| Service | Technology | Rationale |
|---|---|---|
| **Email Service** | Mailchimp or SendGrid | Newsletter list, transactional emails, automation (future) |
| **Email Templates** | handlebars or mjml | Pre-built email templates (order confirmation, password reset, newsletter) |
| **Newsletter Signup** | Mailchimp API integration | Sync subscribers from site to Mailchimp |

### **Development Tooling**
| Tool | Purpose | Rationale |
|---|---|---|
| **Version Control** | Git + GitHub | SSM-motogripgear repo; team collaboration |
| **Package Manager** | npm (or pnpm) | Node.js standard; SSM uses pnpm for monorepo support |
| **Type Checking** | TypeScript | Catch errors at compile-time; excellent DX |
| **Linting** | ESLint + Prettier | Code quality, formatting consistency |
| **Testing** | Vitest + React Testing Library | Unit + component tests; E2E with Playwright (optional) |
| **CI/CD** | GitHub Actions (free tier) | Auto-test, auto-deploy on push to main |
| **Documentation** | Markdown + MDX (optional) | API docs, setup guide, deployment runbook |

---

## SSM Module Breakdown (Enabled vs Disabled)

### **Core Marketing Module** ✅
- **Status:** ENABLED
- **Components:** Home, About, Services, Contact, RFQ forms
- **Customization:** About page is critical for Sialkot heritage story. Hero images + brand narrative are custom.
- **Deployment:** All pages static-generated (fast, SEO-friendly)

### **Legal Module** ✅
- **Status:** ENABLED
- **Components:** Privacy Policy, Terms of Service, Shipping & Returns, Cookie Policy
- **Customization:** Shipping policy must specify multi-market timelines (US, UK, EU). Warranty info included.
- **Deployment:** Static pages

### **Product Catalog Module** ✅
- **Status:** ENABLED
- **Components:** Product listing, product detail, category pages, filters, search
- **Customization:** Custom filtering (color, material, size, status). Integration with 3D configurator (every product has "Customize" CTA).
- **Deployment:** Server-side rendering (SSR) for SEO; pagination for 400+ products

### **Shop + Stripe Checkout** ✅
- **Status:** ENABLED
- **Components:** Shopping cart, checkout flow, order confirmation, order history (logged in)
- **Customization:** Stripe multi-currency (GBP, USD, EUR). Payment webhook for order fulfillment.
- **Deployment:** Secure payment flow; PCI compliance via Stripe Elements

### **3D Configurator (Custom)** ✅
- **Status:** ENABLED
- **Components:** Three.js canvas, material system, color picker, patch customizer, price calculator, add-to-cart
- **Customization:** Entirely custom module built in React Three Fiber. Client provides GLB model; Developer optimizes and integrates.
- **Deployment:** Code-split (lazy-loaded to avoid blocking main bundle); async model loading

### **Admin / CMS** ✅
- **Status:** ENABLED
- **Components:** Product management (CRUD), blog post creation, contact inquiry management, basic analytics, inventory tracking
- **Customization:** Simplified interface for non-technical client (Chand). WYSIWYG editor for blog. Stripe data displayed on dashboard.
- **Deployment:** Authenticated admin routes; role-based access (admin-only)

### **Geo Landing Pages** ✅
- **Status:** ENABLED
- **Components:** 6 programmatic pages (London, Manchester, NYC, LA, Berlin, Amsterdam)
- **Customization:** Template-based; city-specific content (hero image, testimonials, shipping info, store location) swapped per page
- **Deployment:** SSR for SEO; hreflang tags signal geo-targeting

### **Blog** ✅
- **Status:** ENABLED
- **Components:** Blog listing, individual posts, categories, search, comments (optional)
- **Customization:** WYSIWYG editor in admin; Markdown support. Image upload to S3. Comment moderation.
- **Deployment:** SSR for SEO; fast pagination; responsive images (WebP + JPG)

### **AI Auto-Listing (Gemini API)** ⚙️
- **Status:** OPTIONAL
- **Components:** Auto-generate product descriptions using Gemini
- **Condition:** Client budget approval required. Estimated cost: $100–$200 for bulk generation
- **Usage:** Not critical for MVP; can be added post-launch if needed to speed up product description writing
- **Deployment:** Optional API call on product creation; falls back to manual description if not used

### **Label / Branding Designer** ❌
- **Status:** DISABLED
- **Reason:** Not applicable. MotoGrip is B2C e-commerce, not OEM/ODM. No need for label design tools.

### **TechPack Generator** ❌
- **Status:** DISABLED
- **Reason:** Not applicable. Not a manufacturing/wholesale business. No tech pack needed.

### **Portfolio Module** ❌
- **Status:** DISABLED
- **Reason:** Not applicable. Product-based business, not service agency. No portfolio needed.

---

## Performance Targets

| Metric | Target | How We'll Achieve It |
|---|---|---|
| **Lighthouse Score (Mobile)** | 85+ | Image optimization (WebP), lazy loading, code splitting, CSS-in-JS tree-shaking |
| **Lighthouse Score (Desktop)** | 90+ | Same + larger viewport allows more optimization |
| **3D Configurator Load Time** | <3 seconds | Draco compression, async model loading, skeleton loader |
| **Homepage Load Time** | <2 seconds | Image optimization, font subsetting, no render-blocking resources |
| **Database Query Time** | <100ms | Proper indexing, query optimization, caching (Redis optional) |
| **API Response Time** | <200ms | Efficient tRPC resolvers, database indexing, CDN for static assets |
| **Time to First Byte (TTFB)** | <300ms | Server-side rendering optimization, Cloudflare CDN |
| **FCP (First Contentful Paint)** | <1.5s | CSS optimization, critical CSS inlining, defer non-critical JS |
| **LCP (Largest Contentful Paint)** | <2.5s | Optimize hero images, preload critical fonts, lazy-load below-fold images |

---

## Hosting & Deployment Details

### **Hostinger VPS Setup**
- **Plan:** Node.js-compatible VPS (e.g., Hostinger Business plan)
- **OS:** Linux (Ubuntu 20.04 or later)
- **Node Version:** 20.x or 22.x LTS
- **PM2 or Forever:** Keep app running (auto-restart on crash)
- **MySQL:** Included with VPS; database size limit (TBD)
- **cPanel Access:** For DNS, SSL, file management
- **SSH Access:** For deployment via GitHub Actions

### **Deployment Workflow**
1. Push code to GitHub (motogripgear repo)
2. GitHub Actions runs tests, builds Docker image
3. SSH into Hostinger VPS, pull latest code
4. Restart PM2 process (zero downtime via clustering)
5. Verify deployment (smoke tests, health checks)

### **Database Backup**
- Daily automated backups (Hostinger managed)
- Client responsible for long-term retention (if needed)
- Manual backups before major releases

### **Domain & DNS**
- Domain: motogripgear.com (existing)
- DNS records point to Hostinger VPS
- SSL certificate: Let's Encrypt (auto-renew via Hostinger)
- Current WordPress site: Redirect to new Node.js app at launch

---

## Alternative Stacks Considered (Rejected)

| Stack | Why Not |
|---|---|
| **Next.js + Shopify** | Shopify doesn't support custom 3D configurator; client wants self-managed CMS (not Shopify admin). More expensive ($29/mo+ vs SSM). |
| **Shopify + Custom App** | Same issues. Custom app overhead; Shopify limits API rate. Client prefers full ownership (SSM better). |
| **WordPress + WooCommerce (Rebuild)** | Current platform; slow, bloated. 3D configurator plugins are limited/expensive. PHP not ideal for Node.js 3D stack. |
| **Flutter/React Native (Mobile App)** | Not required for MVP. Web-first; can add mobile app later (2027+). |
| **Headless CMS (Contentful, Strapi)** | Overkill for this project. Built-in admin CMS (Express + React) is simpler and cheaper. |
| **Serverless (AWS Lambda + DynamoDB)** | 3D model loading + Stripe webhooks work better on persistent servers. Hostinger VPS is cheaper + simpler. |
| **JAMstack (Static + API)** | Product catalog changes frequently (inventory, blog posts). Static generation would require rebuilds too often. SSR is better. |

---

## Tech Debt & Future Upgrades

| Item | Timeline | Reason |
|---|---|---|
| **Redis Caching** | Q2 2026 | If database queries slow down (product list, frequently-viewed items) |
| **Multi-Language Support (i18n)** | Q2–Q3 2026 | German for Berlin, Dutch for Amsterdam (not MVP) |
| **Image CDN (Cloudinary upgrade)** | Q2 2026 | Optimize image delivery globally; reduce S3 bandwidth costs |
| **Advanced Analytics (Mixpanel)** | Q2 2026 | Deeper insights on user behavior, configurator engagement |
| **AI Recommendations** | Q2+ 2026 | "Based on your style, we recommend..." (requires ML training data) |
| **GraphQL API** | 2027+ | If third-party integrations need more flexibility than tRPC |
| **Mobile App (React Native)** | 2027+ | Long-term; web is primary for now |

---

## Client Technical Responsibilities

**What Chand (Client) Must Provide:**
1. **3D Leather Jacket Model (GLB format)** — Will provide during build phase
2. **Product Data (CSV)** — Export from WooCommerce; Developer imports
3. **Product Images (WebP-ready)** — Designer will optimize; Client provides source files
4. **Stripe Account** — Client must set up Stripe and provide API keys before launch
5. **Mailchimp Account (Optional)** — For newsletter management
6. **Google Analytics Account** — For tracking (Developer implements GA4 code)
7. **Contact Details (Email, Phone, Address)** — For contact form + store locator [PLACEHOLDER]
8. **Blog Content (Initial)** — Copywriter provides templates; Client publishes using admin CMS
9. **Domain Registrar Access** — For DNS changes (domain already owned)

**What Chand CAN'T Do (Not Required):**
- No coding required
- No server maintenance (Hostinger handles OS updates)
- No database optimization (Developer handles)
- No deployment (GitHub Actions automated)

---

## Risk Mitigation

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| **Hostinger Node.js stability** | Low | High | Contact Hostinger support pre-launch. Have rollback plan (restore from backup). |
| **3D model file size too large** | Low | Medium | Draco compression + optimization. Test before launch. Fallback 2D mode ready. |
| **3D performance on mobile** | Medium | High | Aggressive optimization: lower poly count, lighter textures. Test on real devices. Fallback 2D. |
| **Stripe multi-currency issues** | Low | High | Test multi-currency transactions with real Stripe account. Validate conversion rates. |
| **Database scaling issues** | Low (400–500 products small) | Medium | MySQL indexes optimized. Monitor query times. Redis cache if needed (Q2 2026). |
| **Client struggles with admin CMS** | Medium | Low | Provide training video + runbook. Support calls first month. |
| **Content migration from WooCommerce** | Low | Medium | CSV bulk import tested. Fallback manual import if needed. |

---

## Deployment Checklist (Pre-Launch)

- [ ] All 27 pages built and tested
- [ ] 3D configurator functional on desktop + mobile
- [ ] 400–500 products imported and categorized
- [ ] Stripe payment flow tested with real card (test mode first)
- [ ] Multi-currency conversion verified (GBP/USD/EUR)
- [ ] Email notifications working (contact form, order confirmation)
- [ ] Blog admin CMS tested; Chand can publish posts
- [ ] Google Analytics 4 tracking active
- [ ] Meta Pixel installed (if Facebook ads planned)
- [ ] SSL certificate active (HTTPS working)
- [ ] DNS pointed to Hostinger VPS
- [ ] Domain redirect from WordPress site
- [ ] Lighthouse score 85+ (mobile), 90+ (desktop)
- [ ] 3D configurator loads in <3 seconds
- [ ] All links tested (no 404s)
- [ ] Forms tested (contact, newsletter, support)
- [ ] Mobile responsiveness verified
- [ ] Browser compatibility tested (Chrome, Firefox, Safari, Edge)
- [ ] Backup strategy confirmed
- [ ] Client training completed

---

## Conclusion

**Stack is LOCKED and final.** No major changes post-decision. Minor tweaks (libraries, versions) are normal but don't constitute a stack change. This stack will deliver all features, achieve performance targets, and scale to 1000+ monthly visitors without issue.

