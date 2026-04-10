/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * BRAND CONFIGURATION - CUSTOMIZE THIS FOR YOUR NEW PROJECT
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * This is the main configuration file for your new apparel manufacturing website.
 * Change these values to customize the site for your brand.
 * 
 * After making changes, run: pnpm apply-template
 */

export const BRAND_CONFIG = {
  // ═════════════════════════════════════════════════════════════════════════════
  // SITE IDENTITY
  // ═════════════════════════════════════════════════════════════════════════════
  
  /** Your company/brand name - appears in header, footer, emails */
  siteName: "MotoGrip Gear",

  /** Short tagline for SEO and hero sections */
  tagline: "The only motorcycle leather store where you can customize your jacket in 3D",

  /** Full legal company name */
  legalName: "MotoGrip Gear Ltd.",

  /** Company registration number (optional) */
  registrationNumber: "",

  /** Year company was established (for "Since XXXX" displays) */
  establishedYear: 2011,

  /** Site URL (without trailing slash) */
  siteUrl: "https://motogripgear.com",

  /** Support email address */
  supportEmail: "info@motogripgear.com",

  /** Sales/inquiries email */
  salesEmail: "info@motogripgear.com",

  /** Primary contact phone (with country code) */
  phone: "+1-PLACEHOLDER",

  /** WhatsApp number (if different from phone) */
  whatsappNumber: "+1-PLACEHOLDER",
  
  // ═════════════════════════════════════════════════════════════════════════════
  // BUSINESS DETAILS
  // ═════════════════════════════════════════════════════════════════════════════
  
  /** Primary business location city/country */
  location: "Sialkot, Pakistan",

  /** Full address (multi-line supported with \n) */
  fullAddress: "Sialkot, Punjab\nPakistan",

  /** Primary export markets (for GEO targeting) */
  targetMarkets: ["USA", "UK", "EU"],

  /** Industries you serve */
  industries: [
    "Motorcycle Apparel",
    "Leather Goods",
    "Premium Customization",
    "Direct-to-Consumer",
  ],
  
  // ═════════════════════════════════════════════════════════════════════════════
  // SOCIAL MEDIA & EXTERNAL LINKS
  // ═════════════════════════════════════════════════════════════════════════════
  
  social: {
    instagram: "https://instagram.com/motogripgear",
    facebook: "https://facebook.com/motogripgear",
    linkedin: "",
    twitter: "",
    youtube: "",
    tiktok: "",
  },

  /** External portfolio/catalog links */
  externalLinks: {
    alibaba: "",
    madeInChina: "",
    globalsources: "",
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // CERTIFICATIONS & CREDENTIALS
  // ═════════════════════════════════════════════════════════════════════════════
  
  certifications: [
    { name: "Premium Leather Sourcing", icon: "shield" },
    { name: "Hand-Crafted Quality", icon: "hand" },
    { name: "Global Shipping", icon: "globe" },
  ],
  
  // ═════════════════════════════════════════════════════════════════════════════
  // DEFAULT SEO METADATA
  // ═════════════════════════════════════════════════════════════════════════════
  
  seo: {
    /** Default page title template: {pageTitle} | {siteName} */
    titleTemplate: "{pageTitle} | MotoGrip Gear",

    /** Default meta description */
    defaultDescription: "Premium motorcycle leather apparel with 3D customization. Premium leather jackets, vests, chaps for men, women and kids. Made in Pakistan since 2011.",

    /** Default keywords */
    defaultKeywords: "leather motorcycle jacket, custom motorcycle gear, premium leather apparel, motorcycle vests, 3D customizable jackets",

    /** Open Graph default image (1200x630 recommended) */
    ogImage: "/images/og-default.jpg",

    /** Twitter handle */
    twitterHandle: "@motogripgear",
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // HOME PAGE HERO CONTENT
  // ═════════════════════════════════════════════════════════════════════════════
  
  hero: {
    headline: "Premium Motorcycle Leather Apparel",
    subheadline: "Design Your Dream Jacket in 3D. Premium full-grain leather with custom 3D visualization technology.",
    ctaPrimary: { text: "Customize Now", link: "/customize" },
    ctaSecondary: { text: "Shop All", link: "/shop" },
  },

  // ═════════════════════════════════════════════════════════════════════════════
  // COMPANY STATS (for homepage and about page)
  // ═════════════════════════════════════════════════════════════════════════════

  stats: [
    { value: 13, suffix: "+", label: "Years of Heritage" },
    { value: 400, suffix: "+", label: "Products" },
    { value: 6, suffix: "+", label: "Countries Served" },
    { value: 100, suffix: "%", label: "Leather Crafted" },
  ],
  
  // ═════════════════════════════════════════════════════════════════════════════
  // FEATURES/SERVICES (for homepage bento grid)
  // ═════════════════════════════════════════════════════════════════════════════
  
  features: [
    {
      title: "Premium Full-Grain Leather",
      description: "Ethically sourced full-grain cowhide with YKK zippers and hand-stitched details. Each jacket tells a story of craftsmanship.",
      icon: "leather",
    },
    {
      title: "3D Customization",
      description: "Visualize your perfect jacket before ordering. Custom colors, patches, hardware, and personalization with immersive 3D previews.",
      icon: "cube",
    },
    {
      title: "Global Heritage",
      description: "Trusted by riders in USA, UK, and EU for over a decade. Proven quality meets modern e-commerce innovation.",
      icon: "globe",
    },
  ],
  
  // ═════════════════════════════════════════════════════════════════════════════
  // TESTIMONIALS
  // ═════════════════════════════════════════════════════════════════════════════
  
  testimonials: [
    {
      name: "Marcus Johnson",
      title: "Founder, UrbanThread Co.",
      country: "🇺🇸",
      countryName: "USA",
      rating: 5,
      text: "Our manufacturing partner for 3 years. The quality is consistently exceptional, and their team is incredibly responsive. They've helped us scale from 500 to 10,000 units per month.",
    },
    {
      name: "Sophie Laurent",
      title: "Creative Director, Rue Noire",
      country: "🇫🇷", 
      countryName: "France",
      rating: 5,
      text: "We've worked with manufacturers across Asia, but this team stands apart. Their attention to detail, premium fabric sourcing, and on-time delivery make them our exclusive partner.",
    },
    {
      name: "James Chen",
      title: "CEO, Pacific Street",
      country: "🇦🇺",
      countryName: "Australia", 
      rating: 5,
      text: "The private label service is world-class. From custom woven labels to branded packaging, every detail was perfect. Our customers can't believe the quality.",
    },
  ],
  
  // ═════════════════════════════════════════════════════════════════════════════
  // MOQ & PRICING DEFAULTS
  // ═════════════════════════════════════════════════════════════════════════════
  
  pricing: {
    /** Default minimum order quantity display */
    defaultMOQ: 50,
    
    /** Sample lead time in days */
    sampleLeadTime: 7,
    
    /** Production lead time in days */
    productionLeadTime: 21,
    
    /** Currency for display */
    displayCurrency: "USD",
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // SHIPPING DEFAULTS
  // ═════════════════════════════════════════════════════════════════════════════
  
  shipping: {
    /** Default shipping from location */
    shipsFrom: "Sialkot, Pakistan",

    /** Default shipping methods offered */
    methods: ["DHL", "FedEx", "UPS", "Royal Mail"],

    /** Free shipping threshold (null if none) */
    freeShippingThreshold: null,
  },
  
} as const;

// Type export for TypeScript support
export type BrandConfig = typeof BRAND_CONFIG;
