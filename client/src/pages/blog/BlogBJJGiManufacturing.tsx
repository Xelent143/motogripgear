import { ArrowLeft, ArrowRight, Check, Clock, Calendar, ShieldCheck, Factory, Search, MapPin, Gauge, Scissors, Shield, Info, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import { FadeIn, StaggerChildren, AnimatedChild, PageWrapper } from "@/components/animations";
import ArticleSchema, { AuthorBio } from "@/components/ArticleSchema";
import RelatedPosts, { getRelatedPosts } from "@/components/RelatedPosts";
import { useEffect } from "react";
import { trackBlogRead } from "@/lib/analytics";

export default function BlogBJJGiManufacturing() {
    const POST_SLUG = "bjj-gi-pearl-weave-manufacturing-sialkot";

    useEffect(() => {
        trackBlogRead("Pearl Weave BJJ Gi Manufacturing", POST_SLUG);
    }, []);

    const relatedPosts = getRelatedPosts(POST_SLUG, "Combat Sports");

    const giFeatures = [
        {
            title: "Pearl Weave Excellence",
            desc: "The gold standard for BJJ kimonos. We utilize 350GSM to 550GSM pearl weave fabrics that balance lightness with extreme durability.",
            icon: <Gauge className="w-6 h-6" />
        },
        {
            title: "Triple-Reinforced Seams",
            desc: "Critical stress points (armpits, side vents, and knees) are triple-stitched with high-tensile polyester thread to prevent tearing during rolling.",
            icon: <Scissors className="w-6 h-6" />
        },
        {
            title: "IBJJF Compliance",
            desc: "Technical precision in sleeve length, collar thickness, and fabric requirements ensuring your brand is competition-ready.",
            icon: <ShieldCheck className="w-6 h-6" />
        },
        {
            title: "EVA Foam Collars",
            desc: "Lightweight, antimicrobial, and heat-resistant EVA foam inserts make grip stripping easier for the wearer while maintaining collar shape.",
            icon: <Shield className="w-6 h-6" />
        }
    ];

    const techSpecs = [
        "Fabric: 100% Premium Cotton Pearl Weave Jacket",
        "Pants: 10oz or 12oz Ripstop or Drill Cotton",
        "Treatment: Pre-shrunk and Anti-microbial wash",
        "Branding: High-definition embroidery and woven patches",
        "Lapel: Rubberized and EVA foam filled",
        "Cuffs: Reinforced with branded woven seam tape"
    ];

    return (
        <PageWrapper>
            <ArticleSchema
                title="Pearl Weave BJJ Gi Manufacturing: The Professional Sourcing Guide"
                description="Partner with Sialkot's leading pearl weave BJJ gi manufacturer. High-performance, durable, and IBJJF compliant kimonos for elite academies and combat brands."
                slug={POST_SLUG}
                datePublished="2026-04-03"
                dateModified="2026-04-03"
                category="Combat Sports"
                tags={["BJJ gi manufacturer", "pearl weave kimono", "combat sports apparel", "Sialkot manufacturer", "IBJJF compliant"]}
                wordCount={2400}
                readingTime="12 min"
            />
            <SEOHead
                title="Premium Pearl Weave BJJ Gi Manufacturer | Sialkot Sample Masters"
                description="Partner with Sialkot's leading pearl weave BJJ gi manufacturer. High-performance, durable, and IBJJF compliant kimonos for elite academies and combat brands."
                canonical="/blog/bjj-gi-pearl-weave-manufacturing-sialkot"
                ogType="article"
                ogImage="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2070&auto=format&fit=crop"
                keywords="pearl weave BJJ gi manufacturer Pakistan, custom jiu jitsu kimono supplier, BJJ gi wholesale Sialkot, premium fight wear manufacturing, IBJJF compliant gis"
                breadcrumbs={[
                    { name: "Home", item: "/" },
                    { name: "Blog", item: "/blog" },
                    { name: "BJJ Gi Manufacturing Guide", item: "/blog/bjj-gi-pearl-weave-manufacturing-sialkot" }
                ]}
            />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-background">
                <div className="container relative z-10">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors text-sm mb-8">
                        <ArrowLeft className="w-4 h-4" /> Back to Blog
                    </Link>

                    <FadeIn>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-gold/10 text-gold text-[10px] font-condensed font-bold tracking-widest uppercase px-3 py-1 rounded-sm border border-gold/20">
                                Combat Sports Guide
                            </span>
                            <span className="text-muted-foreground text-xs flex items-center gap-1">
                                <Clock className="w-3 h-3" /> 12 min read
                            </span>
                            <span className="text-muted-foreground text-xs flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> April 3, 2026
                            </span>
                        </div>

                        <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight mb-8 max-w-4xl">
                            Pearl Weave <span className="text-gradient-gold italic">BJJ Gi Manufacturing</span>: The Professional Sourcing Guide
                        </h1>

                        <p className="text-muted-foreground text-lg md:text-xl max-w-3xl leading-relaxed mb-10">
                            For Brazilian Jiu-Jitsu brands, the quality of the Gi is the primary differentiator. Sialkot, Pakistan remains the epicenter of high-performance combat apparel, combining century-old craftsmanship with modern technical standards.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-20 bg-card/30">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <FadeIn>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-foreground">The Anatomy of a Premium Kimono</h2>
                            <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed space-y-6">
                                <p>
                                    A championship-quality BJJ Gi isn't just about weight; it's about the technical weave. **Pearl Weave** has emerged as the definitive choice for competitive athletes due to its unique "pearl" surface texture that provides superior grip resistance and moisture-wicking properties.
                                </p>
                                <p>
                                    At Sialkot Sample Masters, we source only high-density long-staple cotton to ensure that our weaves don't fuzz or lose their structural integrity over hundreds of intense sparring sessions. Our 450GSM jackets provide the perfect balance between the ruggedness required for training and the lightness needed for weight-ins.
                                </p>
                                <div className="bg-gold/5 border-l-4 border-gold p-6 my-8">
                                    <p className="italic text-foreground font-medium">
                                        "In the academy, your Gi is your equipment. It needs to withstand thousands of pounds of pressure, friction, and sweat while remaining comfortable for the athlete."
                                    </p>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn>
                            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-border shadow-2xl relative">
                                <img
                                    src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2070&auto=format&fit=crop"
                                    alt="Technical BJJ Gi Weave Detail"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute bottom-4 left-4 right-4 bg-background/80 backdrop-blur-sm p-4 border border-gold/20 rounded-sm">
                                    <p className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] mb-1">Technical Combat Wear</p>
                                    <p className="text-xs text-muted-foreground">Close-up of our high-definition 450GSM pearl weave jacket.</p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Technical Features */}
            <section className="py-24 bg-background">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Engineered for the Mat. Proven in the Ring.</h2>
                        <p className="text-muted-foreground">Every component of our BJJ Gi manufacturing is optimized for performance, durability, and athlete safety.</p>
                    </div>

                    <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {giFeatures.map((feature, idx) => (
                            <AnimatedChild key={idx} className="p-8 border border-border bg-card/50 hover:border-gold/30 transition-all rounded-sm flex flex-col items-center text-center group">
                                <div className="w-14 h-14 rounded-full bg-gold/5 text-gold flex items-center justify-center mb-6 border border-gold/10 group-hover:bg-gold group-hover:text-background transition-colors duration-500">
                                    {feature.icon}
                                </div>
                                <h4 className="font-serif text-xl font-bold mb-4">{feature.title}</h4>
                                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                            </AnimatedChild>
                        ))}
                    </StaggerChildren>
                </div>
            </section>

            {/* Tech Specs Table */}
            <section className="py-24 bg-foreground text-background overflow-hidden relative">
                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <FadeIn>
                            <h2 className="font-serif text-4xl font-bold mb-8 text-gradient-gold">Manufacturing Tech Specs</h2>
                            <p className="text-background/70 leading-relaxed mb-8 text-lg">
                                We provide full transparency in our combat wear production. Here is the technical breakdown of our signature BJJ Gi manufacturing process.
                            </p>
                            <div className="space-y-4">
                                {techSpecs.map((spec, i) => (
                                    <div key={i} className="flex gap-4 items-center py-3 border-b border-background/10">
                                        <div className="w-2 h-2 rounded-full bg-gold shrink-0" />
                                        <p className="text-sm font-condensed tracking-wide text-background/80">{spec}</p>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                        <FadeIn>
                            <div className="bg-background/10 backdrop-blur-md p-10 border border-background/20 rounded-sm">
                                <h3 className="font-serif text-2xl font-bold mb-6 text-gold">Customization Options</h3>
                                <ul className="space-y-6">
                                    <li className="flex gap-4 items-start">
                                        <Check className="w-5 h-5 text-gold shrink-0" />
                                        <div>
                                            <p className="font-bold text-sm uppercase tracking-widest text-background">Woven Patches & Badges</p>
                                            <p className="text-xs text-background/60">High-detail patches for shoulder and chest branding, sewn to stay on.</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <Check className="w-5 h-5 text-gold shrink-0" />
                                        <div>
                                            <p className="font-bold text-sm uppercase tracking-widest text-background">Sublimated Neck Linings</p>
                                            <p className="text-xs text-background/60">Custom artwork printed on satin or cool-mesh for a premium interior finish.</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <Check className="w-5 h-5 text-gold shrink-0" />
                                        <div>
                                            <p className="font-bold text-sm uppercase tracking-widest text-background">Branded Seam Taping</p>
                                            <p className="text-xs text-background/60">Custom logo seam tape along the cuffs and jacket hem for an elite look.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Customization Details */}
            <section className="py-24 bg-background">
                <div className="container max-w-4xl">
                    <div className="bg-card border border-gold/20 rounded-sm p-12 relative">
                        <h2 className="font-serif text-3xl font-bold mb-8">Scaling Your Combat Sports Brand</h2>
                        <div className="prose prose-invert max-w-none text-muted-foreground">
                            <p className="mb-6">
                                Whether you are launching a boutique fight wear brand or supplying a major academy network, consistent quality is your biggest challenge.
                            </p>
                            <p className="mb-6">
                                We offer customized BJJ Gi manufacturing starting at just **50 pieces per style**. This allows you to launch multiple colorways (White, Blue, Black) without the enormous upfront costs traditionally associated with combat wear manufacturing.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                                <div className="p-6 bg-background rounded-sm border border-border">
                                    <h5 className="font-bold text-gold mb-2 uppercase tracking-tighter">IBJJF Compliance Check</h5>
                                    <p className="text-xs">We verify every sample against standard competition rules before bulk production.</p>
                                </div>
                                <div className="p-6 bg-background rounded-sm border border-border">
                                    <h5 className="font-bold text-gold mb-2 uppercase tracking-tighter">Combat Sports Logistics</h5>
                                    <p className="text-xs">Direct DDP shipping to academies and warehouses in the USA, UK, and Australia.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-b from-card to-background border-t border-border">
                <div className="container text-center">
                    <FadeIn>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
                            Ready to Build Your <span className="text-gradient-gold">Championship Collection?</span>
                        </h2>
                        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                            Partner with Sialkot's technical experts for durable, high-performance combat wear that represents your brand's commitment to excellence.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/rfq">
                                <Button className="bg-gold text-background hover:bg-gold-dark px-12 py-7 h-auto font-condensed font-bold tracking-widest uppercase text-sm rounded-sm shadow-xl transition-all hover:-translate-y-1">
                                    Request Sample Gi <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" className="border-border text-foreground hover:bg-muted px-12 py-7 h-auto font-condensed font-bold tracking-widest uppercase text-sm rounded-sm transition-all hover:-translate-y-1">
                                    Consult Custom Design
                                </Button>
                            </Link>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Author Bio - E-E-A-T Signal */}
            <section className="py-0 bg-background">
                <div className="container max-w-4xl">
                    <AuthorBio />
                </div>
            </section>

            {/* Related Posts - Internal Linking */}
            <section className="bg-background">
                <div className="container">
                    <RelatedPosts posts={relatedPosts} currentSlug={POST_SLUG} />
                </div>
            </section>
        </PageWrapper>
    );
}
