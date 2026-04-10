/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * PRODUCT CATEGORIES CONFIGURATION
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Define your product categories and subcategories here.
 * This drives the main navigation and shop filtering.
 * 
 * After making changes, run: pnpm apply-template
 */

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string; // Emoji or icon name
  subCategories: SubCategory[];
  /** SEO-specific content for this category */
  seo?: {
    title: string;
    description: string;
    keywords: string;
  };
  /** Hero image for category page */
  heroImage?: string;
  /** Whether to show this category in main navigation */
  showInNav: boolean;
  /** Sort order (lower = first) */
  sortOrder: number;
}

export const CATEGORIES_CONFIG: Category[] = [
  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 1: MEN'S LEATHER JACKETS
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "mens-leather-jackets",
    name: "Men's Leather Jackets",
    slug: "mens-leather-jackets",
    description: "Premium full-grain leather jackets crafted for style and durability",
    icon: "🧥",
    showInNav: true,
    sortOrder: 1,
    seo: {
      title: "Men's Leather Jackets | Premium Custom Motorcycle Apparel | MotoGrip Gear",
      description: "Handcrafted men's leather jackets with 3D customization. Full-grain cowhide, YKK zippers, premium quality. Customize your jacket in 3D before ordering.",
      keywords: "leather motorcycle jacket men, custom biker jacket, premium leather apparel, full-grain cowhide jacket, handstitched leather",
    },
    subCategories: [
      { id: "biker-jackets", name: "Biker Jackets", slug: "biker-jackets", description: "Classic motorcycle biker styling" },
      { id: "bomber-jackets", name: "Bomber Jackets", slug: "bomber-jackets", description: "Fashion-forward bomber styles" },
      { id: "cafe-jackets", name: "Café Racer Jackets", slug: "cafe-jackets", description: "Vintage café racer styles" },
      { id: "hooded-jackets", name: "Hooded Jackets", slug: "hooded-jackets", description: "Leather jackets with hoods" },
      { id: "suede-jackets", name: "Suede Jackets", slug: "suede-jackets", description: "Premium suede options" },
    ],
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 2: MEN'S LEATHER VESTS
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "mens-leather-vests",
    name: "Men's Leather Vests",
    slug: "mens-leather-vests",
    description: "Classic and contemporary leather vests for riders",
    icon: "🦺",
    showInNav: true,
    sortOrder: 2,
    seo: {
      title: "Men's Leather Vests | Premium Motorcycle Vests | MotoGrip Gear",
      description: "Handcrafted men's leather vests. Classic motorcycle vests with custom 3D visualization. Full-grain leather, premium hardware.",
      keywords: "leather motorcycle vest, custom biker vest, men's leather vest, premium motorcycle apparel",
    },
    subCategories: [
      { id: "classic-vests", name: "Classic Vests", slug: "classic-vests", description: "Traditional motorcycle vests" },
      { id: "sleeveless", name: "Sleeveless Designs", slug: "sleeveless", description: "Sleeveless leather styles" },
      { id: "patch-vests", name: "Patch Vests", slug: "patch-vests", description: "Vests with patch pockets" },
      { id: "customizable-vests", name: "Customizable Vests", slug: "customizable-vests", description: "Fully customizable options" },
    ],
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 3: WOMEN'S LEATHER JACKETS
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "womens-leather-jackets",
    name: "Women's Leather Jackets",
    slug: "womens-leather-jackets",
    description: "Stylish and fitted leather jackets designed for women riders",
    icon: "👩‍🦰",
    showInNav: true,
    sortOrder: 3,
    seo: {
      title: "Women's Leather Jackets | Premium Motorcycle Apparel | MotoGrip Gear",
      description: "Handcrafted women's leather jackets with custom 3D visualization. Full-grain leather, tailored fit, premium styling for women riders.",
      keywords: "women's leather motorcycle jacket, female biker jacket, women's leather apparel, tailored leather jacket",
    },
    subCategories: [
      { id: "womens-biker", name: "Biker Jackets", slug: "womens-biker", description: "Women's biker styling" },
      { id: "womens-bomber", name: "Bomber Jackets", slug: "womens-bomber", description: "Women's bomber styles" },
      { id: "womens-hooded", name: "Hooded Jackets", slug: "womens-hooded", description: "Women's hooded options" },
      { id: "womens-suede", name: "Suede Jackets", slug: "womens-suede", description: "Women's suede collection" },
      { id: "womens-tailored", name: "Tailored Fit", slug: "womens-tailored", description: "Tailored women's jackets" },
    ],
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 4: WOMEN'S LEATHER VESTS
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "womens-leather-vests",
    name: "Women's Leather Vests",
    slug: "womens-leather-vests",
    description: "Fitted and stylish leather vests for women riders",
    icon: "👗",
    showInNav: true,
    sortOrder: 4,
    seo: {
      title: "Women's Leather Vests | Premium Motorcycle Vests | MotoGrip Gear",
      description: "Handcrafted women's leather vests. Custom-fit vests with 3D visualization. Full-grain leather, tailored for women.",
      keywords: "women's leather vest, female motorcycle vest, custom women's vest, tailored leather apparel",
    },
    subCategories: [
      { id: "womens-classic", name: "Classic Vests", slug: "womens-classic", description: "Women's classic motorcycle vests" },
      { id: "womens-tailored", name: "Tailored Fit", slug: "womens-tailored", description: "Tailored women's vests" },
      { id: "womens-fringed", name: "Fringed Vests", slug: "womens-fringed", description: "Fringed leather vests" },
      { id: "womens-patch", name: "Patch Vests", slug: "womens-patch", description: "Vests with patch details" },
    ],
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 5: KIDS LEATHER APPAREL
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "kids-leather-apparel",
    name: "Kids Leather Apparel",
    slug: "kids-leather-apparel",
    description: "Premium leather jackets and apparel designed for young riders",
    icon: "👶",
    showInNav: true,
    sortOrder: 5,
    seo: {
      title: "Kids Leather Jackets | Premium Children's Motorcycle Apparel | MotoGrip Gear",
      description: "High-quality kids' leather jackets. Premium full-grain leather crafted for children. Safe, stylish, and durable.",
      keywords: "kids leather jacket, children's motorcycle apparel, youth leather gear, custom kids jackets",
    },
    subCategories: [
      { id: "kids-jackets", name: "Kids Jackets", slug: "kids-jackets", description: "Leather jackets for children" },
      { id: "kids-vests", name: "Kids Vests", slug: "kids-vests", description: "Leather vests for kids" },
      { id: "kids-accessories", name: "Accessories", slug: "kids-accessories", description: "Gloves, belts, and accessories" },
    ],
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 6: CHAPS & PANTS
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "chaps-pants",
    name: "Chaps & Pants",
    slug: "chaps-pants",
    description: "Premium leather chaps and pants for motorcycle riders",
    icon: "👖",
    showInNav: true,
    sortOrder: 6,
    seo: {
      title: "Leather Chaps & Pants | Premium Motorcycle Apparel | MotoGrip Gear",
      description: "Handcrafted leather chaps and motorcycle pants. Full-grain leather, custom fit, professional quality.",
      keywords: "leather motorcycle chaps, motorcycle pants, leather chaps, custom motorcycle bottoms",
    },
    subCategories: [
      { id: "classic-chaps", name: "Classic Chaps", slug: "classic-chaps", description: "Traditional motorcycle chaps" },
      { id: "fringe-chaps", name: "Fringe Chaps", slug: "fringe-chaps", description: "Fringed leather chaps" },
      { id: "leather-pants", name: "Leather Pants", slug: "leather-pants", description: "Full leather motorcycle pants" },
      { id: "cordura-pants", name: "Cordura Pants", slug: "cordura-pants", description: "Durable Cordura options" },
    ],
  },
  
  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 7: LIMITED EDITION & FASHION SERIES
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "limited-edition",
    name: "Limited Edition / Fashion Series",
    slug: "limited-edition",
    description: "Exclusive limited edition and premium fashion collection pieces",
    icon: "✨",
    showInNav: true,
    sortOrder: 7,
    seo: {
      title: "Limited Edition Leather Jackets | Premium Fashion Series | MotoGrip Gear",
      description: "Exclusive limited edition leather jackets. Premium hair-on cow leather, factory custom collection, hunt club collection. Unique pieces.",
      keywords: "limited edition leather jacket, exclusive motorcycle apparel, hair-on cow leather, fashion series, collectible jackets",
    },
    subCategories: [
      { id: "factory-custom", name: "Factory Custom Collection", slug: "factory-custom", description: "Exclusive factory custom designs" },
      { id: "hunt-club", name: "Hunt Club Collection", slug: "hunt-club", description: "Premium hunt club series" },
      { id: "finish-line", name: "Finish Line Collection", slug: "finish-line", description: "Finish line exclusive pieces" },
      { id: "hair-on-leather", name: "Hair-On Leather", slug: "hair-on-leather", description: "Premium hair-on cow leather" },
    ],
  },

  // ═════════════════════════════════════════════════════════════════════════════
  // CATEGORY 8: BAGS & ACCESSORIES
  // ═════════════════════════════════════════════════════════════════════════════
  {
    id: "bags-accessories",
    name: "Bags & Accessories",
    slug: "bags-accessories",
    description: "Premium leather bags and complementary motorcycle accessories",
    icon: "🎒",
    showInNav: true,
    sortOrder: 8,
    seo: {
      title: "Leather Bags & Accessories | Premium Motorcycle Gear | MotoGrip Gear",
      description: "Premium leather bags and motorcycle accessories. Custom leather bags, belts, gloves, and gear.",
      keywords: "leather motorcycle bag, motorcycle accessories, leather gloves, custom leather belt, motorcycle gear accessories",
    },
    subCategories: [
      { id: "leather-bags", name: "Leather Bags", slug: "leather-bags", description: "Premium leather bags" },
      { id: "leather-belts", name: "Leather Belts", slug: "leather-belts", description: "Premium leather belts" },
      { id: "leather-gloves", name: "Leather Gloves", slug: "leather-gloves", description: "Riding gloves and mittens" },
      { id: "patches-pins", name: "Patches & Pins", slug: "patches-pins", description: "Custom patches and pins" },
    ],
  },

  // ═════════════════════════════════════════════════════════════════════════════
  // ADD NEW CATEGORIES HERE
  // ═════════════════════════════════════════════════════════════════════════════
  // Example:
  // {
  //   id: "workwear",
  //   name: "Workwear",
  //   slug: "workwear", 
  //   description: "Industrial workwear and safety apparel",
  //   icon: "🔨",
  //   showInNav: true,
  //   sortOrder: 8,
  //   seo: {
  //     title: "...",
  //     description: "...",
  //     keywords: "...",
  //   },
  //   subCategories: [...],
  // },
];

// ═══════════════════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS (Do not modify below this line)
// ═══════════════════════════════════════════════════════════════════════════════

/** Get category by slug */
export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES_CONFIG.find((cat) => cat.slug === slug);
}

/** Get subcategory by slug */
export function getSubCategoryBySlug(categorySlug: string, subCategorySlug: string): SubCategory | undefined {
  const category = getCategoryBySlug(categorySlug);
  return category?.subCategories.find((sub) => sub.slug === subCategorySlug);
}

/** Get all subcategories flattened (for search/filtering) */
export function getAllSubCategories(): (SubCategory & { categoryId: string; categoryName: string })[] {
  return CATEGORIES_CONFIG.flatMap((cat) =>
    cat.subCategories.map((sub) => ({
      ...sub,
      categoryId: cat.id,
      categoryName: cat.name,
    }))
  );
}

/** Get navigation categories (showInNav = true, sorted) */
export function getNavCategories(): Category[] {
  return CATEGORIES_CONFIG
    .filter((cat) => cat.showInNav)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

/** Get SEO content for a category */
export function getCategorySEO(slug: string): Category['seo'] | undefined {
  return getCategoryBySlug(slug)?.seo;
}

export default CATEGORIES_CONFIG;
