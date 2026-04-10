import { Link } from "wouter";
import { Calendar, Clock, Tag, ArrowRight } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { FadeIn, StaggerChildren, AnimatedChild, HoverCard, PageWrapper, SectionHeading } from "@/components/animations";
import { IMAGES } from "@/lib/images";

const posts = [
  {
    slug: "breaking-in-leather-jacket-season-by-season",
    title: "The Complete Guide to Breaking In Your Leather Jacket: A Season-by-Season Approach",
    excerpt: "New leather jackets require a break-in period. Here's exactly what to expect, month by month, and how to accelerate the process. Includes care tips, conditioning schedule, and what NOT to do.",
    category: "Leather Care Guide",
    readTime: "8 min read",
    date: "April 8, 2026",
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?q=80&w=2070&auto=format&fit=crop",
    featured: true,
  },
  {
    slug: "leather-jacket-styles-explained",
    title: "Leather Jacket Styles Explained: Biker vs Cafe Racer vs Touring",
    excerpt: "The motorcycle gear industry has defined styles for decades. Understand the differences between classic biker, cafe racer, and touring jackets—and which is right for you.",
    category: "Style Guides",
    readTime: "6 min read",
    date: "April 6, 2026",
    image: "https://images.unsplash.com/photo-1577720643272-265f434a72d0?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "leather-care-101-cleaning-conditioning-storage",
    title: "Leather Care 101: Cleaning, Conditioning, and Storage",
    excerpt: "Proper maintenance keeps your leather jacket looking premium for decades. Learn the essential steps for cleaning, conditioning, and storing your jacket to preserve its beauty and durability.",
    category: "Leather Care Guide",
    readTime: "7 min read",
    date: "April 4, 2026",
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd219f90?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "full-grain-vs-top-grain-leather-difference",
    title: "Full-Grain vs Top-Grain Leather: What's the Difference?",
    excerpt: "Not all leather is created equal. Understand the differences between full-grain and top-grain leather, including durability, patina development, and price implications.",
    category: "Customization Tips",
    readTime: "5 min read",
    date: "April 2, 2026",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "motogripstory-sialkot-craftsmanship",
    title: "The MotoGrip Story: 15 Years of Sialkot Craftsmanship",
    excerpt: "From a family leather business in Sialkot to a global leader in custom motorcycle apparel. Discover how MotoGrip Gear combines traditional craftsmanship with modern 3D design technology.",
    category: "Motorcycle Culture",
    readTime: "8 min read",
    date: "March 29, 2026",
    image: "https://images.unsplash.com/photo-1552183643-231b2406cad7?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "why-3d-customizer-game-changer",
    title: "Why Our 3D Customizer is a Game-Changer for Motorcycle Riders",
    excerpt: "See your jacket before you buy it. Our 3D configurator lets you customize colors, materials, hardware, and patches in real-time. No surprises, just perfect fit.",
    category: "Customization Tips",
    readTime: "6 min read",
    date: "March 25, 2026",
    image: "https://images.unsplash.com/photo-1598936974220-92a9a7dffc07?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "seasonal-leather-maintenance-guide",
    title: "Seasonal Leather Maintenance: Winter, Spring, Summer, Fall",
    excerpt: "Each season brings different challenges for leather gear. Learn how to prepare your jacket for winter riding, protect it from spring moisture, maintain summer heat, and preserve fall colors.",
    category: "Leather Care Guide",
    readTime: "7 min read",
    date: "March 20, 2026",
    image: "https://images.unsplash.com/photo-1506748686214-e9df28dccc31?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "custom-motorcycle-jackets-3d-design-tips",
    title: "Custom Motorcycle Jackets: 3D Design Tips & Tricks",
    excerpt: "Maximize your customization with expert tips on color matching, material layering, hardware placement, and patch positioning. Create a jacket that's truly one-of-a-kind.",
    category: "Customization Tips",
    readTime: "6 min read",
    date: "March 18, 2026",
    image: "https://images.unsplash.com/photo-1479064466948-fe2ac64b4b7a?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "ykk-zippers-quality-matters",
    title: "YKK Zippers vs Other Hardware: Why Quality Matters",
    excerpt: "A broken zipper can ruin a jacket. Learn why MotoGrip uses premium YKK zippers, how to care for them, and what to expect from genuine quality hardware.",
    category: "Leather Care Guide",
    readTime: "4 min read",
    date: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1565634566471-06d099d4a33e?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "perfect-fit-size-guide",
    title: "Size Guide: How to Find Your Perfect Fit",
    excerpt: "Finding the right size is critical for jacket comfort and longevity. Our detailed sizing guide helps you measure correctly and choose your ideal fit for riding.",
    category: "Customization Tips",
    readTime: "5 min read",
    date: "March 12, 2026",
    image: "https://images.unsplash.com/photo-1598932234326-ff9e0a4b8e44?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "leather-color-patina-development",
    title: "How Premium Leather Develops Patina: A Beautiful Evolution",
    excerpt: "The best leather jackets improve with age. Understand how patina forms, what it means for your jacket, and how to encourage natural character development over years of riding.",
    category: "Leather Care Guide",
    readTime: "6 min read",
    date: "March 10, 2026",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "motorcycle-riding-safety-gear-essentials",
    title: "Motorcycle Riding Safety: Why Leather is Your First Line of Defense",
    excerpt: "More than style—leather gear is critical safety equipment. Learn why premium leather matters, how it protects you, and what certifications to look for in riding apparel.",
    category: "Motorcycle Culture",
    readTime: "7 min read",
    date: "March 8, 2026",
    image: "https://images.unsplash.com/photo-1579833971563-430f63602d4b?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
  {
    slug: "custom-patches-hardware-styling",
    title: "Custom Patches & Hardware: Personalizing Your Jacket",
    excerpt: "Express your style through custom patches, embroidery, and hardware selection. Learn how to design meaningful personalization that reflects your riding identity.",
    category: "Customization Tips",
    readTime: "5 min read",
    date: "March 5, 2026",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2070&auto=format&fit=crop",
    featured: false,
  },
];

const categories = ["All", "Leather Care Guide", "Style Guides", "Customization Tips", "Motorcycle Culture"];

export default function Blog() {
  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  return (
    <PageWrapper>
      <SEOHead
        title="Leather Care & Motorcycle Culture | MotoGrip Blog"
        description="Leather care guides, style tips, motorcycle culture, and 3D customization insights. Learn how to maintain premium leather jackets and discover rider stories."
        keywords="leather care guide, motorcycle culture, biker lifestyle, leather jacket maintenance, motorcycle blog, gear tips, rider stories"
        canonical="/blog/"
        ogImage="https://motogripgear.com/images/og/blog-og.webp"
        ogType="website"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog/" },
        ]}
      />

      {/* Hero */}
      <section className="relative pt-16 pb-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-oxblood font-condensed font-semibold tracking-widest uppercase text-sm mb-3">Guides & Stories</p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-6">
            The MotoGrip
            <span className="text-oxblood italic"> Journal</span>
          </h1>
          <div className="w-20 h-1 bg-oxblood mx-auto" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mt-6">
            Premium leather care tips, customization inspiration, and motorcycle culture stories from riders around the world.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`shrink-0 px-4 py-1.5 rounded-sm text-xs font-condensed font-semibold tracking-widest uppercase transition-colors ${cat === "All"
                  ? "bg-gold text-background"
                  : "border border-border text-muted-foreground hover:border-gold/30 hover:text-foreground"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          {featured && (
            <div className="mb-16">
              <p className="text-gold font-condensed font-semibold tracking-widest uppercase text-xs mb-6">Featured Article</p>
              <Link href={`/blog/${featured.slug}`}>
                <div className="group grid grid-cols-1 lg:grid-cols-2 gap-0 bg-card border border-border rounded-sm overflow-hidden hover:border-gold/30 transition-all cursor-pointer">
                  <div className="relative overflow-hidden aspect-[16/9] lg:aspect-auto">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/40" />
                    <div className="absolute top-4 left-4 bg-gold text-background text-[10px] font-condensed font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm">
                      Featured
                    </div>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-gold text-xs font-condensed font-semibold tracking-widest uppercase">{featured.category}</span>
                      <span className="text-border">·</span>
                      <span className="text-muted-foreground text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {featured.readTime}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4 group-hover:text-gold transition-colors leading-tight">
                      {featured.title}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">{featured.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground text-xs flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {featured.date}
                      </span>
                      <span className="text-gold font-condensed font-semibold text-xs tracking-widest uppercase flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read Article <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Post Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="group bg-card border border-border rounded-sm overflow-hidden hover:border-gold/30 transition-all cursor-pointer h-full flex flex-col">
                  <div className="relative overflow-hidden aspect-[16/9]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-background/80 backdrop-blur-sm text-gold text-[10px] font-condensed font-semibold tracking-widest uppercase px-2 py-0.5 rounded-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-serif text-lg font-bold text-foreground mb-3 group-hover:text-gold transition-colors leading-tight flex-1">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
                      <span className="text-muted-foreground text-xs flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {post.date}
                      </span>
                      <span className="text-muted-foreground text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
