# Deployment Guide — MotoGrip Gear
**Date:** 2026-04-10  
**Client:** Chand Rizvi — MotoGrip Gear  
**Domain:** motogripgear.com  
**Host:** Hostinger (Node.js VPS)  
**Status:** Ready for Deployment

---

## Pre-Deployment Checklist

Before deploying to production, verify all items below are complete:

- [ ] **GitHub Repository Pushed**
  - Code pushed to `ssm-motogripgear` (private repo)
  - No secrets in `.git/config` (token stripped after push)
  - `.env.example` included with all required variables
  - README.md present with deployment instructions

- [ ] **QA Verification — PASS**
  - [ ] Build tested locally: `npm run build:local` succeeds with zero errors/warnings
  - [ ] 3D Configurator loads and renders jacket model in real-time
  - [ ] Stripe test checkout flow completes successfully (test card: 4242 4242 4242 4242)
  - [ ] Admin panel login works with configured auth
  - [ ] Database connection test passes
  - [ ] S3 connectivity verified (image upload test)
  - [ ] Mobile responsiveness tested (iPhone + Android)
  - [ ] Core Web Vitals targets met (Lighthouse 85+ mobile, 90+ desktop)

- [ ] **Third-Party Integrations Ready**
  - [ ] **Stripe**: Live account created; live keys obtained (`pk_live_*`, `sk_live_*`)
  - [ ] **AWS S3**: Bucket created (`motogripgear-images`); IAM user credentials obtained
  - [ ] **SMTP**: Email provider configured (Gmail, SendGrid, or equivalent); credentials ready
  - [ ] **Google Analytics**: Property ID ready (or create new in GA4)
  - [ ] **Domain Registrar**: Access credentials ready (for DNS changes)

- [ ] **Hostinger Account & Credentials**
  - [ ] Hostinger account created
  - [ ] Node.js hosting plan provisioned (minimum 2 CPU, 2GB RAM)
  - [ ] SSH access verified (can connect via terminal)
  - [ ] MySQL database created and accessible
  - [ ] Domain added to Hostinger control panel

- [ ] **Data & Content**
  - [ ] Store locations (addresses, hours) confirmed for all 6 cities
  - [ ] Contact email & support phone number confirmed
  - [ ] Product data migration plan (400+ products): CSV ready or manual entry plan
  - [ ] Testimonials collected (minimum 5-10 customer quotes)
  - [ ] Product images sourced/generated (or placeholder plan documented)
  - [ ] Blog content calendar locked (first 5-10 posts ready)

- [ ] **Security Checklist**
  - [ ] All environment variables documented in .env.example (no real secrets)
  - [ ] Production database password generated (16+ characters, mixed case/numbers/symbols)
  - [ ] Session secret generated: `openssl rand -base64 32`
  - [ ] Firewall rules reviewed (SSH whitelist if needed)
  - [ ] SSL certificate ready (Hostinger auto-provisioned; cPanel configured)

- [ ] **DNS & Domain Configuration**
  - [ ] Domain registrar DNS records updated to point to Hostinger nameservers
  - [ ] A record for motogripgear.com → Hostinger IP (confirmed in Hostinger panel)
  - [ ] www subdomain configured (www.motogripgear.com)
  - [ ] MX records configured if using Hostinger email (optional)
  - [ ] DNS propagation verified (48-hour window expected)

---

## Hostinger Setup — Step-by-Step

### Step 1: Create Node.js Hosting Plan

1. Log into Hostinger Dashboard
2. Navigate to **Hosting → Create a New Hosting Plan**
3. Select **Node.js Hosting** (not PHP)
4. Choose plan tier:
   - **Minimum:** 2 CPU cores, 2GB RAM, 10GB SSD
   - **Recommended:** 4 CPU, 4GB RAM, 20GB SSD (for high traffic)
5. Select billing period (monthly or annual)
6. Confirm domain: `motogripgear.com`
7. Click **Create Hosting Plan**
8. Receive confirmation email with SSH credentials

### Step 2: SSH Access & Initial Setup

1. Open terminal (Mac/Linux) or PuTTY (Windows)
2. SSH into server:
   ```bash
   ssh -i /path/to/private/key user@motogripgear.hostinger.com
   # Or use password from Hostinger email:
   ssh user@motogripgear.hostinger.com
   ```
3. Verify Node.js version:
   ```bash
   node --version  # Should be v22.x or higher
   npm --version   # Should be v10.x or higher
   ```
4. Verify MySQL access:
   ```bash
   mysql -h localhost -u root -p
   # Enter password from Hostinger panel
   > EXIT;
   ```

### Step 3: Clone Repository & Deploy Code

1. Generate SSH key on Hostinger server (if not already done):
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/motogripgear_github
   # Leave passphrase blank
   ```

2. Add public key to GitHub:
   - Copy: `cat ~/.ssh/motogripgear_github.pub`
   - Go to GitHub → Settings → SSH and GPG Keys → New SSH Key
   - Paste the key

3. Clone the repository:
   ```bash
   cd /home/user/
   git clone git@github.com:<owner>/ssm-motogripgear.git motogripgear
   cd motogripgear/
   ```

4. Install dependencies:
   ```bash
   npm install --legacy-peer-deps --production
   # --production skips dev dependencies, reduces node_modules size
   ```

### Step 4: Set Up MySQL Database

1. Create production database:
   ```bash
   mysql -h localhost -u root -p
   ```

2. In MySQL prompt:
   ```sql
   CREATE DATABASE motogripgear CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'motogripgear_user'@'localhost' IDENTIFIED BY 'STRONG_PASSWORD_HERE';
   GRANT ALL PRIVILEGES ON motogripgear.* TO 'motogripgear_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

3. Run database migrations (if applicable):
   ```bash
   # If your app has migrations script:
   npm run migrate
   # Or manually run SQL schema files:
   mysql -u motogripgear_user -p motogripgear < schema.sql
   ```

### Step 5: Configure Environment Variables

1. Create `.env` file on production server:
   ```bash
   nano /home/user/motogripgear/.env
   ```

2. Add all required environment variables (copy from `.env.example` and fill with production values):
   ```env
   # Database
   DATABASE_URL=mysql://motogripgear_user:PASSWORD@localhost:3306/motogripgear
   
   # Session
   SESSION_SECRET=<output from: openssl rand -base64 32>
   NODE_ENV=production
   
   # Stripe (LIVE keys, not test)
   STRIPE_PUBLIC_KEY=pk_live_your_actual_key_here
   STRIPE_SECRET_KEY=sk_live_your_actual_key_here
   
   # AWS S3
   AWS_ACCESS_KEY_ID=your_aws_access_key
   AWS_SECRET_ACCESS_KEY=your_aws_secret_key
   AWS_S3_BUCKET=motogripgear-images
   AWS_S3_REGION=eu-west-1
   
   # SMTP (Email)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=noreply@motogripgear.com
   SMTP_PASS=your_smtp_password
   INQUIRY_NOTIFY_EMAIL=chand@motogripgear.com
   
   # Google Analytics
   GOOGLE_ANALYTICS_ID=G_your_property_id
   
   # Admin Auth (optional)
   OWNER_OPEN_ID=chand@motogripgear.com
   ```

3. Save (Ctrl+X, Y, Enter)

4. Verify permissions:
   ```bash
   chmod 600 /home/user/motogripgear/.env
   # Only user can read/write
   ```

### Step 6: Build for Production

1. Build locally (on your dev machine) and deploy, OR build on server:
   ```bash
   cd /home/user/motogripgear
   npm run build:local
   ```

2. Verify build output:
   ```bash
   ls -la dist/
   # Should show client/ and server/ directories
   ```

### Step 7: Install PM2 Process Manager

PM2 keeps your Node.js app running and auto-restarts on crash.

1. Install PM2 globally:
   ```bash
   npm install -g pm2
   ```

2. Start the application:
   ```bash
   cd /home/user/motogripgear
   pm2 start dist/server/index.js --name motogripgear --instances 2
   # --instances 2 runs 2 worker processes for load balancing
   ```

3. Save PM2 configuration (auto-restart on server reboot):
   ```bash
   pm2 startup
   # Follow the command output
   pm2 save
   ```

4. Verify app is running:
   ```bash
   pm2 status
   pm2 logs motogripgear
   ```

Expected output: App listening on port 3000

### Step 8: Configure Reverse Proxy (Nginx via cPanel)

Hostinger uses cPanel with Nginx. Configure reverse proxy to forward requests to your Node.js app on port 3000.

1. Log into **cPanel**
2. Navigate to **Addon Domains** or **Domains**
3. Select `motogripgear.com`
4. Configure the domain to proxy to `http://localhost:3000`
5. Ensure HTTPS/SSL is enabled (cPanel auto-generates free Let's Encrypt certificate)

Alternatively, if cPanel doesn't have a GUI option:
```bash
# SSH into server
nano /etc/nginx/conf.d/motogripgear.conf
```

Add:
```nginx
server {
    listen 80;
    server_name motogripgear.com www.motogripgear.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Then reload Nginx:
```bash
sudo systemctl reload nginx
```

### Step 9: Enable SSL Certificate

1. Log into cPanel
2. Navigate to **SSL/TLS** or **AutoSSL**
3. Run **AutoSSL** to generate free Let's Encrypt certificate for `motogripgear.com` and `www.motogripgear.com`
4. Verify certificate is active
5. Force HTTPS redirect:

In Nginx config or via cPanel, add redirect:
```nginx
server {
    listen 80;
    server_name motogripgear.com www.motogripgear.com;
    return 301 https://$server_name$request_uri;
}
```

Verify SSL works: https://motogripgear.com (green lock icon in browser)

---

## DNS Configuration

### Pointing motogripgear.com to Hostinger

1. Log into your domain registrar (GoDaddy, Namecheap, etc.)
2. Navigate to **DNS Settings** or **Manage Domain**
3. Update **Nameservers** to Hostinger's nameservers (provided in Hostinger control panel):
   - ns1.hostinger.com
   - ns2.hostinger.com
   - ns3.hostinger.com

4. Alternative: If keeping current registrar, update **A Record**:
   - **Type:** A Record
   - **Host:** @ (for root domain)
   - **Points to:** [Hostinger server IP from cPanel]
   - **TTL:** 3600

5. Create **www subdomain** (if not auto-created):
   - **Type:** CNAME
   - **Host:** www
   - **Points to:** motogripgear.com
   - **TTL:** 3600

6. **Wait for DNS propagation:** 24-48 hours (check at https://dnschecker.org/#A/motogripgear.com)

---

## 301 Redirects (WordPress → React)

If migrating from old WordPress site, set up permanent redirects to avoid SEO loss.

### Old URL Structure → New URL Structure

| Old WordPress URL | New React URL |
|---|---|
| `/shop/` | `/shop/` |
| `/product/jacket-name/` | `/shop/jackets/jacket-name/` |
| `/category/mens-jackets/` | `/shop/mens-jackets/` |
| `/blog/` | `/blog/` |
| `/blog/post-title/` | `/blog/post-title/` |
| `/about/` | `/about/` |
| `/contact/` | `/contact/` |

### Implementation (Nginx)

Add to Nginx config:
```nginx
# Redirect old WordPress URLs to new React URLs
rewrite ^/shop/jacket-[^/]+/$ /shop/jackets/$1/ permanent;
rewrite ^/category/([^/]+)/$ /shop/$1/ permanent;
rewrite ^/product/([^/]+)/$ /shop/jackets/$1/ permanent;
rewrite ^/blog/([^/]+)/$ /blog/$1/ permanent;

# Catch-all redirect for old domain (if applicable)
if ($host ~* ^old-domain\.com$) {
    rewrite ^(.*)$ https://motogripgear.com$1 permanent;
}
```

Reload Nginx:
```bash
sudo systemctl reload nginx
```

### Verify Redirects

Test each redirect:
```bash
curl -L -I https://motogripgear.com/shop/jacket-name/
# Should return 200 OK, not 404
```

---

## Post-Deployment Verification

After deployment, verify everything is working:

### 1. Domain & SSL
- [ ] https://motogripgear.com loads without warnings
- [ ] Green lock icon visible in browser
- [ ] www.motogripgear.com redirects to non-www version (or vice versa)
- [ ] Old WordPress URLs redirect correctly (301 redirects)

### 2. Frontend
- [ ] Home page loads with all hero images
- [ ] Navigation menu works (all links functional)
- [ ] 3D Configurator page loads (no WebGL errors in console)
- [ ] Shop page displays products (from database)
- [ ] Product detail pages load correctly
- [ ] Geo landing pages load (London, Manchester, NYC, LA, Berlin, Amsterdam)
- [ ] Blog listing page shows posts
- [ ] Footer links work (Privacy, Terms, Contact, etc.)

### 3. 3D Configurator
- [ ] /customize/ page loads without errors
- [ ] Three.js 3D jacket model renders
- [ ] Color picker updates model in real-time
- [ ] Leather type selector works
- [ ] Price updates dynamically
- [ ] "Add to Cart" button functions
- [ ] Mobile version: touch controls responsive (44x44px buttons)

### 4. Shopping Cart & Checkout
- [ ] Add item to cart
- [ ] /cart/ page displays correct items + prices
- [ ] Checkout page loads
- [ ] Stripe payment form accepts test card: 4242 4242 4242 4242
- [ ] Order confirmation page displays after successful payment
- [ ] Confirmation email arrives in INQUIRY_NOTIFY_EMAIL

### 5. Admin Panel
- [ ] https://motogripgear.com/admin/ login works
- [ ] Dashboard loads with sales overview
- [ ] Products Manager shows product list
- [ ] Can add new product (test entry)
- [ ] Image upload to S3 works (check AWS bucket)
- [ ] Order list page loads
- [ ] Admin logout works

### 6. Contact & Forms
- [ ] Contact form accepts input and validates
- [ ] Form submission succeeds
- [ ] Inquiry email arrives in INQUIRY_NOTIFY_EMAIL
- [ ] "Thank you" confirmation message displays

### 7. SEO & Metadata
- [ ] Meta tags present: View source → `<head>` should contain meta titles + descriptions
- [ ] Open Graph tags visible (check with: https://www.opengraph.xyz/)
- [ ] Sitemap accessible: https://motogripgear.com/sitemap.xml
- [ ] robots.txt accessible: https://motogripgear.com/robots.txt
- [ ] No 404 errors in server logs

### 8. Performance
- [ ] Lighthouse score (mobile): 85+ (check via Chrome DevTools → Lighthouse)
- [ ] Lighthouse score (desktop): 90+
- [ ] Core Web Vitals green: LCP <2.5s, CLS <0.1, INP <200ms
- [ ] Image loading times acceptable (product images <1s)
- [ ] 3D configurator loads in <3s on 4G mobile

### 9. Database
- [ ] Products database populated (or migration script ran)
- [ ] Can query products from admin panel
- [ ] Orders table created and accessible
- [ ] Blog posts table created

### 10. Logging & Monitoring
- [ ] Check PM2 logs for errors: `pm2 logs motogripgear`
- [ ] Server error log: `/var/log/nginx/error.log` (no critical errors)
- [ ] Access log shows requests: `/var/log/nginx/access.log`
- [ ] No out-of-memory errors (check: `free -h`)

---

## Rollback Plan

If critical issues arise after deployment, follow this plan to revert:

### Option 1: Revert to Previous Build

1. SSH into server:
   ```bash
   ssh user@motogripgear.hostinger.com
   ```

2. Stop the app:
   ```bash
   pm2 stop motogripgear
   pm2 delete motogripgear
   ```

3. Revert code to previous commit:
   ```bash
   cd /home/user/motogripgear
   git log --oneline  # Find previous stable commit
   git checkout <previous-commit-hash>
   ```

4. Rebuild:
   ```bash
   npm install --legacy-peer-deps --production
   npm run build:local
   ```

5. Restart app:
   ```bash
   pm2 start dist/server/index.js --name motogripgear
   pm2 logs motogripgear  # Verify startup
   ```

### Option 2: Switch to Backup Database

If database corruption is suspected:

1. Check backup:
   ```bash
   ls -la /home/user/backups/
   # Hostinger auto-backs up daily
   ```

2. Restore from backup via cPanel:
   - Log into cPanel
   - Navigate to **Backups**
   - Select most recent daily backup
   - Click **Restore Database**

3. Verify data integrity:
   ```bash
   mysql -u motogripgear_user -p motogripgear -e "SELECT COUNT(*) FROM products;"
   ```

### Option 3: Switch DNS Back to Old Site (Emergency)

If unable to resolve issues quickly:

1. Log into domain registrar
2. Change A record or nameservers to point back to old WordPress hosting
3. Estimated recovery time: 10 minutes for DNS propagation

Once rolled back, use Slack to contact Sialkot AI Masters team for support.

### Contact for Rollback Support
- **Technical:** tech-support@sialkotaimasters.com
- **Emergency:** +92-300-XXXX-XXXX (Chand's contact)

---

## Post-Launch Checklist (First 48 Hours)

After going live, complete these tasks:

- [ ] Monitor uptime: Check PM2 dashboard and Hostinger control panel
- [ ] Review server logs for errors: `pm2 logs motogripgear`
- [ ] Test customer order flow: Submit test order with real Stripe card
- [ ] Verify confirmation emails arrive (check spam folder)
- [ ] Check Google Analytics (allow 24 hours for data to populate)
- [ ] Monitor Core Web Vitals (PageSpeed Insights)
- [ ] Request Google Search Console indexing (submit sitemap)
- [ ] Update Facebook/Instagram/LinkedIn with launch announcement
- [ ] Test mobile experience on real devices (iPhone, Android)
- [ ] Brief customer support team on order management in admin panel
- [ ] Document any issues in issue tracker for follow-up

---

## Maintenance & Monitoring

### Daily
- Check PM2 logs: `pm2 logs motogripgear`
- Monitor disk space: `df -h`
- Monitor memory: `free -h`

### Weekly
- Review Stripe dashboard for payment failures
- Check email delivery (SMTP logs)
- Review Google Analytics for traffic + errors
- Check Core Web Vitals trend

### Monthly
- Database backup verification (restore test to staging)
- Security updates: `npm audit fix --production`
- Review server load and scaling needs
- Blog content calendar planning

### Quarterly
- Full SEO audit (Lighthouse, Schema.org validator)
- Backup disaster recovery drill
- Performance optimization review
- Customer feedback synthesis

---

## Support & Escalation

**For Hostinger Issues:**
- Hostinger Chat Support: https://hostinger.com/support
- SSH connectivity: Check firewall, verify IP whitelist

**For Code Issues:**
- Check DEVELOPER-SUMMARY.md in 07-build/
- Review deployment logs: `pm2 logs motogripgear`
- GitHub repo: https://github.com/<owner>/ssm-motogripgear

**For Stripe Issues:**
- Stripe Dashboard: https://dashboard.stripe.com
- Verify webhook endpoints are configured

**For AWS S3 Issues:**
- Check IAM credentials in .env
- Verify bucket CORS policy
- Verify bucket region matches app config

---

**Document Version:** 1.0  
**Last Updated:** 2026-04-10  
**Next Review:** Post-launch (within 1 week)
