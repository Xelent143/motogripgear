import { useState, useRef } from "react";
import { useParams, Link } from "wouter";
import { useCartStore } from "@/lib/cartStore";
import SEOHead from "@/components/SEOHead";
import { PageWrapper } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Heart,
  ShoppingCart,
  Zap,
  Truck,
  Shield,
  Award,
  CheckCircle,
  ZoomIn,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

// ─── Mock Product Data ───────────────────────────────────────────────────────

const PRODUCTS_MAP = {
  "classic-biker-jacket-black": {
    id: 1,
    name: "Classic Black Biker Jacket",
    price: 150,
    currency: "GBP",
    rating: 4.8,
    reviewCount: 24,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=600&h=750&q=80",
      "https://images.unsplash.com/photo-1520975867468-30ee46944d59?w=600&h=750&q=80",
    ],
    category: "Men's Jackets",
    material: "Full-Grain Pakistani Cowhide",
    weight: "1.8 kg",
    lining: "Cognac tan cotton",
    zippers: "YKK Premium Brass (#5)",
    hardware: "Stainless Steel Snaps & Rivets",
    collar: "Stand collar",
    fit: "Tailored modern fit",
    handStitched: true,
    breakInPeriod: "2–4 weeks",
    care: "Condition every 6–12 months",
    warranty: "Lifetime on craftsmanship",
    madeIn: "Sialkot, Pakistan",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Cognac", hex: "#B8860B" },
      { name: "Deep Burgundy", hex: "#800020" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    inStock: true,
    description: "The Classic Black Biker Jacket is a timeless icon of motorcycle culture. Crafted from premium Pakistani full-grain cowhide, this jacket combines heritage craftsmanship with modern comfort. Perfect for weekend rides, commuting, or casual wear, the classic relaxed cut makes it ideal for all rider types.",
    highlights: [
      "Premium full-grain cowhide — durable, ages beautifully, develops rich patina with time and wear",
      "Hand-stitched construction by Sialkot artisans using traditional techniques — every seam reinforced at stress points for lifetime durability",
      "YKK zippers and stainless steel hardware — premium standards that last a lifetime with smooth operation and secure fastening",
      "Customizable in 3D — design exactly what you want in our 3D configurator and see your custom design before purchasing",
    ],
    sizeChart: [
      { size: "XS", chest: "36\"", sleeve: "30\"", length: "26\"" },
      { size: "S", chest: "38\"", sleeve: "31\"", length: "27\"" },
      { size: "M", chest: "40\"", sleeve: "32\"", length: "28\"" },
      { size: "L", chest: "42\"", sleeve: "33\"", length: "29\"" },
      { size: "XL", chest: "44\"", sleeve: "34\"", length: "30\"" },
      { size: "XXL", chest: "46\"", sleeve: "35\"", length: "31\"" },
    ],
    reviews: [
      {
        rating: 5,
        title: "Perfect Fit & Premium Quality",
        author: "Marcus T.",
        date: "3 weeks ago",
        text: "This jacket exceeded my expectations. The leather quality is incredible, hand-stitching is perfect, and the fit is exactly as described. Arrived in 4 days. Worth every penny.",
        helpful: 12,
      },
      {
        rating: 5,
        title: "The 3D Customizer Changed Everything",
        author: "Sarah M.",
        date: "2 weeks ago",
        text: "I customized mine in the 3D tool before ordering. Saw exactly what I was getting. Jacket arrived, and it's perfect. Zero returns. Best online purchase.",
        helpful: 18,
      },
    ],
    relatedProducts: [2, 6, 4],
  },
};

// ─── Product Detail Page ─────────────────────────────────────────────────────

export default function ProductDetail() {
  const { slug } = useParams();
  const product = PRODUCTS_MAP[slug as keyof typeof PRODUCTS_MAP];
  const cartStore = useCartStore();

  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [expandedTab, setExpandedTab] = useState("description");
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

  if (!product) {
    return (
      <PageWrapper>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Product not found</h1>
          <Link href="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </PageWrapper>
    );
  }

  const handleAddToCart = () => {
    cartStore.addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      size: selectedSize,
      color: selectedColor,
    });
    toast.success(`Added ${quantity} to cart`);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <PageWrapper>
      <SEOHead
        title={`${product.name} | Premium Leather Jacket | MotoGrip Gear`}
        description={product.description}
        keywords={`${product.name}, leather jacket, motorcycle apparel, hand-stitched`}
        canonical={`/products/${slug}`}
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Shop", item: "/shop" },
          { name: product.category, item: `/shop?category=${product.category}` },
          { name: product.name, item: `/products/${slug}` },
        ]}
      />

      <section className="bg-slate-900 py-8 md:py-12 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Product Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div
              className="relative aspect-[4/5] bg-slate-800 rounded-lg overflow-hidden mb-4 cursor-zoom-in group"
              onMouseEnter={() => setZoomActive(true)}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[mainImageIndex]}
                alt={product.name}
                className={cn(
                  "w-full h-full object-cover transition-transform duration-200",
                  zoomActive && "scale-150"
                )}
                style={zoomActive ? {
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                } : {}}
              />
              {zoomActive && (
                <div className="absolute bottom-4 right-4 bg-slate-900/90 px-3 py-1.5 rounded text-xs text-slate-200 flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5" /> Zoom
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImageIndex(i)}
                  className={cn(
                    "w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all",
                    mainImageIndex === i
                      ? "border-orange-500"
                      : "border-slate-700 hover:border-slate-600"
                  )}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {/* Header */}
            <div className="mb-6">
              <Badge className="bg-orange-600 text-white mb-3">
                <Zap className="w-3 h-3 mr-1" /> Premium Quality
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-600"
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-400">
                  {product.rating} out of 5 ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <p className="text-4xl font-bold text-white mb-2">
                £{product.price} GBP
              </p>
              <p className="text-slate-400 text-sm mb-6">
                Free shipping on orders over £150
              </p>
            </div>

            {/* Stock Status */}
            <div className="mb-6 p-3 bg-slate-800 rounded-lg border border-slate-700 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm font-medium text-white">In Stock</p>
                <p className="text-xs text-slate-400">Ships in 2–3 business days</p>
              </div>
            </div>

            {/* Color Selector */}
            <div className="mb-6">
              <h3 className="font-bold text-white text-sm mb-3 uppercase tracking-wide">
                Color
              </h3>
              <div className="flex gap-3 flex-wrap">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={cn(
                      "w-10 h-10 rounded-full border-2 transition-all",
                      selectedColor === color.name
                        ? "border-orange-500 scale-110"
                        : "border-slate-600"
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
              <p className="text-sm text-slate-400 mt-2">
                Selected: <span className="text-white font-medium">{selectedColor}</span>
              </p>
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-white text-sm uppercase tracking-wide">
                  Size
                </h3>
                <Link href="#size-guide" className="text-xs text-orange-500 hover:text-orange-400">
                  Size Guide
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "py-2 px-3 rounded-lg text-sm font-medium transition-all border",
                      selectedSize === size
                        ? "bg-orange-600 text-white border-orange-600"
                        : "bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-600"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="font-bold text-white text-sm mb-3 uppercase tracking-wide">
                Quantity
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
                >
                  −
                </button>
                <span className="text-2xl font-bold text-white w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <Button
                onClick={handleAddToCart}
                className="bg-orange-600 hover:bg-orange-700 text-white h-12 text-base font-bold flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" /> Add to Cart
              </Button>
              <Link href={`/customize?product=${product.id}`} className="w-full">
                <Button
                  variant="outline"
                  className="w-full border-orange-600 text-orange-600 hover:bg-orange-600/10 h-12 text-base font-bold"
                >
                  Customize in 3D
                </Button>
              </Link>
            </div>

            {/* Wishlist */}
            <button
              onClick={() => setWishlist(!wishlist)}
              className="w-full py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Heart className={cn("w-5 h-5", wishlist && "fill-red-500 text-red-500")} />
              {wishlist ? "Remove from Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12 py-8 border-y border-slate-700">
          {[
            { icon: Factory, label: "Handmade in Sialkot", desc: "Master artisans" },
            { icon: Award, label: "Premium Leather", desc: "Full-grain cowhide" },
            { icon: Shield, label: "Lifetime Warranty", desc: "Craftsmanship guaranteed" },
            { icon: CheckCircle, label: "30-Day Returns", desc: "No questions asked" },
            { icon: Truck, label: "Fast Shipping", desc: "2–3 day express" },
          ].map((signal, i) => (
            <div key={i} className="text-center">
              <signal.icon className="w-6 h-6 text-orange-500 mx-auto mb-2" />
              <p className="text-xs font-bold text-white uppercase">{signal.label}</p>
              <p className="text-[10px] text-slate-400">{signal.desc}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-12">
          <div className="border-b border-slate-700 mb-6">
            {["description", "specs", "size-guide", "reviews"].map(tab => (
              <button
                key={tab}
                onClick={() => setExpandedTab(tab)}
                className={cn(
                  "px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors",
                  expandedTab === tab
                    ? "text-orange-500 border-b-2 border-orange-500"
                    : "text-slate-400 hover:text-slate-300"
                )}
              >
                {tab === "size-guide" ? "Size Guide" : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Description Tab */}
          {expandedTab === "description" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-3">Product Details</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  {product.description}
                </p>
                <ul className="space-y-2">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-slate-300">
                      <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Specs Tab */}
          {expandedTab === "specs" && (
            <div className="bg-slate-800 rounded-lg overflow-hidden">
              <div className="divide-y divide-slate-700">
                {[
                  { label: "Material", value: product.material },
                  { label: "Weight", value: product.weight },
                  { label: "Lining", value: product.lining },
                  { label: "Zippers", value: product.zippers },
                  { label: "Hardware", value: product.hardware },
                  { label: "Collar", value: product.collar },
                  { label: "Fit", value: product.fit },
                  { label: "Hand-Stitched", value: product.handStitched ? "Yes" : "No" },
                  { label: "Break-In Period", value: product.breakInPeriod },
                  { label: "Care", value: product.care },
                  { label: "Warranty", value: product.warranty },
                  { label: "Made In", value: product.madeIn },
                ].map((spec, i) => (
                  <div key={i} className="px-6 py-3 flex">
                    <span className="text-slate-400 font-medium w-32 flex-shrink-0">
                      {spec.label}
                    </span>
                    <span className="text-white">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Size Guide Tab */}
          {expandedTab === "size-guide" && (
            <div id="size-guide" className="space-y-6">
              <div className="bg-slate-800 rounded-lg overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-900">
                    <tr className="border-b border-slate-700">
                      <th className="px-6 py-3 text-left text-sm font-bold text-white">Size</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-white">Chest</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-white">Sleeve</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-white">Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {product.sizeChart.map((row, i) => (
                      <tr key={i}>
                        <td className="px-6 py-3 text-white font-medium">{row.size}</td>
                        <td className="px-6 py-3 text-slate-300">{row.chest}</td>
                        <td className="px-6 py-3 text-slate-300">{row.sleeve}</td>
                        <td className="px-6 py-3 text-slate-300">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-orange-600/10 border border-orange-600/30 rounded-lg p-4">
                <p className="text-slate-200 text-sm">
                  <span className="font-bold">Model reference:</span> 6'1" (185cm) wearing size Large with a 42" chest.
                  We recommend sizing up for comfortable layering with body armor.
                </p>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {expandedTab === "reviews" && (
            <div className="space-y-6">
              <div className="bg-slate-800 rounded-lg p-6">
                <p className="text-slate-400 text-sm mb-3">Average Rating</p>
                <p className="text-4xl font-bold text-white mb-2">{product.rating}</p>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-5 h-5",
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-600"
                      )}
                    />
                  ))}
                </div>
                <p className="text-slate-400 text-sm">
                  Based on {product.reviewCount} verified purchases
                </p>
              </div>

              {product.reviews.map((review, i) => (
                <div key={i} className="border border-slate-700 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex gap-1 mb-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      <h4 className="font-bold text-white">{review.title}</h4>
                    </div>
                    <Badge className="bg-green-600">Verified</Badge>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">
                    By <span className="font-bold">{review.author}</span> • {review.date}
                  </p>
                  <p className="text-slate-300 mb-4">{review.text}</p>
                  <button className="text-sm text-slate-400 hover:text-white transition-colors">
                    👍 Helpful ({review.helpful})
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
