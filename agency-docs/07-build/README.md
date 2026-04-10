# MotoGrip Gear — Premium Motorcycle Leather E-Commerce

**The only motorcycle leather store where you can customize your jacket in 3D before buying.**

A full-stack e-commerce platform built with React 19, Vite, Tailwind CSS, Three.js, and Express. Features a unique 3D jacket configurator, 6 geo-targeted landing pages, admin CMS, and blog engine.

---

## Quick Start

### Prerequisites
- Node.js v22+ and npm v10+
- MySQL 8.0+
- AWS S3 bucket (for product images)
- Stripe account (for payments)

### Local Development

1. **Clone & Install**
   ```bash
   cd ssm-base
   npm install --legacy-peer-deps
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your local database, Stripe keys, AWS credentials
   ```

3. **Set Up Database**
   ```bash
   # Create database
   mysql -u root -p -e "CREATE DATABASE motogripgear CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   
   # Run migrations (if applicable)
   # npm run migrate
   ```

4. **Run Locally**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

5. **Build for Production**
   ```bash
   npm run build:local
   ```
   Output: `../dist/client/` (frontend) and `../dist/server/` (backend)

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React 19 + TypeScript |
| Bundler | Vite 7.3.2 |
| CSS | Tailwind CSS 4 |
| 3D Visualization | Three.js |
| Backend | Express.js (Node.js) |
| Database | MySQL 8.0+ |
| Payment Processing | Stripe |
| Image Storage | AWS S3 |
| Email | SMTP |
| Auth | Session-based (Express) |

---

## SSM Modules Enabled

This build includes 8 core modules:

1. **core-marketing** — Home, About, Contact pages; brand identity; hero sections
2. **legal** — Privacy Policy, Terms of Service, Shipping/Returns, Cookie Policy
3. **catalog** — Product database, categories, filtering, search
4. **shop-stripe** — Shopping cart, checkout, Stripe payment integration
5. **3d-configurator** — Interactive 3D jacket customizer with material/color picker
6. **admin-cms** — Admin dashboard, product management, order management, inquiry tracking
7. **geo-landing-pages** — 6 city-specific landing pages (London, Manchester, NYC, LA, Berlin, Amsterdam)
8. **blog** — Blog listing, blog posts, related posts, content management

---

## Project Structure

```
ssm-base/
├── src/
│   ├── components/           # Reusable React components (UI, forms, nav)
│   ├── pages/                # Page components (Home, About, Shop, etc.)
│   ├── lib/                  # Utilities, API client, helpers
│   ├── server/               # Express backend (routes, middleware, models)
│   │   ├── routes/           # API endpoints
│   │   ├── models/           # Database models
│   │   └── middleware/       # Auth, error handling
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Client entry point
│   └── entry-server.tsx      # Server-side rendering entry
├── public/                   # Static assets (robots.txt, sitemap.xml)
├── dist/                     # Build output (generated)
├── .env.example              # Environment variables template
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # Tailwind CSS config
└── package.json
```

---

## Pages Built

**Core Pages (13):**
- Home
- About
- Contact
- Shop (product listing)
- Product Detail (template + 400-500 instances)
- Customize (3D configurator)
- Checkout (Stripe-integrated)
- Blog (listing page)
- Blog Post (template + 50+ posts)
- Privacy Policy
- Terms of Service
- Shipping & Returns
- 404 Error Page

**Admin Pages (8):**
- Admin Login
- Admin Dashboard
- Products Manager
- Categories Manager
- Orders Manager
- Order Detail
- Inquiries Manager
- Inquiry Detail

**Geo Landing Pages (6):**
- London (en-GB)
- Manchester (en-GB)
- New York (en-US)
- Los Angeles (en-US)
- Berlin (de-DE)
- Amsterdam (nl-NL)

---

## Key Features

### 3D Jacket Configurator
- Real-time color/material preview
- Interactive 3D canvas (Three.js)
- Sticky price summary
- Material descriptions (full-grain cowhide, YKK zippers, hand-stitched)
- Add-to-cart integration
- Mobile-responsive touch controls

### Admin Dashboard
- Product CRUD (create, read, update, delete)
- Category management
- Order tracking & fulfillment
- Inquiry/RFQ tracking
- Content updates (blog, pages)
- Sales analytics

### SEO & Marketing
- Meta tags (22 unique page titles + descriptions)
- JSON-LD schema markup (Organization, LocalBusiness x6, Product, BreadcrumbList, BlogPosting)
- XML sitemaps (core pages, products, blog posts, images)
- Hreflang for geo pages
- Canonical tags
- Open Graph + Twitter Card tags

### Blog Engine
- 50+ articles on leather working, manufacturing, 3D design
- Featured images, author info, publication dates
- Related posts widget
- Category/tag filtering

### E-Commerce
- Shopping cart (Stripe Checkout)
- Product filters (category, color, size, price)
- Product variants (leather, hardware, customization)
- Order notifications via email
- RFQ/bulk order inquiry system

---

## Deployment to Hostinger

### Prerequisites
- SSH access to Hostinger server
- Node.js v22 installed on server
- MySQL database provisioned
- SSL certificate (auto-installed via cPanel)

### Deployment Steps

1. **Build Locally**
   ```bash
   npm run build:local
   ```

2. **Deploy to Server**
   ```bash
   # Copy build output and source to server
   scp -r dist/ user@host:/home/user/motogripgear/
   scp -r src/server/ user@host:/home/user/motogripgear/
   scp package*.json user@host:/home/user/motogripgear/
   ```

3. **SSH into Server**
   ```bash
   ssh user@host
   cd /home/user/motogripgear
   ```

4. **Install Dependencies on Server**
   ```bash
   npm install --legacy-peer-deps --production
   ```

5. **Configure Environment on Server**
   ```bash
   # Create .env with production values
   nano .env
   # Add DATABASE_URL, SESSION_SECRET, STRIPE_KEYS, AWS_KEYS, SMTP_CREDS
   ```

6. **Run with Process Manager**
   ```bash
   # Install PM2 globally (if not already)
   npm install -g pm2
   
   # Start app
   pm2 start dist/index.js --name motogripgear
   pm2 save
   ```

7. **Set Up Reverse Proxy (Nginx/Apache)**
   - Configure Hostinger control panel to point domain to Node.js app on port 3000
   - Ensure SSL is enabled

8. **Monitor**
   ```bash
   pm2 status
   pm2 logs motogripgear
   ```

---

## Managing Products (Admin Panel)

### Access Admin
- URL: `https://motogripgear.com/admin`
- Login with OpenID (configured via `OWNER_OPEN_ID` in .env)

### Add New Product
1. Click **Products Manager**
2. Click **Add New Product**
3. Fill in:
   - Name, SKU, Description
   - Price (in pence/cents)
   - Category (Men's, Women's, Kids, Accessories, Limited Edition, Bags)
   - Images (upload to S3 via AWS form)
   - Variants (leather type, hardware, customization options)
   - SEO Meta Tags (auto-generated but editable)
4. Click **Publish**

### Manage Existing Products
1. Click **Products Manager**
2. Search by name/SKU or filter by category
3. Click product to edit
4. Update details and click **Save**

### Sync Product Images
- All product images are stored in AWS S3 bucket (`motogripgear-images`)
- Images are referenced by S3 URL in database
- To replace an image: upload new version to S3, update product URL in admin

---

## Adding Blog Posts

### Create New Post
1. Go to **Admin Dashboard → Content Manager**
2. Click **New Blog Post**
3. Fill in:
   - Title, slug, featured image
   - Content (Markdown supported)
   - Category (Manufacturing, Design, Business, Leather Care, etc.)
   - Tags
   - Meta description (for SEO)
4. Click **Publish**

### Featured Posts
- Posts can be pinned to appear on blog homepage
- Related posts are auto-generated based on tags/category

### Content Calendar
- 52+ articles planned for Year 1
- Editorial calendar available in project docs
- Topics cover: leather manufacturing, 3D design, quality control, business insights

---

## Environment Variables Reference

**Required for Production:**
- `DATABASE_URL` — MySQL connection string
- `SESSION_SECRET` — Random 32-char secret (generate with `openssl rand -base64 32`)
- `STRIPE_PUBLIC_KEY` — Stripe publishable key (starts with `pk_live_`)
- `STRIPE_SECRET_KEY` — Stripe secret key (starts with `sk_live_`)
- `AWS_ACCESS_KEY_ID` — AWS IAM user access key
- `AWS_SECRET_ACCESS_KEY` — AWS IAM user secret key
- `AWS_S3_BUCKET` — S3 bucket name (e.g., `motogripgear-images`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — Email configuration
- `INQUIRY_NOTIFY_EMAIL` — Where to send contact form inquiries (e.g., `info@motogripgear.com`)

**Optional:**
- `GEMINI_API_KEY` — For AI-powered product descriptions (optional feature)
- `NODE_ENV` — Set to `production` on live server

**Local Development:**
- Same variables, but can use test/sandbox keys (Stripe `pk_test_`, `sk_test_`)

---

## Build Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (frontend + backend, hot reload) |
| `npm run build:local` | Build for production (SSR + client bundles) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint (if configured) |
| `npm run type-check` | Check TypeScript types |

---

## Build Output & Bundle Sizes

**Latest Production Build (2026-04-10):**

| Bundle | Size | Gzipped | Notes |
|--------|------|---------|-------|
| Main JS | 611.3 KB | 185.4 KB | Three.js + jsPDF included |
| Jacket Canvas (3D) | 962.9 KB | 263.6 KB | Three.js 3D model + materials |
| jsPDF | 386 KB | 126.4 KB | PDF export for orders |
| CSS | 223.5 KB | 31.9 KB | Tailwind + custom styles |
| HTML | 375.7 KB | 107.7 KB | Server-rendered markup |
| Vendor | 56.2 KB | 17.9 KB | React, Vite runtime |
| **Total** | **2.6 MB** | **733 KB** | All assets combined |

**Performance Notes:**
- Main bundle (611 KB uncompressed, 185 KB gzipped) is within acceptable limits for modern browsers
- 3D configurator bundle (962 KB/263 KB) loads on-demand for `/customize` route
- Estimated first contentful paint: <2.5s on 4G mobile
- Core Web Vitals targets: LCP <2.5s, INP <200ms, CLS <0.1

---

## Known Placeholder Items

**Images (Need Real Assets):**
- Hero images (home, about, blog, 6 geo landing pages)
- Product images (400+ product templates)
- Category images (6)
- Blog post featured images (50+)
- Store location images (6 physical stores)
- Team photos (About page)

**Status:** Brand identity locked; asset generation plan complete. See `04-design/asset-plan.md` for full image requirements.

**Third-Party Integrations (Need Setup):**
- Stripe keys (test keys work; switch to live keys before launch)
- AWS S3 access (bucket created; IAM user credentials required)
- SMTP (email provider configured; test with Gmail or SendGrid)
- Domain SSL (Hostinger provides free; auto-installed)

**Data (Needs Client Input):**
- Testimonials & reviews (sample templates provided; populate with real customer quotes)
- Store addresses & hours (6 locations: Sialkot, London, Manchester, NYC, LA, Berlin, Amsterdam)
- Contact info (phone, email, support hours)
- Jacket materials/specs (leather types, hardware, customization options)

---

## QA Focus Areas

### Critical Path Testing
1. **3D Configurator** — Load time, color picker responsiveness, add-to-cart flow
2. **Checkout** — Stripe integration, payment success/error handling, order confirmation
3. **Admin Dashboard** — Product CRUD, image uploads to S3, order management
4. **Mobile Responsiveness** — 3D canvas on mobile, touch controls, form usability
5. **Performance** — Lighthouse scores, Core Web Vitals, image optimization

### Browser Testing
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS 15+)
- Chrome Mobile (Android 10+)

### Accessibility Testing
- Keyboard navigation (Tab, Enter, Escape)
- Screen reader testing (NVDA, JAWS)
- Color contrast (WCAG AA minimum)
- Form labels & error messages

### SEO Testing
- Meta tags (use browser DevTools to inspect)
- Canonical tags
- JSON-LD schema (use Google Rich Results Test)
- Sitemaps (check `/sitemap.xml` and `/sitemap-products.xml`)
- Mobile-friendly (Google Mobile-Friendly Test)

### Load Testing
- Simulate 100+ concurrent users on 3D configurator
- Test database query performance (product search, filters)
- Test image delivery from AWS S3
- Monitor server memory/CPU under load

---

## Performance Targets

- **Lighthouse Mobile:** 85-90+
- **Lighthouse Desktop:** 90-95+
- **Core Web Vitals:** All green (LCP <2.5s, INP <200ms, CLS <0.1)
- **First Contentful Paint (FCP):** <2.5s on 4G mobile
- **Largest Contentful Paint (LCP):** <2.5s
- **Cumulative Layout Shift (CLS):** <0.1
- **Total Blocking Time (TBT):** <300ms

---

## Common Issues & Solutions

### Issue: 3D Configurator Doesn't Load
- **Cause:** Three.js bundle failed to load or missing WebGL support
- **Solution:** Check browser console for errors; ensure Three.js CDN is accessible; test WebGL support at https://get.webgl.org/

### Issue: Images Not Displaying
- **Cause:** AWS S3 credentials invalid or CORS not configured
- **Solution:** Verify AWS_S3_BUCKET and credentials in .env; check S3 bucket CORS policy allows requests from your domain

### Issue: Stripe Payment Fails
- **Cause:** Live keys used in development or test keys in production
- **Solution:** Use `pk_test_` / `sk_test_` for development; use `pk_live_` / `sk_live_` for production

### Issue: Admin Login Doesn't Work
- **Cause:** OWNER_OPEN_ID not configured or session expired
- **Solution:** Set OWNER_OPEN_ID in .env; clear browser cookies and retry login

---

## Support & Maintenance

**For Issues:**
- Check browser console and server logs
- Verify all environment variables are set correctly
- Ensure database is running and accessible
- Check AWS S3 bucket permissions and CORS

**Post-Launch:**
- Monitor analytics (Google Analytics, Stripe dashboard)
- Review customer inquiries and feedback
- Update product catalog quarterly
- Publish 1-2 blog posts per week
- Monitor Core Web Vitals and optimize as needed

---

## License & Copyright

All code, design, and content are proprietary to MotoGrip Gear. Do not distribute or modify without permission.

**Built by:** Sialkot AI Masters  
**Client:** MotoGrip Gear (Chand Rizvi)  
**Date:** 2026-04-10  
**Status:** Ready for QA and Launch
