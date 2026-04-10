# Blog Page Spec
**MotoGrip Gear**

**Purpose:** Content marketing hub. Drive organic search traffic via informational + thought leadership content. Build topical authority on leather care, customization, and motorcycle culture.

---

## Blog Listing Page

### 1. Page Header
**Content Needed:**
- Page title: "The MotoGrip Journal"
- Subheading: "Premium leather care tips, customization inspiration, and motorcycle culture stories from riders around the world."
- Optional hero image: Lifestyle shot (rider, leather detail, or custom jacket)

**Mobile Considerations:** Simple text header; optional image.

---

### 2. Featured Post Section
**Content Needed:**
- Large featured post card (1200×400px horizontal layout on desktop, stacked on mobile):
  - Large featured image (WebP, 1200×400px)
  - Post title (28–32px font)
  - Post excerpt (100–150 words)
  - Author name, publish date, read time estimate (e.g., "5 min read")
  - Category badge (e.g., "Leather Care Guide")
  - "Read More" button or click anywhere to open post

**Example featured post:** "The Complete Guide to Breaking In Your Leather Jacket: A Season-by-Season Approach"

**Mobile Considerations:** Image on top, text stacked below. Title 24–28px, excerpt 14–16px.

---

### 3. Post Categories / Filter Tabs
**Content Needed:**
- Horizontal tabs or dropdown for categories:
  - All Posts
  - Leather Care
  - Style Guides
  - Customization Tips
  - Motorcycle Culture
  - New Arrivals
  - [Others]
- Active category highlighted
- Show post count per category (e.g., "Leather Care (8)")

**Mobile Considerations:** Horizontal scroll tabs or dropdown selector.

---

### 4. Blog Post Grid / Feed
**Layout:**
- Desktop: 3 columns (or 2 columns for breathing room)
- Tablet: 2 columns
- Mobile: 1 column

#### Post Cards (Each):
- Featured image (400×300px, landscape aspect): WebP format
- Category badge (small, 12px, colored): "Leather Care", "Style Guide", etc.
- Post title (18–20px, bold)
- Post excerpt (100–120 words, 14–16px)
- Author name (small, 12px): "By Sarah M."
- Publish date (small, 12px): "3 weeks ago"
- Read time estimate (small, 12px, italic): "5 min read"
- "Read Article" button (secondary style) or click card to open

**Hover State (Desktop):**
- Image brightness increases
- "Read Article" button appears (or becomes more prominent)
- Card shadow deepens

**Mobile Considerations:**
- Cards full-width in 1-column grid
- Title 16–18px, excerpt 13–15px
- Tap to open article

---

### 5. Post Listing Metadata
**Content Needed:**
- Top-right corner: "Showing 1–12 of 24 posts"
- Sorting options (dropdown): "Newest", "Most Popular", "Most Read", "Trending"
- Items per page: "Show 6 | 12 | 24 per post"

**Mobile Considerations:** Compact sorting dropdown. "Load More" button instead of pagination.

---

### 6. Newsletter Signup (Mid-Feed or Bottom)
**Content Needed:**
- Card/section: "Get Weekly Leather Care Tips & Customization Inspiration"
- Subheading: "Join 500+ riders getting exclusive guides and new product announcements."
- Email input + "Subscribe" button
- Privacy note: "We respect your privacy. No spam."

**Mobile Considerations:** Full-width card. Input full-width.

---

### 7. Footer
**Content:** Standard footer (see website-blueprint.md)

---

### Primary CTAs
1. **"Read Article"** (per post card, opens blog post detail)
2. **"Subscribe"** (newsletter signup)

### Secondary CTAs
- Category filter tabs (to filter by category)
- Sort dropdown (to reorder posts)
- "Load More" pagination

---

## Blog Post Detail Page (Template)

### 1. Post Header
**Content Needed:**
- Breadcrumb: "Home > Blog > [Post Title]"
- Post title (32–40px font, H1)
- Category badge (colored, 14px): "Leather Care Guide"
- Author info:
  - Author name (linked to author page, if available)
  - Publish date: "3 weeks ago"
  - Read time: "8 min read"
  - Optional: Author photo (50×50px) + brief bio
- Hero image (WebP, 1200×600px landscape)

**Mobile Considerations:**
- Title 24–28px
- Hero image responsive (full-width, max 800px)
- Author info condensed or stacked vertically

---

### 2. Post Body (Main Content)
**Content Needed:**
- Markdown-formatted content with:
  - H2 / H3 headers for sections
  - Paragraphs (max 100 words each; short reading chunks)
  - Inline links (relevant internal + external links)
  - Images (WebP, max 800px width)
  - Blockquotes (for emphasis or testimonials)
  - Bullet lists
  - Code blocks (if technical)
  - Videos (embedded YouTube, if relevant)
  - Callout boxes (e.g., "Pro Tip", "Warning", "Learn More")

**Voice Notes:**
- Specific, actionable advice (not fluff)
- Speak to the reader directly ("You should...", "Here's how to...")
- Break content into digestible sections
- Every claim should be backed by fact or experience

**Examples of blog posts:**
1. "The Complete Guide to Breaking In Your Leather Jacket" (1,500–2,000 words)
2. "Leather Customization 101: Everything You Need to Know" (1,200–1,500 words)
3. "How to Clean and Condition Your Motorcycle Leather" (800–1,200 words)
4. "5 Leather Trends in 2026 for Motorcycle Riders" (1,000–1,500 words)
5. "Sialkot's 500-Year Leather Heritage Explained" (1,200 words)
6. "Why Full-Grain Leather is Worth the Price" (800 words)
7. "Cafe Racer vs Biker Jacket: Which Style is Right for You?" (1,000 words)
8. "Custom Leather Jackets: 3D Design Tips & Tricks" (900 words)

---

### 3. Table of Contents (Optional)
**Content Needed:**
- Sticky TOC on desktop (left sidebar or right sidebar)
- Jump links to H2 sections
- Collapse/expand toggle
- Mobile: Collapsible button [Show Contents]

**Example:**
```
Table of Contents
├── Introduction
├── Step 1: Choose Your Leather Type
├── Step 2: Break In Your Jacket
├── Step 3: Initial Conditioning
├── Step 4: Ongoing Maintenance
├── Common Mistakes to Avoid
└── FAQ
```

**Mobile Considerations:** Full-screen modal or slide-in drawer when clicked.

---

### 4. Author Bio Section
**Content Needed:**
- Author photo (100×100px, circular)
- Author name (18px bold)
- Author title (12px, gray): "Leather Care Specialist" or "Staff Writer"
- Short bio (100 words): "Sarah has been [background]. She writes about..."
- Optional: Author's social links (Instagram, Twitter)

**Mobile Considerations:** Card format, full-width.

---

### 5. Related Posts Section
**Content Needed:**
- Section headline: "Read Next"
- 3 related posts as cards (same design as blog listing page cards):
  - Featured image, title, excerpt, author, date, read time
  - Click to open post detail

**Mobile Considerations:** 1 column on mobile, 3 on desktop.

---

### 6. Comments Section (Optional)
**Content Needed:**
- Section headline: "What do you think?"
- Existing comments (if any):
  - Comment author, date, text
  - Commenter photo (optional)
  - Reply button (to reply to comment)
  - Upvote/like button (optional engagement)
- Comment form:
  - Name input (required)
  - Email input (required, not displayed publicly)
  - Website input (optional)
  - Comment textarea (required, 10–1000 characters)
  - "Post Comment" button
  - GDPR consent checkbox

**Voice Notes:** Encourage reader engagement. Moderation required to prevent spam.

**Mobile Considerations:** Full-width comment form. Comment cards stacked vertically.

---

### 7. Newsletter Signup (Bottom)
**Content Needed:**
- Card: "Stay Updated on Leather Care & Customization Tips"
- Subheading: "Get 2 new guides every week, plus insider customization inspiration."
- Email input + "Subscribe" button

**Mobile Considerations:** Full-width.

---

### 8. CTA Section (Before Footer)
**Content Needed:**
- Section headline: "Ready to Design Your Custom Jacket?"
- Subheading: "Now that you know how to care for leather, let's design the perfect jacket for you in 3D."
- Primary CTA: "Start 3D Customizer" (burgundy/oxblood, full-width)
- Secondary CTA: "Browse Our Shop" (outline, full-width)

**Mobile Considerations:** Stack vertically.

---

### 9. Footer
**Content:** Standard footer (see website-blueprint.md)

---

## Post Detail Page CTAs
1. **"Start 3D Customizer"** (CTA section before footer)
2. **"Browse Our Shop"** (CTA section before footer)
3. Internal links within post body (e.g., "Learn about our leather types in the customize page")

---

## Blog Content Calendar (Year 1 Target: 52+ Posts)

### Phase 1 (Weeks 1–4): Foundation Posts
1. "How to Break In Your Leather Jacket" (leather care)
2. "Leather Jacket Styles Explained: Biker vs Cafe Racer vs Touring" (educational)
3. "The MotoGrip Story: 15 Years of Sialkot Craftsmanship" (brand story)
4. "Why Our 3D Customizer is a Game-Changer" (thought leadership)
5. "Size Guide: How to Find Your Perfect Fit" (support)

### Phase 2 (Weeks 5–12): Educational Series
6. "Full-Grain vs Top-Grain Leather: What's the Difference?" (technical)
7. "YKK Zippers vs Other Hardware: Why Quality Matters" (technical)
8. "Leather Care 101: Cleaning, Conditioning, and Storage" (leather care)
9. "Seasonal Leather Maintenance: Winter, Spring, Summer, Fall" (seasonal)
10. "Custom Motorcycle Jackets: 3D Design Tips & Tricks" (customization)

### Phase 3 (Months 3–12): Expansion + Lifestyle
11–30. Monthly posts on: style guides, new arrivals, leather history, rider spotlights, seasonal trends, FAQs, guest posts, user-generated content features

31–52. Continuing: SEO-optimized long-tails (leather repair, color matching, sizing, care, motorcycle culture), geo-specific content (London motorcycle culture, NYC riders, etc.), trend analysis

---

## Required Content / Assets

| Item | Format | Notes |
|---|---|---|
| Featured post image | WebP, 1200×400px | Hero image for blog listing |
| Post images (per post) | WebP, max 800px width | 2–4 images per 1,500-word post |
| Author photos | JPG/PNG, 100×100px circular | Real authors or team members |
| Hero image (blog listing) | WebP, 1200×600px | Lifestyle shot or leather detail |
| Category badges | SVG or CSS | 5–6 colored badges |

---

## Mobile-First Layout (Blog Listing)

**Portrait:**
```
┌──────────────────┐
│ Page Header      │
├──────────────────┤
│ Featured Post    │
│ [Large Image]    │
│ Title            │
│ Excerpt          │
├──────────────────┤
│ Category Tabs    │ (horizontal scroll)
├──────────────────┤
│ Post Card 1      │
│ Post Card 2      │
│ Post Card 3      │
│ [Load More]      │
├──────────────────┤
│ Newsletter Signup│
└──────────────────┘
```

---

## How This Reinforces the Memorable Difference

✅ **Blog drives organic traffic:** Long-tail keywords (leather care, jacket styles) funnel to blog, then to /customize/  
✅ **Thought leadership:** Content on "3D customization" positions MotoGrip as innovator  
✅ **Educational posts on leather:** Builds trust (brand knows materials, care, craftsmanship)  
✅ **Internal linking:** Every blog post links to /customize/, /shop/, relevant product pages  
✅ **Author bios:** Real team members (not generic "our team") reinforce authenticity  

**Bottom line:** Blog is the SEO engine and trust builder. Every post should answer a real customer question AND funnel to /customize/.

