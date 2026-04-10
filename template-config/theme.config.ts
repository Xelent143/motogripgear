/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * THEME & STYLING CONFIGURATION
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Customize the visual appearance of your website.
 * Supports both light and dark modes.
 * 
 * After making changes, run: pnpm apply-template
 */

export const THEME_CONFIG = {
  // ═════════════════════════════════════════════════════════════════════════════
  // COLOR PALETTE
  // ═════════════════════════════════════════════════════════════════════════════
  
  colors: {
    // Primary brand color - used for buttons, links, accents
    primary: {
      50: "#F5F3F0",
      100: "#E8E5E0",
      200: "#DBCCC0",
      300: "#C9B5A8",
      400: "#8B7355",
      500: "#1A1A1A",  // Main primary color - deep black
      600: "#1A1A1A",
      700: "#1A1A1A",
      800: "#1A1A1A",
      900: "#0D0D0D",
      950: "#000000",
    },

    // Secondary color - oxblood burgundy accent
    secondary: {
      50: "#F9F5F4",
      100: "#F3EBE9",
      200: "#EDD9D6",
      300: "#D4A8A3",
      400: "#A85A51",
      500: "#2D1B1F",  // Main secondary - oxblood burgundy
      600: "#2D1B1F",
      700: "#1F1217",
      800: "#17080D",
      900: "#0F0406",
      950: "#050203",
    },
    
    // Neutral colors - backgrounds, text, borders
    neutral: {
      50: "#F9F8F7",   // Lightest
      100: "#F5F3F0",  // Light surface
      200: "#E8E5E0",
      300: "#DBCCC0",
      400: "#B8A099",  // Muted text
      500: "#8B7355",
      600: "#6D5A49",  // Body text
      700: "#4A3F37",
      800: "#2A2A2A",  // Muted surface
      900: "#1F1F1F",  // Dark base
      950: "#0A0A0A",
    },
    
    // Semantic colors - success, warning, error, info
    semantic: {
      success: {
        light: "#dcfce7",
        DEFAULT: "#22c55e",
        dark: "#15803d",
      },
      warning: {
        light: "#fef9c3",
        DEFAULT: "#eab308",
        dark: "#a16207",
      },
      error: {
        light: "#fee2e2",
        DEFAULT: "#ef4444",
        dark: "#b91c1c",
      },
      info: {
        light: "#e0f2fe",
        DEFAULT: "#0ea5e9",
        dark: "#0369a1",
      },
    },
    
    // Accent colors - for special highlights
    accent: {
      orange: "#f97316",
      pink: "#ec4899",
      teal: "#14b8a6",
      cyan: "#06b6d4",
    },
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // DARK MODE COLORS
  // ═════════════════════════════════════════════════════════════════════════════
  
  darkMode: {
    // Override specific colors for dark mode
    background: "#1F1F1F",
    surface: "#1F1F1F",
    surfaceElevated: "#2A2A2A",
    text: "#F5F3F0",
    textMuted: "#8A8A8A",
    border: "#5A5A5A",
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // TYPOGRAPHY
  // ═════════════════════════════════════════════════════════════════════════════
  
  typography: {
    // Font family - uses system fonts by default
    // For custom fonts, add @import to your CSS and specify here
    fontFamily: {
      sans: [
        'Inter',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        'Segoe UI',
        'sans-serif',
      ],
      heading: [
        'Montserrat',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        'Segoe UI',
        'sans-serif',
      ],
      serif: [
        'Georgia',
        'Cambria',
        'Times New Roman',
        'serif',
      ],
      mono: [
        'JetBrains Mono',
        'Fira Code',
        'Monaco',
        'Consolas',
        'monospace',
      ],
    },
    
    // Base font sizes
    fontSize: {
      xs: '0.75rem',     // 12px
      sm: '0.875rem',    // 14px
      base: '1rem',      // 16px
      lg: '1.125rem',    // 18px
      xl: '1.25rem',     // 20px
      '2xl': '1.5rem',   // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem',  // 36px
      '5xl': '3rem',     // 48px
      '6xl': '3.75rem',  // 60px
    },
    
    // Font weights
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    
    // Line heights
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // SPACING & LAYOUT
  // ═════════════════════════════════════════════════════════════════════════════
  
  layout: {
    // Container max widths
    container: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    
    // Border radius scale
    borderRadius: {
      none: '0',
      sm: '0.125rem',
      DEFAULT: '0.25rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
      '2xl': '1rem',
      '3xl': '1.5rem',
      full: '9999px',
    },
    
    // Shadow scale
    shadow: {
      sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    },
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // ANIMATION SETTINGS
  // ═════════════════════════════════════════════════════════════════════════════
  
  animation: {
    // Enable/disable animations
    enabled: true,
    
    // Reduce motion for accessibility
    respectPrefersReducedMotion: true,
    
    // Default durations
    duration: {
      fast: '150ms',
      normal: '250ms',
      slow: '350ms',
    },
    
    // Default easing
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // COMPONENT-SPECIFIC STYLING
  // ═════════════════════════════════════════════════════════════════════════════
  
  components: {
    // Button styling
    button: {
      borderRadius: '0.5rem', // lg
      fontWeight: 500,
      // Primary button uses primary-500
      // Secondary button uses secondary-500
    },
    
    // Card styling
    card: {
      borderRadius: '1rem', // 2xl
      shadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      padding: '1.5rem',
    },
    
    // Input styling
    input: {
      borderRadius: '0.5rem',
      borderWidth: '1px',
    },
    
    // Navigation styling
    navbar: {
      height: '4rem',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropBlur: true,
    },
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // FEATURE TOGGLES
  // ═════════════════════════════════════════════════════════════════════════════
  
  features: {
    // Enable dark mode toggle
    darkMode: true,
    
    // Default theme (light/dark/system)
    defaultTheme: 'light',
    
    // Enable smooth scrolling
    smoothScroll: true,
    
    // Enable animations
    animations: true,
    
    // Enable blur effects (disable for better performance)
    glassmorphism: true,
  },
  
} as const;

// Type export for TypeScript support
export type ThemeConfig = typeof THEME_CONFIG;

/**
 * Generate CSS custom properties from theme config
 * This is used by the apply-template script to generate CSS variables
 */
export function generateCSSVariables(theme: ThemeConfig): string {
  const cssVars: string[] = [];
  
  // Primary colors
  Object.entries(theme.colors.primary).forEach(([key, value]) => {
    cssVars.push(`  --primary-${key}: ${value};`);
  });
  
  // Secondary colors
  Object.entries(theme.colors.secondary).forEach(([key, value]) => {
    cssVars.push(`  --secondary-${key}: ${value};`);
  });
  
  // Neutral colors
  Object.entries(theme.colors.neutral).forEach(([key, value]) => {
    cssVars.push(`  --neutral-${key}: ${value};`);
  });
  
  // Semantic colors
  Object.entries(theme.colors.semantic).forEach(([key, value]) => {
    if (typeof value === 'object') {
      Object.entries(value).forEach(([subKey, subValue]) => {
        if (subKey === 'DEFAULT') {
          cssVars.push(`  --${key}: ${subValue};`);
        } else {
          cssVars.push(`  --${key}-${subKey}: ${subValue};`);
        }
      });
    }
  });
  
  // Border radius
  Object.entries(theme.layout.borderRadius).forEach(([key, value]) => {
    cssVars.push(`  --radius-${key}: ${value};`);
  });
  
  return `:root {\n${cssVars.join('\n')}\n}`;
}

export default THEME_CONFIG;
