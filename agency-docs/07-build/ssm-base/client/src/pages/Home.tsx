import { Link } from "wouter";
import { ArrowRight, Star, Shield, Truck, Lock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import {
  FadeIn,
  StaggerChildren,
  AnimatedChild,
  PageWrapper,
  SectionHeading,
} from "@/components/animations";
import { useRef, useState } from "react";
import { trpc } from "@/lib/trpc";

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-[80vh] bg-surface-base text-surface-light flex items-center justify-center overflow-hidden pt-16 md:pt-0">
      {/* Background gradient accent */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 md:px-8 text-center py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-surface-light mb-6 leading-tight">
            Design Your Dream Leather Jacket in 3D
          </h1>
          <p className="text-lg md:text-xl text-text-light mb-8 max-w-2xl mx-auto leading-relaxed">
            The only motorcycle leather store where you customize before you buy. Premium craftsmanship meets cutting-edge technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/customize">
              <Button className="bg-brand-accent hover:bg-brand-accent/90 text-white px-8 py-6 text-lg font-semibold rounded-md transition-all duration-200 flex items-center gap-2">
                Start 3D Customizer
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" className="border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white px-8 py-6 text-lg font-semibold rounded-md transition-all duration-200">
                Explore Our Shop
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Trust Badges Section ──────────────────────────────────────────────────────
function TrustBadges() {
  const badges = [
    {
      icon: Shield,
      title: "Heritage",
      description: "Founded 2011 in Sialkot, Pakistan's leather manufacturing capital. 15 years of proven craftsmanship.",
    },
    {
      icon: Truck,
      title: "Global Reach",
      description: "Serving riders in 3 continents. Physical stores in USA, UK, and Europe. Direct relationships, zero intermediaries.",
    },
    {
      icon: Lock,
      title: "400+ Products",
      description: "Men's, women's, kids, limited edition. Every piece customizable in 3D.",
    },
    {
      icon: Star,
      title: "Innovation",
      description: "The only 3D leather jacket configurator in the industry. See your design before buying.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-muted">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light text-center mb-16">
          Why MotoGrip Stands Apart
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-surface-base p-6 rounded-lg border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
              >
                <Icon className="w-10 h-10 text-brand-accent mb-4" />
                <h3 className="font-heading text-lg font-semibold text-surface-light mb-2">
                  {badge.title}
                </h3>
                <p className="text-text-light text-sm leading-relaxed">
                  {badge.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Featured Categories Section ───────────────────────────────────────────────
function FeaturedCategories() {
  const categories = [
    {
      name: "Men's Leather Jackets",
      description: "Premium cuts for every riding style. Full-grain cowhide, hand-stitched details, lifetime durability.",
      href: "/shop/mens-leather-jackets",
      count: "200 products",
    },
    {
      name: "Women's Leather Jackets",
      description: "Tailored fits for women riders. Same premium materials, engineered for comfort and movement.",
      href: "/shop/womens-leather-jackets",
      count: "97 products",
    },
    {
      name: "Limited Edition",
      description: "Exclusive designs and rare hair-on cow leather. Distinctive finishes, collector-worthy quality.",
      href: "/shop/limited-edition",
      count: "60 products",
    },
    {
      name: "Kids Gear",
      description: "Premium leather apparel for young riders. Built tough, sized right, designed to last.",
      href: "/shop/kids-leather-apparel",
      count: "Premium selection",
    },
    {
      name: "Vests & Chaps",
      description: "Layering essentials and protection pieces. Worn solo or paired with jackets.",
      href: "/shop/chaps-pants",
      count: "Essential gear",
    },
    {
      name: "Bags & Accessories",
      description: "Leather bags, belts, and rider essentials. Same premium standards as our jackets.",
      href: "/shop/bags-accessories",
      count: "Complete collection",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-base">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light text-center mb-16">
          Shop by Style
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              viewport={{ once: true }}
            >
              <Link href={cat.href}>
                <a className="block bg-surface-muted hover:bg-brand-accent/5 border border-brand-accent/20 rounded-lg p-6 transition-all duration-300 hover:border-brand-accent/50 h-full cursor-pointer group">
                  <h3 className="font-heading text-xl font-semibold text-surface-light mb-2 group-hover:text-brand-accent transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-text-light text-sm mb-4 leading-relaxed flex-grow">
                    {cat.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-brand-accent/10">
                    <span className="text-xs text-text-light">{cat.count}</span>
                    <ChevronRight className="w-4 h-4 text-brand-accent group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 3D Customizer Teaser ──────────────────────────────────────────────────────
function CustomizerTeaser() {
  const benefits = [
    "Real-time 3D preview — rotate, zoom, inspect every stitch",
    "Unlimited customization — colors, materials, patches, zippers, hardware",
    "Instant feedback — see your design change as you design it",
    "No surprises — order with complete confidence",
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-muted">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light mb-6 leading-tight">
              Customize Your Jacket in 3D — Interactive, Instant, Immersive
            </h2>
            <p className="text-text-light text-lg mb-8 leading-relaxed">
              See your custom leather jacket before you buy. Change colors, materials, patches, and hardware in real-time. No surprises, complete control.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-brand-accent mt-1">✓</span>
                  <span className="text-text-light">{benefit}</span>
                </li>
              ))}
            </ul>

            <Link href="/customize">
              <Button className="bg-brand-accent hover:bg-brand-accent/90 text-white px-8 py-6 text-lg font-semibold rounded-md transition-all duration-200 flex items-center gap-2">
                Try the 3D Customizer Now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Right: Placeholder for 3D preview */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-surface-base rounded-lg border-2 border-brand-accent/30 h-64 md:h-96 flex items-center justify-center"
          >
            <div className="text-center">
              <p className="text-text-light mb-2">3D Customizer Preview</p>
              <p className="text-text-secondary text-sm">[Interactive 3D Model]</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── New Arrivals / Featured Products ──────────────────────────────────────────
function FeaturedProducts() {
  const { data: productsData, isLoading } = trpc.product.featured.useQuery({ limit: 8 }, { staleTime: 1000 * 60 * 5 });

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 bg-surface-base">
        <div className="max-w-6xl mx-auto px-4 md:px-8 text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-10 bg-surface-muted rounded w-64 mx-auto"></div>
            <div className="h-6 bg-surface-muted rounded w-96 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  const products = (productsData ?? []).slice(0, 8);

  if (products.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-surface-base">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light mb-4">
            Just Added to the Collection
          </h2>
          <p className="text-text-light text-lg">
            Fresh designs arriving weekly. Browse new arrivals or customize any piece in 3D.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product: any, idx: number) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-surface-muted rounded-lg overflow-hidden border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
            >
              <div className="aspect-square bg-surface-base flex items-center justify-center">
                <p className="text-text-secondary text-sm">[Product Image]</p>
              </div>
              <div className="p-4">
                <h3 className="font-heading font-semibold text-surface-light mb-2 line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-text-light text-sm mb-4 line-clamp-2">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-brand-accent font-semibold">
                    £{product.samplePrice || "POA"}
                  </span>
                  <Link href={`/shop/${product.slug}`}>
                    <a className="text-brand-accent hover:text-brand-accent/80 text-sm font-semibold">
                      View
                    </a>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Brand Story Snippet ───────────────────────────────────────────────────────
function BrandStory() {
  return (
    <section className="py-16 md:py-24 bg-surface-muted">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Placeholder for image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-surface-base rounded-lg h-80 flex items-center justify-center border-2 border-brand-accent/30"
          >
            <div className="text-center">
              <p className="text-text-light">Sialkot Workshop Heritage</p>
              <p className="text-text-secondary text-sm">[Brand Story Image]</p>
            </div>
          </motion.div>

          {/* Story text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light mb-6 leading-tight">
              15 Years of Leather Craftsmanship, Now Across 3 Continents
            </h2>
            <p className="text-text-light leading-relaxed mb-6">
              Born in Sialkot, Pakistan—the leather manufacturing capital of the world—MotoGrip Gear started with a simple vision: create premium motorcycle jackets built to last decades, not seasons. Since 2011, we've been perfecting our craft using full-grain Pakistani cowhide, Japanese YKK hardware, and hand-stitched construction techniques passed down through generations of Sialkot artisans.
            </p>
            <p className="text-text-light leading-relaxed mb-6">
              Today, we serve premium riders across the USA, UK, and Europe. Our physical stores in New York, Los Angeles, London, Manchester, Berlin, and Amsterdam make MotoGrip accessible on three continents. And our breakthrough 3D customizer brings your design dreams to life before your jacket ships.
            </p>
            <p className="text-text-light leading-relaxed mb-8">
              Every product carries the same commitment: premium quality, transparent sourcing, and direct relationships. No middlemen. No compromises.
            </p>

            <Link href="/about">
              <Button variant="outline" className="border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white px-8 py-6 font-semibold rounded-md transition-all duration-200">
                Read Our Full Story
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials Section ──────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      quote: "Never seen a 3D customizer like this. I could visualize exactly what my jacket would look like before ordering. It arrived in perfect condition. That's premium.",
      author: "Marcus T.",
      location: "New York, USA",
      rating: 5,
    },
    {
      quote: "I was skeptical of an online-first leather brand, but the quality matches heritage brands I've worn for years. Hand-stitching on mine is incredible. Plus, the customization tool made fit anxiety disappear.",
      author: "Sarah M.",
      location: "Manchester, UK",
      rating: 5,
    },
    {
      quote: "Ordered the kids' jacket for my 10-year-old. The fit is perfect, the leather feels premium, and he actually wants to wear it. Worth every penny. This brand gets motorcycle culture.",
      author: "James K.",
      location: "Los Angeles, USA",
      rating: 5,
    },
    {
      quote: "As someone who designs custom gear for a living, I was impressed by the 3D interface. It's intuitive, fast, and doesn't oversimplify the customization options. Best in class.",
      author: "Eva N.",
      location: "Berlin, Germany",
      rating: 5,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-base">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light text-center mb-16">
          What Riders Are Saying
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-surface-muted rounded-lg p-6 border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testi.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <p className="text-text-light mb-4 leading-relaxed italic">
                "{testi.quote}"
              </p>
              <div className="border-t border-brand-accent/10 pt-4">
                <p className="font-semibold text-surface-light">— {testi.author}</p>
                <p className="text-text-light text-sm">{testi.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Newsletter Signup Section ─────────────────────────────────────────────────
function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }
    // TODO: Connect to email service (Mailchimp, SendGrid, etc.)
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <section className="py-16 md:py-24 bg-surface-muted">
      <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light mb-4">
          Stay Updated on Leather Care Tips & Exclusive Designs
        </h2>
        <p className="text-text-light mb-8 text-lg">
          Join 500+ riders getting weekly guides, new product announcements, and customization inspiration. No spam. Unsubscribe anytime.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            className="flex-1 px-4 py-3 bg-surface-base border border-brand-accent/20 rounded-md text-surface-light placeholder-text-secondary focus:outline-none focus:border-brand-accent transition-colors"
          />
          <Button type="submit" className="bg-brand-accent hover:bg-brand-accent/90 text-white px-6 py-3 rounded-md font-semibold transition-all duration-200">
            Subscribe
          </Button>
        </form>

        {error && <p className="text-error mt-3 text-sm">{error}</p>}
        {subscribed && (
          <p className="text-success mt-3 text-sm">Thanks for subscribing! Check your email for a welcome offer.</p>
        )}
      </div>
    </section>
  );
}

// ── Main Home Page ────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <PageWrapper>
      <SEOHead
        title="Custom 3D Leather Motorcycle Jackets | MotoGrip Gear"
        description="Design your perfect leather jacket in 3D before buying. Premium motorcycle apparel with real-time customization. Ships to US, UK, EU. Free shipping on orders over $150."
        keywords="leather motorcycle jacket, custom leather jacket, motorcycle gear, 3D jacket customizer, premium biker jacket, leather apparel online"
        canonical="/"
        ogImage="https://motogripgear.com/images/og/home-og.webp"
        ogType="website"
        schema={{
          "@type": "WebSite",
          "name": "MotoGrip Gear",
          "url": "https://motogripgear.com",
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://motogripgear.com/search?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        }}
      />

      <HeroSection />
      <TrustBadges />
      <FeaturedCategories />
      <CustomizerTeaser />
      <FeaturedProducts />
      <BrandStory />
      <Testimonials />
      <NewsletterSignup />
    </PageWrapper>
  );
}
