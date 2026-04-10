# Wireframes Index — MotoGrip Gear
**Designer Agent**  
**Date:** 2026-04-10

---

## Wireframe Files

This folder contains detailed wireframes for all pages on MotoGrip Gear website. Each file includes:
- Mobile (portrait) layout
- Desktop layout
- Image slot references (marked as `[IMG: slot-id]`)
- Component annotations
- Design system token references

### Core Pages

1. **home.md** — Homepage hero + featured categories + 3D teaser + testimonials
2. **about.md** — Heritage story + timeline + craftsmanship process
3. **customize.md** — 3D configurator interface (THE HERO PAGE)
4. **shop.md** — Product catalog with filters and sorting
5. **product-detail.md** — Single product page with gallery, specs, reviews
6. **contact.md** — Contact form + store locator + support options
7. **blog.md** — Blog listing + individual post template

### Geo Landing Pages

8. **geo-landing.md** — Template for all 6 geo pages (London, Manchester, NYC, LA, Berlin, Amsterdam)

### Navigation & Footer

9. **navbar.md** — Header navigation (desktop + mobile)
10. **footer.md** — Footer structure

---

## Wireframe Notation

### Image Slots

Every image is marked with a placeholder:
```
[IMG: home-hero-rider]
```

This maps to the **Asset Plan** (`asset-plan.md`) where the full prompt and specifications are defined.

### Design Tokens

All colors, spacing, typography use design system tokens:
```
color: --brand-accent     /* Oxblood burgundy */
spacing: --space-lg       /* 24px */
font: h2                  /* 36px Montserrat Bold */
```

### Responsive Notation

Layout notes indicate breakpoint-specific behavior:
```
Mobile (<768px):  Single column layout
Tablet (768-1199px):  Two-column layout
Desktop (1200px+):  Three-column layout
```

---

## Desktop vs Mobile Strategy

**Mobile-First Approach:**
- All wireframes show mobile layout first (top to bottom)
- Desktop layout follows, with specific changes noted
- Touch targets: 44×44px minimum on mobile
- Font sizes reduced on mobile (H1: 32px vs 48px desktop)

---

## Color & Spacing in Wireframes

All wireframes use the locked color palette and spacing scale from `brand-identity.md` and `design-system.md`:

### Colors Used in Wireframes
- **Backgrounds:** `--surface-base` (#1F1F1F) for dark sections
- **Text:** `--text-primary` (#1A1A1A) for headings, `--text-secondary` (#5A5A5A) for muted text
- **Accents:** `--brand-accent` (#2D1B1F) for CTAs, highlights
- **Surfaces:** `--surface-muted` (#2A2A2A) for cards, `--surface-light` (#F5F3F0) for light areas

### Spacing Used
- Padding within components: `--space-md` (16px)
- Section spacing: `--space-lg` to `--space-xl` (24-32px)
- Margin between major sections: `--space-2xl` to `--space-3xl` (48-64px)

---

## Image Slot Mapping

Each wireframe marks image slots. All slots are detailed in `asset-plan.md`:

**Example:**
```
[IMG: home-hero-rider]
  Slot: home-hero
  Aspect: 16:9
  Size: 2560×1440px
  Format: WebP
  Max: 200 KB
  Full prompt: in asset-plan.md
```

---

## Next Steps

1. **Review wireframes** — Ensure layout, spacing, and component placement align with strategy
2. **Extract all image slots** — Cross-reference with asset-plan.md
3. **Verify mobile/desktop breakpoints** — Test responsive behavior
4. **Confirm CTA placements** — Every page funnels to `/customize/`
5. **Validate design system usage** — All tokens match brand-identity + design-system

---

## Files in This Folder

See individual wireframe files for detailed layouts:
- `home.md`
- `about.md`
- `customize.md`
- `shop.md`
- `product-detail.md`
- `contact.md`
- `blog.md`
- `geo-landing.md`
- `navbar.md`
- `footer.md`

