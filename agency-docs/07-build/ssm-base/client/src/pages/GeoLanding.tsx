import { useParams, Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import {
    Truck,
    ShieldCheck,
    Star,
    ArrowRight,
    CheckCircle2,
    MapPin,
    Phone,
    Clock as ClockIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerChildren, AnimatedChild, PageWrapper } from "@/components/animations";
import { IMAGES } from "@/lib/images";

const CITY_DATA: Record<string, {
    name: string;
    country: string;
    timezone: string;
    shippingExpress: string;
    shippingStandard: string;
    storeAddress: string;
    storePhone: string;
    storeHours: string;
    localCulture: string;
    featured_products: string;
    testimonials: Array<{
        name: string;
        location: string;
        quote: string;
        rating: number;
    }>;
}> = {
    london: {
        name: "London",
        country: "United Kingdom",
        timezone: "GMT",
        shippingExpress: "2-3 days",
        shippingStandard: "5-7 days",
        storeAddress: "42 Leather Lane, London EC1N 7RJ",
        storePhone: "+44 (0)20 7278 1234",
        storeHours: "Mon-Sat 10am-6pm GMT, Sun 12-5pm GMT",
        localCulture: "London's streets pulse with motorcycle heritage. From Regent Street commuters to classic cafe racer enthusiasts, MotoGrip serves the city's diverse riding community.",
        featured_products: "Classic Biker Jacket, Cafe Racer Vest, Touring Chaps",
        testimonials: [
            {
                name: "James H.",
                location: "London, UK",
                quote: "The 3D customizer made it so easy to design exactly what I wanted. My jacket arrived in 2 days and fit perfectly. Best online purchase I've made.",
                rating: 5
            },
            {
                name: "Sophie M.",
                location: "London, UK",
                quote: "Premium quality at this price point is rare. The hand-stitching is perfect, leather is gorgeous, and MotoGrip's customer service is outstanding.",
                rating: 5
            },
            {
                name: "Marcus T.",
                location: "London, UK",
                quote: "As a London rider for 20 years, I've tried every brand. MotoGrip's combination of heritage craftsmanship and modern customization technology is unbeatable.",
                rating: 5
            }
        ]
    },
    manchester: {
        name: "Manchester",
        country: "United Kingdom",
        timezone: "GMT",
        shippingExpress: "2-3 days",
        shippingStandard: "5-7 days",
        storeAddress: "128 Deansgate, Manchester M3 1LW",
        storePhone: "+44 (0)161 832 1234",
        storeHours: "Mon-Fri 10am-6pm GMT, Sat 11am-5pm GMT, Sun Closed",
        localCulture: "Manchester's working-class heritage fuels a vibrant motorcycle culture. Industrial roads and spirited riders demand gear that matches their attitude.",
        featured_products: "Heavy-Duty Biker Jacket, Street Cruiser Vest, Performance Chaps",
        testimonials: [
            {
                name: "Alex W.",
                location: "Manchester, UK",
                quote: "The leather quality exceeded my expectations. I ride almost daily around Manchester and this jacket looks better every week.",
                rating: 5
            },
            {
                name: "Claire B.",
                location: "Manchester, UK",
                quote: "Love the fast delivery to Manchester. Ordered Monday evening, received Wednesday morning. Perfect fit.",
                rating: 5
            },
            {
                name: "Rob D.",
                location: "Manchester, UK",
                quote: "MotoGrip jackets are built tough for Manchester weather. Real craftsmanship, real protection.",
                rating: 5
            }
        ]
    },
    newyork: {
        name: "New York",
        country: "United States",
        timezone: "EST",
        shippingExpress: "Next day",
        shippingStandard: "2-3 days",
        storeAddress: "287 Lafayette Street, Manhattan, NY 10012",
        storePhone: "+1 (212) 431-7234",
        storeHours: "Mon-Fri 10am-6pm EST, Sat 11am-5pm EST, Sun Closed",
        localCulture: "NYC's fast-paced energy demands premium gear. From Manhattan commuters to Hudson River riders, MotoGrip serves style-conscious riders who refuse to compromise.",
        featured_products: "NYC-Black Biker Jacket, Urban Lightweight Touring, Custom Street Vest",
        testimonials: [
            {
                name: "David M.",
                location: "New York, USA",
                quote: "NYC delivery is amazing. Ordered Tuesday afternoon, had my custom jacket Thursday. The 3D preview was spot-on to the real product.",
                rating: 5
            },
            {
                name: "Priya S.",
                location: "Manhattan, USA",
                quote: "Finally, a custom leather jacket that matches NYC style. The customization options are incredible.",
                rating: 5
            },
            {
                name: "Marco R.",
                location: "Brooklyn, USA",
                quote: "Visiting their Manhattan store was perfect. Expert fit advice and I watched my design come to life in the 3D configurator. Worth every penny.",
                rating: 5
            }
        ]
    },
    losangeles: {
        name: "Los Angeles",
        country: "United States",
        timezone: "PST",
        shippingExpress: "2-3 days",
        shippingStandard: "5-7 days",
        storeAddress: "8001 Sunset Boulevard, West Hollywood, CA 90046",
        storePhone: "+1 (323) 656-7890",
        storeHours: "Mon-Fri 10am-7pm PST, Sat 10am-6pm PST, Sun 12-5pm PST",
        localCulture: "LA riders chase endless sunshine and perfect roads. MotoGrip's lightweight, summer-ready gear is engineered for California's year-round riding season.",
        featured_products: "Cognac Lightweight Jacket, Summer Vest, CA-Tan Touring Chaps",
        testimonials: [
            {
                name: "Jordan T.",
                location: "Los Angeles, USA",
                quote: "LA summer riding demands lightweight gear. MotoGrip's summer jackets are perfect—premium leather that breathes.",
                rating: 5
            },
            {
                name: "Maya K.",
                location: "West Hollywood, USA",
                quote: "The customization options let me create exactly what I wanted. Fast LA delivery means I'm riding in style within days.",
                rating: 5
            },
            {
                name: "Chris L.",
                location: "Malibu, USA",
                quote: "As someone who rides the Pacific Coast Highway regularly, I need gear that's functional and looks incredible. MotoGrip delivers on both.",
                rating: 5
            }
        ]
    },
    berlin: {
        name: "Berlin",
        country: "Germany",
        timezone: "CET",
        shippingExpress: "2-3 days",
        shippingStandard: "5-7 days",
        storeAddress: "Friedrichstrasse 85, 10117 Berlin",
        storePhone: "+49 (0)30 2757 1234",
        storeHours: "Mo-Sa 10am-6pm CET, So Closed",
        localCulture: "Berlin's precision engineering mentality meets motorcycle passion. Our German customers demand masterful craftsmanship—and that's exactly what MotoGrip delivers.",
        featured_products: "Premium Black Full-Grain Jacket, Engineer's Vest, German Precision Chaps",
        testimonials: [
            {
                name: "Klaus B.",
                location: "Berlin, Germany",
                quote: "German engineering meets Italian style. MotoGrip's attention to detail is exceptional. Sehr gut!",
                rating: 5
            },
            {
                name: "Tina H.",
                location: "Berlin, Germany",
                quote: "Das beste Leder, den ich je geritten habe. MotoGrip's craftsmanship is world-class.",
                rating: 5
            },
            {
                name: "Stefan W.",
                location: "Berlin, Germany",
                quote: "EU VAT handled perfectly. Delivery to Berlin was fast and professional. Highly recommend.",
                rating: 5
            }
        ]
    },
    amsterdam: {
        name: "Amsterdam",
        country: "Netherlands",
        timezone: "CET",
        shippingExpress: "2-3 days",
        shippingStandard: "5-7 days",
        storeAddress: "Jordaan 142, 1015 JS Amsterdam",
        storePhone: "+31 (0)20 625 4321",
        storeHours: "Ma-Za 10am-6pm CET, Zo 12-5pm CET",
        localCulture: "Amsterdam blends Dutch cycling culture with passionate motorcycle enthusiasts. Safety-first mentality meets premium quality in every MotoGrip jacket.",
        featured_products: "Premium Dutch Leather Jacket, Safety-Forward Vest, Benelux Touring Gear",
        testimonials: [
            {
                name: "Pieter V.",
                location: "Amsterdam, Netherlands",
                quote: "Excellent quality and fast delivery throughout Benelux. MotoGrip is the real deal.",
                rating: 5
            },
            {
                name: "Anna M.",
                location: "Amsterdam, Netherlands",
                quote: "The 3D customizer is fantastic. I designed exactly what I wanted and it arrived next day. Echt geweldig!",
                rating: 5
            },
            {
                name: "Hendrik T.",
                location: "Amsterdam, Netherlands",
                quote: "Premium Dutch craftsmanship values are reflected in every MotoGrip jacket. Highly recommended for EU riders.",
                rating: 5
            }
        ]
    }
};

export default function GeoLanding() {
    const { slug } = useParams<{ slug: string }>();
    const data = CITY_DATA[slug?.toLowerCase() || "london"] || CITY_DATA["london"];

    // LocalBusiness Schema for store
    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `MotoGrip Gear - ${data.name}`,
        "image": IMAGES.mfgHero,
        "description": `Premium leather motorcycle jackets and custom gear in ${data.name}. 3D customization, fast local delivery, lifetime warranty.`,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": data.storeAddress,
            "addressCountry": data.country
        },
        "telephone": data.storePhone,
        "areaServed": {
            "@type": "Country",
            "name": data.country
        }
    };

    return (
        <PageWrapper>
            <SEOHead
                title={`Leather Motorcycle Jackets ${data.name} | Custom 3D Design | MotoGrip`}
                description={`Premium leather motorcycle jackets designed for ${data.name} riders. Fast shipping (${data.shippingExpress}), 3D customizer, full-grain cowhide. Free delivery on orders over $150.`}
                keywords={`leather motorcycle jacket ${data.name}, biker jacket ${data.name}, custom motorcycle gear ${data.name}, premium leather jacket ${data.country}`}
                canonical={`/geo/${slug?.toLowerCase() || "london"}/`}
                ogImage={`https://motogripgear.com/images/og/${slug?.toLowerCase() || "london"}-og.webp`}
                ogType="website"
                schema={localBusinessSchema}
                breadcrumbs={[
                    { name: "Home", item: "/" },
                    { name: data.name, item: `/geo/${slug?.toLowerCase() || "london"}/` }
                ]}
                faq={[
                    {
                        question: `How fast can I get my jacket in ${data.name}?`,
                        answer: `Express shipping: ${data.shippingExpress}. Standard shipping: ${data.shippingStandard}. You can also visit our ${data.name} store for same-day or next-day collection.`
                    },
                    {
                        question: `Can I customize in-store at our ${data.name} location?`,
                        answer: `Yes! Visit us at ${data.storeAddress} to design your jacket on our 3D configurator. Our team is available to answer questions and assist with fit. ${data.storeHours}`
                    },
                    {
                        question: `What is your return policy?`,
                        answer: `30-day satisfaction guarantee. If you're not completely satisfied, ship it back for a full refund. Free returns to the UK and EU.`
                    },
                    {
                        question: `What's your warranty?`,
                        answer: `Lifetime warranty on craftsmanship. If a seam fails, zipper breaks, or hardware snaps due to manufacturing defect, we repair or replace it for free.`
                    }
                ]}
            />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-b from-background to-zinc-900 overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                    <img
                        src={IMAGES.mfgHero}
                        alt={`Motorcycle rider in leather jacket, ${data.name} street scene`}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="mb-8">
                        <p className="text-gold font-condensed font-semibold tracking-widest uppercase text-xs mb-3">Location</p>
                        <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight">
                            {data.name} Riders Trust <span className="text-gold italic">MotoGrip Gear</span>
                        </h1>
                        <p className="text-zinc-300 text-xl max-w-3xl mb-8">
                            Premium leather motorcycle customization. Custom jackets designed for {data.name} riders, shipped to {data.name} in {data.shippingExpress}.
                        </p>
                        <p className="text-zinc-400 text-lg max-w-2xl mb-10">
                            {data.localCulture}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/customize">
                                <Button className="bg-oxblood hover:bg-oxblood/90 text-white font-bold px-8 py-6 rounded-sm">
                                    Customize Your {data.name} Jacket in 3D <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="/shop">
                                <Button variant="outline" className="border-zinc-700 text-white hover:bg-white/10 px-8 py-6 rounded-sm">
                                    Browse Our Shop
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Signals / Why Choose MotoGrip */}
            <section className="py-16 border-b border-border bg-card/50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-serif font-bold text-foreground mb-12 text-center">
                        Why {data.name} Riders Choose MotoGrip
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-background border border-border rounded-sm p-6">
                            <div className="p-3 bg-oxblood/10 rounded-sm mb-4 w-fit">
                                <Truck className="w-6 h-6 text-oxblood" />
                            </div>
                            <p className="font-bold text-foreground mb-2">Fast {data.name} Shipping</p>
                            <p className="text-muted-foreground text-sm">{data.shippingExpress} express, {data.shippingStandard} standard. All orders tracked and insured.</p>
                        </div>
                        <div className="bg-background border border-border rounded-sm p-6">
                            <div className="p-3 bg-oxblood/10 rounded-sm mb-4 w-fit">
                                <ShieldCheck className="w-6 h-6 text-oxblood" />
                            </div>
                            <p className="font-bold text-foreground mb-2">Premium Quality</p>
                            <p className="text-muted-foreground text-sm">Full-grain cowhide, YKK zippers, hand-stitched by master artisans. Lifetime warranty.</p>
                        </div>
                        <div className="bg-background border border-border rounded-sm p-6">
                            <div className="p-3 bg-oxblood/10 rounded-sm mb-4 w-fit">
                                <MapPin className="w-6 h-6 text-oxblood" />
                            </div>
                            <p className="font-bold text-foreground mb-2">In-Store {data.name} Location</p>
                            <p className="text-muted-foreground text-sm">Visit our store to design on our 3D configurator with expert guidance.</p>
                        </div>
                        <div className="bg-background border border-border rounded-sm p-6">
                            <div className="p-3 bg-oxblood/10 rounded-sm mb-4 w-fit">
                                <Star className="w-6 h-6 text-oxblood" />
                            </div>
                            <p className="font-bold text-foreground mb-2">15 Years Heritage</p>
                            <p className="text-muted-foreground text-sm">Trusted by riders across USA, UK, and Europe since 2011.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Local Testimonials */}
            <section className="section-padding bg-background">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-12 text-center">
                        {data.name} Riders Love MotoGrip
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {data.testimonials.map((testimonial, idx) => (
                            <FadeIn key={idx}>
                                <div className="bg-card border border-border rounded-sm p-8 h-full flex flex-col">
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-oxblood text-oxblood" />
                                        ))}
                                    </div>
                                    <p className="text-foreground italic mb-6 flex-1">"{testimonial.quote}"</p>
                                    <div className="pt-4 border-t border-border">
                                        <p className="font-bold text-foreground">{testimonial.name}</p>
                                        <p className="text-muted-foreground text-sm">{testimonial.location}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Store Information */}
            <section className="section-padding bg-card border-b border-border">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-serif font-bold text-foreground mb-12 text-center">
                        Visit MotoGrip in {data.name}
                    </h2>
                    <div className="bg-background border border-border rounded-sm p-8 max-w-2xl mx-auto">
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <MapPin className="w-6 h-6 text-oxblood shrink-0 mt-1" />
                                <div>
                                    <p className="font-bold text-foreground mb-1">Store Address</p>
                                    <p className="text-muted-foreground">{data.storeAddress}</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Phone className="w-6 h-6 text-oxblood shrink-0 mt-1" />
                                <div>
                                    <p className="font-bold text-foreground mb-1">Phone</p>
                                    <p className="text-muted-foreground">{data.storePhone}</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <ClockIcon className="w-6 h-6 text-oxblood shrink-0 mt-1" />
                                <div>
                                    <p className="font-bold text-foreground mb-1">Hours</p>
                                    <p className="text-muted-foreground">{data.storeHours}</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-border">
                            <p className="text-muted-foreground mb-6 text-sm">
                                Browse our full collection in person, design your custom jacket on our 3D configurator with expert guidance, and get expert sizing and fitting assistance.
                            </p>
                            <Button className="w-full bg-oxblood hover:bg-oxblood/90 text-white font-bold py-3">
                                Get Directions
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Products */}
            <section className="section-padding bg-background">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-serif font-bold text-foreground mb-4 text-center">
                        Popular in {data.name}
                    </h2>
                    <p className="text-muted-foreground text-center mb-12 text-lg">
                        Top-selling styles among {data.name} riders. {data.featured_products}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="bg-card border border-border rounded-sm overflow-hidden hover:border-oxblood/50 transition-colors">
                                <div className="aspect-[3/4] bg-zinc-800 flex items-center justify-center">
                                    <p className="text-muted-foreground">Product Image</p>
                                </div>
                                <div className="p-4">
                                    <p className="font-bold text-foreground mb-1">Featured Jacket Style</p>
                                    <p className="text-muted-foreground text-sm mb-4">Premium leather, custom fit</p>
                                    <div className="flex gap-2">
                                        <Link href="/customize" className="flex-1">
                                            <Button className="w-full bg-oxblood hover:bg-oxblood/90 text-white text-sm py-2">
                                                Customize
                                            </Button>
                                        </Link>
                                        <Link href="/shop" className="flex-1">
                                            <Button variant="outline" className="w-full text-sm py-2">
                                                Details
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-oxblood to-oxblood/80 py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                        Ready to Design Your Perfect {data.name} Jacket?
                    </h2>
                    <p className="text-white/80 text-lg mb-10">
                        Start customizing in 3D, see your design before you buy, and have it shipped to {data.name} in {data.shippingExpress}.
                    </p>
                    <Link href="/customize">
                        <Button size="lg" className="bg-white text-oxblood hover:bg-zinc-100 px-12 py-6 text-lg font-bold">
                            Start 3D Customizer <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* FAQ */}
            <section className="section-padding bg-background">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-serif font-bold text-foreground mb-12 text-center">
                        Common Questions About {data.name} Orders
                    </h2>
                    <div className="space-y-6">
                        <FadeIn>
                            <div className="bg-card border border-border rounded-sm p-6">
                                <h3 className="font-bold text-foreground mb-3">How fast can I get my jacket in {data.name}?</h3>
                                <p className="text-muted-foreground">Express shipping: {data.shippingExpress}. Standard shipping: {data.shippingStandard}. Next-day delivery available to major cities if you order by 2pm.</p>
                            </div>
                        </FadeIn>
                        <FadeIn>
                            <div className="bg-card border border-border rounded-sm p-6">
                                <h3 className="font-bold text-foreground mb-3">Do you ship to {data.name} area?</h3>
                                <p className="text-muted-foreground">Yes, we ship throughout {data.country}. See our shipping page for delivery times to your specific location.</p>
                            </div>
                        </FadeIn>
                        <FadeIn>
                            <div className="bg-card border border-border rounded-sm p-6">
                                <h3 className="font-bold text-foreground mb-3">Can I customize in-store at {data.name}?</h3>
                                <p className="text-muted-foreground">Yes! Visit our {data.name} store at {data.storeAddress} to design your jacket on our 3D configurator. Our team is available to answer questions and assist with fit. {data.storeHours}</p>
                            </div>
                        </FadeIn>
                        <FadeIn>
                            <div className="bg-card border border-border rounded-sm p-6">
                                <h3 className="font-bold text-foreground mb-3">What payment methods do you accept?</h3>
                                <p className="text-muted-foreground">Stripe payments: Debit cards, credit cards, Apple Pay, Google Pay. All transactions in local currency.</p>
                            </div>
                        </FadeIn>
                        <FadeIn>
                            <div className="bg-card border border-border rounded-sm p-6">
                                <h3 className="font-bold text-foreground mb-3">What's your return policy?</h3>
                                <p className="text-muted-foreground">30-day satisfaction guarantee. If you're not completely satisfied, ship it back for a full refund. Return shipping is free to {data.country}.</p>
                            </div>
                        </FadeIn>
                        <FadeIn>
                            <div className="bg-card border border-border rounded-sm p-6">
                                <h3 className="font-bold text-foreground mb-3">What's your warranty?</h3>
                                <p className="text-muted-foreground">Lifetime warranty on craftsmanship. If a seam fails, zipper breaks, or hardware snaps due to manufacturing defect, we repair or replace it for free.</p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}
