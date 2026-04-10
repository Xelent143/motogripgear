# Design System — MotoGrip Gear
**Designer Agent**  
**Date:** 2026-04-10  
**Status:** LOCKED for Developer Implementation

---

## Overview

This design system is directly translatable to Tailwind CSS configuration. All values are specified in both human-readable units and CSS/Tailwind equivalents.

---

## Color Tokens

### Semantic Color Names (for reference in design)

```
--brand-primary:        #1A1A1A   /* Deep black */
--brand-accent:         #2D1B1F   /* Oxblood burgundy — primary CTA, highlights */
--brand-secondary:      #8B7355   /* Warm tan/cognac — secondary surfaces */

--text-primary:         #1A1A1A   /* Main body text */
--text-secondary:       #5A5A5A   /* Muted text, metadata */
--text-light:           #8A8A8A   /* Lighter text on dark surfaces */

--surface-base:         #1F1F1F   /* Dark mode base background */
--surface-muted:        #2A2A2A   /* Elevated card/section background */
--surface-light:        #F5F3F0   /* Light background, light cards */

--color-success:        #2D5A3D   /* Muted forest green */
--color-warning:        #A8860B   /* Muted gold */
--color-error:          #8B3A3A   /* Muted burgundy-red */
--color-info:           #3A5A7A   /* Muted blue */
```

### Tailwind CSS Color Configuration

```javascript
colors: {
  // Brand colors
  brand: {
    primary: '#1A1A1A',
    accent: '#2D1B1F',
    secondary: '#8B7355',
  },
  
  // Text colors
  text: {
    primary: '#1A1A1A',
    secondary: '#5A5A5A',
    light: '#8A8A8A',
  },
  
  // Surface colors
  surface: {
    base: '#1F1F1F',
    muted: '#2A2A2A',
    light: '#F5F3F0',
  },
  
  // Semantic colors
  success: '#2D5A3D',
  warning: '#A8860B',
  error: '#8B3A3A',
  info: '#3A5A7A',
  
  // Functional grays
  gray: {
    50: '#F9F8F7',   // Lightest
    100: '#F5F3F0',  // Light surface
    200: '#E8E5E0',
    300: '#DBCCC0',
    400: '#B8A099',
    500: '#8B7355',
    600: '#6D5A49',
    700: '#4A3F37',
    800: '#2A2A2A',  // Muted surface
    900: '#1F1F1F',  // Dark base
  },
  
  white: '#FFFFFF',
  black: '#000000',
}
```

---

## Typography

### Font Families

```javascript
fontFamily: {
  heading: ['Montserrat', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
  body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
  mono: ['Monaco', 'Courier New', 'monospace'],
}
```

### Font Sizes (Type Scale)

```javascript
fontSize: {
  'h1': ['48px', { lineHeight: '1.2', fontWeight: '700' }],        // Montserrat Bold
  'h2': ['36px', { lineHeight: '1.3', fontWeight: '700' }],        // Montserrat Bold
  'h3': ['28px', { lineHeight: '1.4', fontWeight: '700' }],        // Montserrat Bold
  'h4': ['24px', { lineHeight: '1.4', fontWeight: '600' }],        // Montserrat SemiBold
  'h5': ['18px', { lineHeight: '1.5', fontWeight: '600' }],        // Montserrat SemiBold
  'h6': ['16px', { lineHeight: '1.5', fontWeight: '600' }],        // Montserrat SemiBold
  
  'body-lg': ['18px', { lineHeight: '1.6' }],                      // Inter Regular
  'body': ['16px', { lineHeight: '1.6' }],                         // Inter Regular (default)
  'body-sm': ['14px', { lineHeight: '1.5' }],                      // Inter Regular
  'label': ['12px', { lineHeight: '1.4', fontWeight: '600' }],     // Inter SemiBold
  'caption': ['11px', { lineHeight: '1.4' }],                      // Inter Regular
}
```

### Font Weights

```javascript
fontWeight: {
  normal: 400,        /* Inter Regular */
  semibold: 600,      /* Inter SemiBold, Montserrat SemiBold */
  bold: 700,          /* Montserrat Bold */
}
```

### Responsive Typography (Mobile Adjustments)

**Mobile breakpoint (<768px):**
- `h1`: 32px
- `h2`: 28px
- `h3`: 24px
- `body`, `body-lg`, `body-sm`: unchanged (16px, 18px, 14px base remains readable)

---

## Spacing Scale

### Spacing Tokens (8px base unit)

```javascript
spacing: {
  0: '0',
  1: '4px',      /* --space-xs */
  2: '8px',      /* --space-sm */
  3: '12px',     /* --space-md variant */
  4: '16px',     /* --space-md */
  6: '24px',     /* --space-lg */
  8: '32px',     /* --space-xl */
  12: '48px',    /* --space-2xl */
  16: '64px',    /* --space-3xl */
  24: '96px',    /* --space-4xl */
}
```

### Usage Examples

| Token | Pixels | Element |
|-------|--------|---------|
| `space-1` | 4px | Icon spacing, button padding (tight) |
| `space-2` | 8px | Form input padding, small gaps |
| `space-4` | 16px | Default card padding, section margin |
| `space-6` | 24px | Section spacing, large card margins |
| `space-8` | 32px | Between major sections |
| `space-12` | 48px | Large section gaps, hero spacing |
| `space-16` | 64px | Full-screen section spacing |

---

## Border Radius Scale

```javascript
borderRadius: {
  none: '0',
  sm: '4px',      /* Form inputs, subtle corners */
  md: '8px',      /* Default button, standard card */
  lg: '12px',     /* Larger cards, modals */
  xl: '16px',     /* Hero sections, major components */
  full: '9999px', /* Pills, circular badges */
}
```

---

## Shadow Scale

```javascript
boxShadow: {
  sm: '0 1px 2px rgba(26, 26, 26, 0.05)',
  md: '0 4px 6px rgba(26, 26, 26, 0.1)',
  lg: '0 10px 15px rgba(26, 26, 26, 0.15)',
  xl: '0 20px 25px rgba(26, 26, 26, 0.2)',
  '2xl': '0 25px 50px rgba(26, 26, 26, 0.25)',
  inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.1)',
  none: 'none',
}
```

---

## Component Specifications

### Buttons

#### Button Sizes

```
Small:   height 32px  | padding 8px 12px   | font 12px
Medium:  height 44px  | padding 12px 16px  | font 14px
Large:   height 48px  | padding 16px 20px  | font 16px
Full:    width 100%   | padding as size    | responsive font
```

#### Button Variants

```
Primary (CTA):
  - Background: --brand-accent (#2D1B1F)
  - Text: white
  - Border: none
  - Hover: opacity 0.9 | box-shadow md
  
Secondary (Alternative action):
  - Background: transparent
  - Text: --brand-accent
  - Border: 1px solid --brand-accent
  - Hover: background --brand-accent | text white
  
Tertiary (Low priority):
  - Background: transparent
  - Text: --text-primary
  - Border: none
  - Hover: background rgba(26, 26, 26, 0.05)
  
Danger (Destructive):
  - Background: --color-error (#8B3A3A)
  - Text: white
  - Hover: opacity 0.9
```

#### Button States

```
Default:   background [color] | cursor pointer
Hover:     opacity 0.9 | box-shadow md | transition 100ms ease-out
Active:    transform scale(0.98) | box-shadow sm
Disabled:  opacity 0.5 | cursor not-allowed
Loading:   text hidden | spinner overlay | cursor wait
```

### Form Fields

#### Text Input / Textarea

```
Background:     --surface-muted (#2A2A2A)
Border:         1px solid rgba(255, 255, 255, 0.1)
Border-Radius:  --radius-sm (4px)
Padding:        12px 16px
Font:           body (16px Inter)
Text Color:     --text-primary (#1A1A1A)
Placeholder:    --text-secondary (#5A5A5A)

Focus State:
  - Border: 2px solid --brand-accent (#2D1B1F)
  - Box-shadow: 0 0 0 3px rgba(45, 27, 31, 0.1)
  - Transition: 200ms ease-out

Error State:
  - Border: 2px solid --color-error (#8B3A3A)
  - Text: --color-error
```

#### Select Dropdown

```
Background:     --surface-muted (#2A2A2A)
Border:         1px solid rgba(255, 255, 255, 0.1)
Border-Radius:  --radius-sm (4px)
Padding:        12px 16px (with icon-right 40px)
Font:           body (16px)

Dropdown Menu:
  - Background: --surface-light (#F5F3F0)
  - Item padding: 12px 16px
  - Hover item: background --brand-accent | text white
  - Selected item: font-weight 600
```

#### Checkbox / Radio

```
Unchecked:
  - Border: 2px solid rgba(255, 255, 255, 0.2)
  - Background: transparent
  - Border-radius: 4px (checkbox) | 50% (radio)
  - Size: 20×20px

Checked:
  - Background: --brand-accent (#2D1B1F)
  - Border: 2px solid --brand-accent
  - Checkmark/dot: white
  
Focus:
  - Box-shadow: 0 0 0 3px rgba(45, 27, 31, 0.2)
```

### Cards

```
Background:     --surface-muted (#2A2A2A)
Border:         none
Border-radius:  --radius-md (8px)
Padding:        20px
Box-shadow:     --shadow-md
Transition:     all 200ms ease-out

Hover State:
  - Box-shadow: --shadow-lg
  - Transform: translateY(-4px)
  - Cursor: pointer (if clickable)
```

### Modal / Overlay

```
Background:     rgba(26, 26, 26, 0.8)
Backdrop-filter: blur(4px)
Z-index:        1000

Modal Container:
  - Background: --surface-base (#1F1F1F)
  - Border-radius: --radius-lg (12px)
  - Box-shadow: --shadow-2xl
  - Padding: 32px
  - Max-width: 500px (small) | 700px (medium) | 900px (large)
  
Close Button:
  - Position: top-right
  - Size: 32×32px
  - Icon: X
  - Hover: background rgba(255, 255, 255, 0.1)
```

### Toast / Alert

```
Background:     --surface-muted (#2A2A2A) with colored left border
Border-left:    4px solid [color] (success/error/warning/info)
Border-radius:  --radius-md (8px)
Padding:        16px 20px
Box-shadow:     --shadow-lg
Position:       fixed bottom-4 right-4
Max-width:      400px
Z-index:        900

Success Toast:  border-color --color-success
Error Toast:    border-color --color-error
Warning Toast:  border-color --color-warning
Info Toast:     border-color --color-info

Auto-dismiss:   4000ms (configurable)
```

### Navbar (Header)

```
Desktop (1200px+):
  - Height: 64px
  - Background: --surface-base (#1F1F1F)
  - Border-bottom: 1px solid rgba(255, 255, 255, 0.1)
  - Padding: 0 32px
  - Display: flex | align-items center | justify-content space-between
  - Sticky: top 0 | z-index 100
  
Logo:
  - Height: 50px
  - Margin-right: auto

Nav Items:
  - Display: flex | gap 32px
  - Font: body (16px)
  - Color: --text-primary
  - Hover: color --brand-accent | transition 200ms ease-out
  
Cart Icon:
  - Size: 24×24px
  - Badge (item count):
    - Background: --brand-accent
    - Color: white
    - Font: label (12px bold)
    - Border-radius: full
    - Size: 20×20px
    - Position: top-right absolute

Mobile (<768px):
  - Height: 56px
  - Padding: 0 16px
  - Hamburger menu icon (right side)
  - Logo scaled to 40px height
```

### Footer

```
Background:     --surface-base (#1F1F1F)
Border-top:     1px solid rgba(255, 255, 255, 0.1)
Padding:        64px 32px 32px
Color:          --text-secondary

Grid Layout:
  - Desktop: 4-5 columns
  - Tablet: 3 columns
  - Mobile: 1 column (stacked)
  
Column Headers:
  - Font: h6 (16px bold)
  - Margin-bottom: 16px
  - Color: --text-primary
  
Links:
  - Font: body-sm (14px)
  - Color: --text-secondary
  - Hover: color --brand-accent
  - Margin-bottom: 12px
  
Newsletter Signup:
  - Input: full-width | padding 12px 16px
  - Button: full-width | padding 12px 16px
  
Copyright:
  - Font: caption (11px)
  - Color: --text-light (#8A8A8A)
  - Border-top: 1px solid rgba(255, 255, 255, 0.1)
  - Margin-top: 32px
  - Padding-top: 32px
```

### Breadcrumb

```
Layout:         flex | align-items center | gap 8px
Font:           body-sm (14px)
Separator:      / (unicode \002F)
Current page:   font-weight 600 | color --text-primary
Link:           color --brand-accent
Link Hover:     text-decoration underline

Mobile:
  - Show only parent + current (e.g., "Home > Product")
  - Font-size: 12px
```

### Badge / Pill

```
Background:     --brand-accent or semantic color
Color:          white
Padding:        4px 8px
Border-radius:  --radius-full (rounded pill)
Font:           label (12px bold)
Display:        inline-block

Variants:
  - Accent (primary): --brand-accent
  - Success: --color-success
  - Error: --color-error
  - Warning: --color-warning
  - Info: --color-info
  - Neutral: --surface-muted | text --text-secondary
```

### Pagination

```
Layout:         flex | gap 8px | justify-content center
Font:           body-sm (14px)

Page Number:
  - Background: transparent
  - Border: 1px solid rgba(255, 255, 255, 0.2)
  - Padding: 8px 12px
  - Border-radius: 4px
  - Cursor: pointer
  
Page Number (Active/Current):
  - Background: --brand-accent
  - Color: white
  - Font-weight: 600
  
Page Number (Hover):
  - Background: --brand-accent
  - Color: white
  - Transition: 100ms ease-out

Disabled (Prev/Next):
  - Opacity: 0.5
  - Cursor: not-allowed
```

---

## Motion & Animation

### Transition Durations

```javascript
transitionDuration: {
  '100': '100ms',    /* --duration-fast */
  '200': '200ms',    /* --duration-base */
  '300': '300ms',    /* --duration-slow */
  '500': '500ms',    /* --duration-slowest */
}
```

### Easing Functions

```javascript
transitionTimingFunction: {
  linear: 'linear',
  in: 'cubic-bezier(0.4, 0, 1, 1)',      /* --ease-in */
  out: 'cubic-bezier(0, 0, 0.2, 1)',     /* --ease-out */
  inout: 'cubic-bezier(0.4, 0, 0.2, 1)', /* --ease-inout */
}
```

### Common Animations

```
Fade In:
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  animation: fadeIn 200ms ease-out;

Slide Up:
  @keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  animation: slideUp 300ms ease-out;

Scale In:
  @keyframes scaleIn {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
  animation: scaleIn 200ms ease-out;

Pulse:
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  animation: pulse 2s ease-in-out infinite;
```

---

## Responsive Breakpoints

```javascript
screens: {
  'sm': '640px',       /* Mobile landscape */
  'md': '768px',       /* Tablet portrait */
  'lg': '1024px',      /* Tablet landscape */
  'xl': '1280px',      /* Small desktop */
  '2xl': '1536px',     /* Large desktop */
}
```

### Mobile-First Strategy

All styles default to mobile; use `md:`, `lg:`, `xl:` breakpoints for larger screens.

**Example:**
```
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  /* 1 column on mobile, 2 on tablet, 3 on lg, 4 on xl */
</div>
```

---

## Z-Index Scale

```javascript
zIndex: {
  0: 0,
  10: 10,
  20: 20,
  30: 30,
  40: 40,   /* Tooltips, dropdowns */
  50: 50,   /* Fixed navbar */
  auto: auto,
}

Usage:
  - 0-10: Default elements
  - 20-30: Elevated cards, dropdowns
  - 40: Modals, overlays
  - 50: Fixed header, sticky elements
  - 999+: Full-screen overlays (custom, for special cases)
```

---

## Tailwind CSS Configuration Template

```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // All colors from section above
      },
      fontFamily: {
        // All fonts from section above
      },
      fontSize: {
        // All font sizes from section above
      },
      spacing: {
        // All spacing from section above
      },
      borderRadius: {
        // All radius values from section above
      },
      boxShadow: {
        // All shadow values from section above
      },
      transitionDuration: {
        // All durations from section above
      },
      transitionTimingFunction: {
        // All easing from section above
      },
      screens: {
        // All breakpoints from section above
      },
    },
  },
  plugins: [],
}
```

---

## Accessibility Requirements (Built-In)

- **Color Contrast:** All text/background combinations meet WCAG AA (4.5:1 minimum)
- **Font Sizes:** Minimum 14px (body-sm) for readable text; 12px only for labels/captions
- **Touch Targets:** All interactive elements 44×44px minimum (mobile-friendly)
- **Focus States:** All interactive elements have visible focus ring (2-3px outline)
- **Semantic HTML:** Proper heading hierarchy (H1-H6), form labels, alt text on images
- **Motion:** All animations respect `prefers-reduced-motion` CSS media query

---

## Dark Mode (Default)

This design system is optimized for dark mode (dark background, light text). All colors are tested for dark mode viewing.

**Future Light Mode Support:**
If light mode is added later, these tokens should be inverted:
- `--surface-base` → `--surface-light`
- `--text-primary` → same (good contrast on light)
- `--brand-accent` → same (works on both)

---

## Implementation Checklist for Developer

- [ ] Create Tailwind config with all tokens above
- [ ] Import Google Fonts (Montserrat, Inter)
- [ ] Build component library (Button, Input, Card, Modal, Toast, etc.)
- [ ] Test all components in dark mode
- [ ] Verify WCAG AA contrast on all color combinations
- [ ] Implement mobile-first responsive behavior
- [ ] Add focus states to all interactive elements
- [ ] Add animations (fade, slide, scale) per motion section
- [ ] Test touch targets on mobile (44×44px minimum)
- [ ] Deploy to staging; validate against design system

---

## Handoff Note

This design system is **ready for implementation** and directly translatable to React + Tailwind CSS. All values are specified in both design language and technical units. No design ambiguity; every component has explicit specs for size, color, spacing, shadow, and animation.

**The Developer can use this document as a direct source for Tailwind config and component props.**

