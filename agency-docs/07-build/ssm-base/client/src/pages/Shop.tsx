import { useState, useCallback, useMemo } from "react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import { PageWrapper } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Star,
  Heart,
  Filter,
  ChevronDown,
  X,
  Zap,
  Search,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Product {
  id: number;
  slug: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  isCustomizable: boolean;
  inStock: boolean;
}

// ─── Mock Product Data ───────────────────────────────────────────────────────

const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: "classic-biker-jacket-black",
    name: "Classic Black Biker Jacket",
    price: 150,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&q=80",
    category: "Men's Jackets",
    rating: 4.8,
    reviews: 24,
    colors: ["Black", "Cognac", "Burgundy"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    isCustomizable: true,
    inStock: true,
  },
  {
    id: 2,
    slug: "cafe-racer-cognac",
    name: "Café Racer Jacket - Cognac",
    price: 165,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1520975867468-30ee46944d59?w=600&h=750&q=80",
    category: "Men's Jackets",
    rating: 4.9,
    reviews: 18,
    colors: ["Cognac", "Black", "Dark Brown"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isCustomizable: true,
    inStock: true,
  },
  {
    id: 3,
    slug: "womens-suede-jacket-burgundy",
    name: "Women's Suede Jacket",
    price: 175,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=600&h=750&q=80",
    category: "Women's Jackets",
    rating: 5.0,
    reviews: 12,
    colors: ["Deep Burgundy", "Tan", "Navy"],
    sizes: ["XS", "S", "M", "L", "XL"],
    isCustomizable: true,
    inStock: true,
  },
  {
    id: 4,
    slug: "leather-vest-full-grain",
    name: "Full-Grain Leather Vest",
    price: 125,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1609566283518-88b32f4f86c0?w=600&h=750&q=80",
    category: "Vests & Chaps",
    rating: 4.7,
    reviews: 15,
    colors: ["Black", "Dark Brown", "Oxblood"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    isCustomizable: true,
    inStock: true,
  },
  {
    id: 5,
    slug: "kids-leather-vest",
    name: "Kids Leather Vest",
    price: 75,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1595538480135-9e4e23d99e2f?w=600&h=750&q=80",
    category: "Kids Gear",
    rating: 4.8,
    reviews: 8,
    colors: ["Black", "Brown"],
    sizes: ["XS", "S", "M"],
    isCustomizable: false,
    inStock: true,
  },
  {
    id: 6,
    slug: "premium-leather-chaps",
    name: "Premium Leather Chaps",
    price: 195,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&h=750&q=80",
    category: "Vests & Chaps",
    rating: 4.9,
    reviews: 11,
    colors: ["Black", "Cognac"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isCustomizable: true,
    inStock: true,
  },
  {
    id: 7,
    slug: "limited-edition-red-jacket",
    name: "Limited Edition Oxblood Jacket",
    price: 225,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1562821887-66f7dd65dd57?w=600&h=750&q=80",
    category: "Limited Edition",
    rating: 5.0,
    reviews: 6,
    colors: ["Oxblood Red"],
    sizes: ["XS", "S", "M", "L", "XL"],
    isCustomizable: false,
    inStock: true,
  },
  {
    id: 8,
    slug: "leather-messenger-bag",
    name: "Leather Messenger Bag",
    price: 85,
    currency: "GBP",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&q=80",
    category: "Bags & Accessories",
    rating: 4.6,
    reviews: 14,
    colors: ["Black", "Cognac", "Brown"],
    sizes: ["One Size"],
    isCustomizable: false,
    inStock: true,
  },
];

const CATEGORIES = [
  "All Products",
  "Men's Jackets",
  "Women's Jackets",
  "Kids Gear",
  "Vests & Chaps",
  "Limited Edition",
  "Bags & Accessories",
];

const PRICE_RANGES = [
  { label: "Under £100", min: 0, max: 100 },
  { label: "£100 — £200", min: 100, max: 200 },
  { label: "£200 — £350", min: 200, max: 350 },
  { label: "£350+", min: 350, max: 999 },
];

const COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "Dark Brown", hex: "#5C4033" },
  { name: "Cognac", hex: "#B8860B" },
  { name: "Oxblood Red", hex: "#800020" },
  { name: "Tan", hex: "#D2B48C" },
  { name: "Navy", hex: "#000080" },
];

const MATERIALS = [
  "Full-Grain Cowhide",
  "Top-Grain Leather",
  "Suede",
  "Nubuck",
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

// ─── Product Card Component ───────────────────────────────────────────────────

function ProductCard({ product }: { product: Product }) {
  const [wishlist, setWishlist] = useState(false);

  return (
    <div className="group relative">
      <article className="flex flex-col h-full bg-slate-800 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
        {/* Image */}
        <div className="relative w-full aspect-[4/5] overflow-hidden bg-slate-700">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {product.isCustomizable && (
            <Badge className="absolute top-3 left-3 bg-red-600 text-white">
              <Zap className="w-3 h-3 mr-1" /> Customizable
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4 gap-3">
          {/* Category */}
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
            {product.category}
          </p>

          {/* Name */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-bold text-sm text-white group-hover:text-orange-500 transition-colors cursor-pointer">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-3 h-3",
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-slate-600"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-slate-400">({product.reviews})</span>
          </div>

          {/* Price */}
          <p className="text-lg font-bold text-white mt-auto">
            £{product.price} GBP
          </p>

          {/* Actions */}
          <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-slate-700">
            <Link href={`/products/${product.slug}`} className="w-full">
              <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white h-9 text-sm">
                View Details
              </Button>
            </Link>
            <Link href={`/customize?product=${product.id}`} className="w-full">
              <Button
                variant="outline"
                className="w-full border-orange-600 text-orange-600 hover:bg-orange-600/10 h-9 text-sm"
              >
                Customize
              </Button>
            </Link>
          </div>

          {/* Wishlist */}
          <button
            onClick={() => setWishlist(!wishlist)}
            className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 transition-colors"
          >
            <Heart
              className={cn(
                "w-5 h-5",
                wishlist
                  ? "fill-red-500 text-red-500"
                  : "text-slate-300"
              )}
            />
          </button>
        </div>
      </article>
    </div>
  );
}

// ─── Shop Page ───────────────────────────────────────────────────────────────

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [showFilters, setShowFilters] = useState(false);

  // Filter products
  const filtered = useMemo(() => {
    let results = PRODUCTS;

    // Category
    if (selectedCategory !== "All Products") {
      results = results.filter(p => p.category === selectedCategory);
    }

    // Price range
    if (selectedPriceRange) {
      const range = PRICE_RANGES.find(r => r.label === selectedPriceRange);
      if (range) {
        results = results.filter(p => p.price >= range.min && p.price <= range.max);
      }
    }

    // Colors
    if (selectedColors.length > 0) {
      results = results.filter(p =>
        selectedColors.some(c => p.colors.includes(c))
      );
    }

    // Sizes
    if (selectedSizes.length > 0) {
      results = results.filter(p =>
        selectedSizes.some(s => p.sizes.includes(s))
      );
    }

    return results;
  }, [selectedCategory, selectedPriceRange, selectedColors, selectedSizes]);

  // Sort products
  const sorted = useMemo(() => {
    const copy = [...filtered];
    switch (sortBy) {
      case "price-low":
        return copy.sort((a, b) => a.price - b.price);
      case "price-high":
        return copy.sort((a, b) => b.price - a.price);
      case "newest":
        return copy.reverse();
      case "popular":
        return copy.sort((a, b) => b.reviews - a.reviews);
      default:
        return copy;
    }
  }, [filtered, sortBy]);

  const activeFilters = [
    selectedCategory !== "All Products" ? selectedCategory : null,
    selectedPriceRange,
    ...selectedColors,
    ...selectedMaterials,
    ...selectedSizes,
  ].filter(Boolean);

  return (
    <PageWrapper>
      <SEOHead
        title="Leather Motorcycle Jackets & Apparel | MotoGrip Gear"
        description="Browse 400+ leather motorcycle jackets, vests, chaps, and custom gear. Shop men's, women's, and kids' apparel. Filter by size, color, material. Free US shipping."
        keywords="motorcycle jacket shop, leather apparel store, custom motorcycle gear, biker vest, leather chaps, women's biker jacket, kids motorcycle gear"
        canonical="/shop/"
        ogImage="https://motogripgear.com/images/og/shop-og.webp"
        ogType="website"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Shop", item: "/shop/" },
        ]}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-12 md:py-16 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Our Collection
            </h1>
            <p className="text-slate-300 text-lg">
              Premium leather apparel for every rider. Browse 400+ products, or{" "}
              <Link href="/customize" className="text-orange-500 hover:text-orange-400 font-semibold">
                customize your perfect jacket in 3D
              </Link>
              . Free shipping on all orders over £150.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-4 flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg text-sm font-medium hover:bg-slate-600"
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="flex-1 px-3 py-2 bg-slate-700 text-white rounded-lg text-sm border border-slate-600 focus:border-orange-500"
          >
            <option value="relevance">Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
            <option value="popular">Popular</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Sidebar Filters - Desktop */}
          <div className={cn(
            "lg:col-span-1",
            "hidden md:block"
          )}>
            <div className="sticky top-20 space-y-6 bg-slate-800 p-4 rounded-lg border border-slate-700">
              {/* Category Filter */}
              <div>
                <h3 className="font-bold text-white text-sm mb-3 uppercase tracking-wide">
                  Category
                </h3>
                <div className="space-y-2">
                  {CATEGORIES.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="w-4 h-4 rounded border-slate-600"
                      />
                      <span className="text-sm text-slate-300">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h3 className="font-bold text-white text-sm mb-3 uppercase tracking-wide">
                  Price Range
                </h3>
                <div className="space-y-2">
                  {PRICE_RANGES.map(range => (
                    <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        checked={selectedPriceRange === range.label}
                        onChange={() => setSelectedPriceRange(range.label)}
                        className="w-4 h-4 rounded border-slate-600"
                      />
                      <span className="text-sm text-slate-300">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h3 className="font-bold text-white text-sm mb-3 uppercase tracking-wide">
                  Color
                </h3>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(color => (
                    <button
                      key={color.name}
                      onClick={() =>
                        setSelectedColors(prev =>
                          prev.includes(color.name)
                            ? prev.filter(c => c !== color.name)
                            : [...prev, color.name]
                        )
                      }
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all",
                        selectedColors.includes(color.name)
                          ? "border-orange-500 scale-110"
                          : "border-slate-600"
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div>
                <h3 className="font-bold text-white text-sm mb-3 uppercase tracking-wide">
                  Size
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map(size => (
                    <button
                      key={size}
                      onClick={() =>
                        setSelectedSizes(prev =>
                          prev.includes(size)
                            ? prev.filter(s => s !== size)
                            : [...prev, size]
                        )
                      }
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-medium transition-all border",
                        selectedSizes.includes(size)
                          ? "bg-orange-600 text-white border-orange-600"
                          : "bg-slate-700 text-slate-300 border-slate-600 hover:border-slate-500"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {activeFilters.length > 0 && (
                <button
                  onClick={() => {
                    setSelectedCategory("All Products");
                    setSelectedPriceRange(null);
                    setSelectedColors([]);
                    setSelectedMaterials([]);
                    setSelectedSizes([]);
                  }}
                  className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="fixed inset-0 z-40 md:hidden bg-black/50">
              <div className="absolute left-0 top-0 bottom-0 w-80 bg-slate-800 overflow-y-auto">
                <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                  <h2 className="font-bold text-white">Filters</h2>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-1 hover:bg-slate-700 rounded"
                  >
                    <X className="w-5 h-5 text-slate-300" />
                  </button>
                </div>
                <div className="p-4 space-y-6">
                  {/* Category */}
                  <div>
                    <h3 className="font-bold text-white text-sm mb-3 uppercase">Category</h3>
                    <div className="space-y-2">
                      {CATEGORIES.map(cat => (
                        <label key={cat} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            checked={selectedCategory === cat}
                            onChange={() => setSelectedCategory(cat)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm text-slate-300">{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <h3 className="font-bold text-white text-sm mb-3 uppercase">Price</h3>
                    <div className="space-y-2">
                      {PRICE_RANGES.map(range => (
                        <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="price"
                            checked={selectedPriceRange === range.label}
                            onChange={() => setSelectedPriceRange(range.label)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm text-slate-300">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Clear */}
                  {activeFilters.length > 0 && (
                    <button
                      onClick={() => {
                        setSelectedCategory("All Products");
                        setSelectedPriceRange(null);
                        setSelectedColors([]);
                        setShowFilters(false);
                      }}
                      className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg text-sm font-medium"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Results Info & Sort */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div className="text-sm text-slate-400">
                Showing <span className="font-bold text-white">{sorted.length}</span> of{" "}
                <span className="font-bold text-white">{PRODUCTS.length}</span> products
              </div>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="hidden sm:block px-4 py-2 bg-slate-700 text-white rounded-lg text-sm border border-slate-600 focus:border-orange-500"
              >
                <option value="relevance">Sort by Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
                <option value="popular">Popular</option>
              </select>
            </div>

            {/* Active Filters Display */}
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-slate-700">
                {activeFilters.map(filter => (
                  <Badge key={filter} className="bg-slate-700 text-slate-200 pr-1 flex items-center gap-1">
                    {filter}
                    <button
                      onClick={() => {
                        if (filter === selectedCategory) setSelectedCategory("All Products");
                        else if (filter === selectedPriceRange) setSelectedPriceRange(null);
                        else if (selectedColors.includes(filter)) setSelectedColors(prev => prev.filter(c => c !== filter));
                        else if (selectedSizes.includes(filter)) setSelectedSizes(prev => prev.filter(s => s !== filter));
                      }}
                      className="ml-1 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <button
                  onClick={() => {
                    setSelectedCategory("All Products");
                    setSelectedPriceRange(null);
                    setSelectedColors([]);
                    setSelectedMaterials([]);
                    setSelectedSizes([]);
                  }}
                  className="text-xs text-orange-500 hover:text-orange-400 font-semibold"
                >
                  Clear All
                </button>
              </div>
            )}

            {sorted.length === 0 ? (
              <div className="py-16 text-center">
                <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  No products match your filters
                </h3>
                <p className="text-slate-400 mb-6">
                  Try adjusting your filters or browse all products.
                </p>
                <Button
                  onClick={() => {
                    setSelectedCategory("All Products");
                    setSelectedPriceRange(null);
                    setSelectedColors([]);
                  }}
                  className="bg-orange-600 hover:bg-orange-700"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sorted.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-12 flex flex-col items-center gap-6">
                  <Button
                    variant="outline"
                    className="border-orange-600 text-orange-600 hover:bg-orange-600/10"
                  >
                    Load More Products <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <p className="text-sm text-slate-400">
                    Showing all {sorted.length} products
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
