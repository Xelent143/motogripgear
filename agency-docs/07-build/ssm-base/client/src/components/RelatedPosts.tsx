import { Link } from "wouter";
import { ArrowRight, Clock } from "lucide-react";

export interface RelatedPost {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  readTime: string;
  image?: string;
}

interface RelatedPostsProps {
  posts: RelatedPost[];
  currentSlug?: string;
}

/**
 * RelatedPosts Component
 *
 * Displays 3 related blog posts at the end of an article.
 * Improves internal linking, session duration, and topical authority.
 *
 * SEO Benefits:
 * - Stronger internal link graph between blog posts
 * - Reduced bounce rate and increased pages per session
 * - Topic clustering signals to search engines and AI crawlers
 */
export default function RelatedPosts({ posts, currentSlug }: RelatedPostsProps) {
  const filtered = posts.filter((p) => p.slug !== currentSlug).slice(0, 3);
  if (filtered.length === 0) return null;

  return (
    <section className="py-16 border-t border-border" aria-label="Related articles">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
          Continue Reading
        </h2>
        <p className="text-muted-foreground mb-8">
          More manufacturing guides and industry insights from Sialkot Sample Masters.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <article className="group border border-border rounded-lg overflow-hidden bg-card hover:border-gold/40 transition-colors h-full flex flex-col">
                {post.image && (
                  <div className="aspect-[16/9] overflow-hidden bg-secondary">
                    <img
                      src={post.image}
                      alt={`${post.title} - Sialkot Sample Masters manufacturing guide`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-condensed font-bold tracking-widest uppercase text-gold bg-gold/10 px-2 py-0.5 rounded-sm">
                      {post.category}
                    </span>
                    <span className="text-muted-foreground text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-gold transition-colors mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-1 text-gold text-sm font-semibold mt-4 group-hover:gap-2 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Master list of all blog posts for cross-linking.
 * Add new posts here as they are published.
 */
export const BLOG_POSTS_REGISTRY: RelatedPost[] = [
  {
    title: "How to Find a Reliable Clothing Manufacturer in Pakistan (2026)",
    slug: "how-to-find-reliable-clothing-manufacturer-pakistan-2026",
    excerpt: "A step-by-step guide for brand owners looking to partner with Pakistani manufacturers. Covers vetting, sampling, and quality assurance.",
    category: "Sourcing Guide",
    readTime: "10 min",
  },
  {
    title: "CMT Outsourcing Guide: Why Sialkot Is Your Best Bet",
    slug: "cmt-outsourcing-guide-sialkot",
    excerpt: "Learn how Cut-Make-Trim outsourcing to Sialkot can reduce your production costs by 40-60% while maintaining international quality standards.",
    category: "Manufacturing",
    readTime: "8 min",
  },
  {
    title: "Sublimation Printing Guide for Sportswear Brands",
    slug: "sublimation-printing-guide-sportswear",
    excerpt: "Complete technical guide to sublimation printing for jerseys, activewear, and performance apparel. Includes fabric selection and print durability tips.",
    category: "Technical Guide",
    readTime: "9 min",
  },
  {
    title: "CAD vs Manual Pattern Drafting: Which Is Better?",
    slug: "cad-vs-manual-pattern-drafting-guide",
    excerpt: "A detailed comparison of computer-aided design versus traditional pattern making in modern apparel manufacturing.",
    category: "Technical Guide",
    readTime: "7 min",
  },
  {
    title: "Apparel Manufacturing QC Checklist",
    slug: "apparel-manufacturing-qc-checklist",
    excerpt: "The definitive quality control checklist for garment manufacturing. 47 inspection points used by top factories worldwide.",
    category: "Quality Control",
    readTime: "11 min",
  },
  {
    title: "5 Signs You Need to Change Your Sublimation Vendor",
    slug: "5-signs-change-sublimation-vendor",
    excerpt: "Warning signs that your current sublimation printing partner is costing you money and reputation. Plus how to switch smoothly.",
    category: "Manufacturing",
    readTime: "6 min",
  },
  {
    title: "3D Puff Embroidery: Elevating Streetwear Branding",
    slug: "3d-puff-embroidery-streetwear-impact",
    excerpt: "How 3D puff embroidery is transforming streetwear branding. Techniques, costs, and design tips from Sialkot's top embroidery factories.",
    category: "Branding",
    readTime: "7 min",
  },
  {
    title: "CAD Grading & International Sizing Guide",
    slug: "cad-grading-international-sizing-importance",
    excerpt: "Why accurate CAD pattern grading is critical for international markets. Size charts, grading rules, and fit consistency across US/EU/UK sizes.",
    category: "Technical Guide",
    readTime: "8 min",
  },
  {
    title: "How to Calculate CMT Costs for Export Shipments",
    slug: "calculate-cmt-costs-export-shipment",
    excerpt: "Complete formula for calculating Cut-Make-Trim costs including fabric, labor, overhead, and shipping. Includes free cost calculator spreadsheet.",
    category: "Manufacturing",
    readTime: "9 min",
  },
  {
    title: "3 Costly Mistakes When Ordering Custom Patches & Badges",
    slug: "3-mistakes-ordering-custom-patches-badges",
    excerpt: "Avoid these common errors when ordering custom embroidered patches and woven badges for your apparel brand.",
    category: "Branding",
    readTime: "5 min",
  },
  {
    title: "Pearl Weave BJJ Gi Manufacturing: Professional Sourcing Guide",
    slug: "bjj-gi-pearl-weave-manufacturing-sialkot",
    excerpt: "Everything you need to know about sourcing premium pearl weave BJJ kimonos from Sialkot. IBJJF compliance, fabric weights, and customization options.",
    category: "Combat Sports",
    readTime: "12 min",
  },
  {
    title: "Custom 450GSM Heavyweight Hoodie Manufacturing",
    slug: "custom-450gsm-heavyweight-hoodie-manufacturer",
    excerpt: "The complete guide to manufacturing premium 450GSM heavyweight hoodies. Fabric sourcing, construction techniques, and bulk pricing from Sialkot.",
    category: "Streetwear",
    readTime: "10 min",
  },
  {
    title: "OEM vs ODM Clothing Manufacturing: Which Model Fits You?",
    slug: "oem-vs-odm-clothing-manufacturing-model-comparison",
    excerpt: "Detailed comparison of OEM and ODM manufacturing models. Pros, cons, costs, and which is right for your brand stage.",
    category: "Business Guide",
    readTime: "8 min",
  },
];

/**
 * Get related posts for a given blog post based on category matching.
 */
export function getRelatedPosts(currentSlug: string, currentCategory?: string, count = 3): RelatedPost[] {
  const others = BLOG_POSTS_REGISTRY.filter((p) => p.slug !== currentSlug);

  if (currentCategory) {
    const sameCategory = others.filter((p) => p.category === currentCategory);
    const different = others.filter((p) => p.category !== currentCategory);
    return [...sameCategory, ...different].slice(0, count);
  }

  return others.slice(0, count);
}
