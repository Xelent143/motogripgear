import { ArrowLeft, ArrowRight, Sun, Leaf, ShieldCheck, Factory, Lightbulb, Zap, Check, Clock, Calendar } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import { FadeIn, StaggerChildren, AnimatedChild, PageWrapper } from "@/components/animations";

export default function BlogSolarPoweredFactory() {
    const sustainableFeatures = [
        {
            title: "80%+ Renewable Energy",
            desc: "Our facility is powered by a high-capacity solar grid, offsetting over 80% of our total energy consumption during peak production hours.",
            icon: <Sun className="w-6 h-6" />
        },
        {
            title: "Reduced Carbon Footprint",
            desc: "By eliminating reliance on fossil fuels, we prevent metric tons of CO2 emissions annually, helping our brand partners reach their ESG goals.",
            icon: <Leaf className="w-6 h-6" />
        },
        {
            title: "Energy Grid Stability",
            desc: "Independent power generation ensures that our production lines remain active even during local grid fluctuations, guaranteeing on-time delivery.",
            icon: <Zap className="w-6 h-6" />
        },
        {
            title: "Clean Manufacturing",
            desc: "Beyond energy, we implement water-saving techniques and waste-minimization protocols as part of our green manufacturing commitment.",
            icon: <Factory className="w-6 h-6" />
        }
    ];

    const esgBenefits = [
        "ISO 14001:2015 Environmental Management Compliant",
        "Zero-Waste Patterns using Digital 3D Prototyping",
        "Ethical Labor Standards with Fair Wage Verification",
        "Traceable Supply Chain for Sustainable Fabrics",
        "Plastic-Free Biodegradable Packaging Options",
        "Local Community Impact Programs in Sialkot"
    ];

    return (
        <PageWrapper>
            <SEOHead
                title="Solar Powered Garment Factory Sialkot | Sustainable Manufacturing"
                description="Sialkot Sample Masters leads the way as a solar powered garment factory in Pakistan. Discover how our renewable energy facility powers ethical, transparent, and eco-friendly apparel production."
                canonical="/blog/solar-powered-garment-factory-sialkot-pakistan"
                ogType="article"
                ogImage="https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?q=80&w=2070&auto=format&fit=crop"
                keywords="solar powered garment factory Sialkot, sustainable clothing manufacturer Pakistan, ethical apparel production, eco-friendly fashion factory, ESG compliant manufacturing"
                breadcrumbs={[
                    { name: "Home", item: "/" },
                    { name: "Blog", item: "/blog" },
                    { name: "Solar-Powered Manufacturing", item: "/blog/solar-powered-garment-factory-sialkot-pakistan" }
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
                                Sustainability Report
                            </span>
                            <span className="text-muted-foreground text-xs flex items-center gap-1">
                                <Clock className="w-3 h-3" /> 8 min read
                            </span>
                            <span className="text-muted-foreground text-xs flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> April 4, 2026
                            </span>
                        </div>

                        <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight mb-8 max-w-4xl">
                            Solar-Powered <span className="text-gradient-gold italic">Garment Manufacturing</span>: The Future of Ethical Fashion
                        </h1>

                        <p className="text-muted-foreground text-lg md:text-xl max-w-3xl leading-relaxed mb-10">
                            The apparel industry is one of the world's largest polluters. At Sialkot Sample Masters, we are proving that high-performance production doesn't have to come at an environmental cost.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Visual Content Section */}
            <section className="py-20 bg-card/30">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <FadeIn>
                            <div className="aspect-video rounded-sm overflow-hidden border border-border shadow-2xl relative group">
                                <img
                                    src="https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?q=80&w=2070&auto=format&fit=crop"
                                    alt="Solar Panels on Factory Roof"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                                <div className="absolute bottom-6 left-6">
                                    <div className="flex items-center gap-2 text-gold mb-2">
                                        <Sun className="w-5 h-5" />
                                        <span className="font-condensed font-bold tracking-widest uppercase text-xs">Certified Green Energy</span>
                                    </div>
                                    <p className="text-background font-medium text-sm">Our rooftop solar grid in Sialkot, Pakistan.</p>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-foreground">Why Sourcing from a Solar-Powered Factory Matters</h2>
                            <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed space-y-6">
                                <p>
                                    As global brands shift toward mandatory environmental reporting and ESG (Environmental, Social, and Governance) compliance, your choice of manufacturer becomes a critical part of your brand identity.
                                </p>
                                <p>
                                    By transitioning to renewable solar energy, we provide our partners with a measurable reduction in their scope 3 emissions. This isn't just a "green-wash" marketing claim; it is a fundamental shift in how we power our stitching machines, cutting tables, and industrial heat presses.
                                </p>
                                <div className="bg-gold/5 border-l-4 border-gold p-6 my-8">
                                    <p className="italic text-foreground font-medium">
                                        "Choice is the most powerful tool for sustainability. When you choose to manufacture with solar power, you are voting for a cleaner fashion ecosystem."
                                    </p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-background">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Our Renewable Energy Impact</h2>
                        <p className="text-muted-foreground">We've invested in a state-of-the-art solar infrastructure to ensure your garments are produced with the lowest possible environmental impact.</p>
                    </div>

                    <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {sustainableFeatures.map((feature, idx) => (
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

            {/* ESG Benefits & Compliance */}
            <section className="py-24 bg-foreground text-background">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <FadeIn>
                            <h2 className="font-serif text-4xl font-bold mb-8 text-gradient-gold">Global Compliance & ESG Advantage</h2>
                            <p className="text-background/70 leading-relaxed mb-10 text-lg">
                                Partnering with an ethical, solar-powered factory allows your brand to seamlessly meet international environmental standards and retail requirements.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {esgBenefits.map((benefit, i) => (
                                    <div key={i} className="flex gap-3 items-start">
                                        <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-1">
                                            <Check className="w-3 h-3 text-gold" />
                                        </div>
                                        <p className="text-xs font-condensed tracking-wide text-background/80 uppercase">{benefit}</p>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                        <FadeIn>
                            <div className="bg-background/10 backdrop-blur-md p-10 border border-background/20 rounded-sm">
                                <Lightbulb className="w-12 h-12 text-gold mb-6" />
                                <h3 className="font-serif text-2xl font-bold mb-4 text-gold">A Marketing USP for Your Brand</h3>
                                <p className="text-background/70 text-sm leading-relaxed mb-6">
                                    Imagine telling your customers: *"Your hoodie was made using the power of the sun."*
                                </p>
                                <p className="text-background/70 text-sm leading-relaxed">
                                    This transparency builds immense trust. We provide our partners with high-resolution imagery and video of our solar facility to use in their own brand storytelling and product descriptions.
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Sustainability Future */}
            <section className="py-24 bg-background">
                <div className="container max-w-4xl">
                    <div className="bg-card border border-gold/20 rounded-sm p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gold" />
                        <h2 className="font-serif text-3xl font-bold mb-6">Ready to Digitize & Decarbonize?</h2>
                        <p className="text-muted-foreground text-lg mb-10">
                            Our 3D design center further reduces waste by eliminating physical sampling cycles, working in tandem with our solar facility to create a truly circular manufacturing loop.
                        </p>
                        <Link href="/about">
                            <Button className="bg-gold text-background hover:bg-gold-dark px-10 py-6 h-auto font-condensed font-bold tracking-widest uppercase text-xs rounded-sm shadow-xl transition-all hover:scale-105">
                                Explore Our Factory <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-b from-card to-background border-t border-border">
                <div className="container text-center">
                    <FadeIn>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
                            Build Your Brand with <span className="text-gradient-gold">Solar Precision.</span>
                        </h2>
                        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                            Join the ranks of premium brands prioritizing ethical production. Get a quote for your next collection today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/rfq">
                                <Button className="bg-gold text-background hover:bg-gold-dark px-12 py-7 h-auto font-condensed font-bold tracking-widest uppercase text-sm rounded-sm shadow-xl transition-all hover:-translate-y-1">
                                    Get Sustainable Quote <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" className="border-border text-foreground hover:bg-muted px-12 py-7 h-auto font-condensed font-bold tracking-widest uppercase text-sm rounded-sm transition-all hover:-translate-y-1">
                                    Talk to our ESG Expert
                                </Button>
                            </Link>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </PageWrapper>
    );
}
