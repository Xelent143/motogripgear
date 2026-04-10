import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import {
  FadeIn,
  StaggerChildren,
  AnimatedChild,
  PageWrapper,
} from "@/components/animations";

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-[60vh] bg-surface-base text-surface-light flex items-center justify-center overflow-hidden pt-16 md:pt-0">
      {/* Background gradient accent */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 md:px-8 text-center py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-surface-light mb-6 leading-tight">
            Born in Sialkot's Leather Craftsmanship, Now Serving Riders Across 3 Continents
          </h1>
          <p className="text-lg md:text-xl text-text-light max-w-3xl mx-auto leading-relaxed">
            Since 2011, MotoGrip has been perfecting premium motorcycle leather apparel using 15 years of heritage manufacturing expertise. We don't just make jackets—we craft timeless gear built to last decades.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Timeline Section ──────────────────────────────────────────────────────────
function Timeline() {
  const milestones = [
    {
      year: "2011",
      title: "The Beginning",
      subtitle: "MotoGrip Founded in Sialkot, Pakistan",
      description: "In 2011, MotoGrip began as a vision to create premium motorcycle leather apparel using Sialkot's centuries-old leather craftsmanship tradition. We started with core products: classic biker jackets and vests. Every piece was hand-stitched using full-grain cowhide and Japanese YKK zippers. Zero compromise on materials.",
    },
    {
      year: "2013–2017",
      title: "Product Expansion",
      subtitle: "Expanded to 400+ Premium Products",
      description: "As demand grew across Pakistan and South Asia, we expanded our catalog to include women's jackets, suede collections, specialty pieces (shearling, puffer, cordura), and accessories. Each new product maintained the same premium standard: full-grain leather, hand-stitching, lifetime construction quality.",
    },
    {
      year: "2018–2020",
      title: "US Market Entry",
      subtitle: "Entered the United States Market",
      description: "Recognizing demand from international riders, MotoGrip opened its first physical store in New York in 2018, followed by Los Angeles in 2020. These stores became pillars of premium motorcycle culture in major US cities. Direct customer relationships replaced wholesalers.",
    },
    {
      year: "2021–2023",
      title: "UK & Europe Expansion",
      subtitle: "Established UK & Europe Presence",
      description: "Following successful US market penetration, MotoGrip opened flagship stores in London (2021) and Manchester (2022), followed by Berlin and Amsterdam in 2022–2023. European riders became passionate advocates, validating our premium positioning across three continents.",
    },
    {
      year: "2023–2024",
      title: "3D Customization Pioneer",
      subtitle: "Launched 3D Jacket Customizer—First in Motorcycle Apparel",
      description: "In 2023, MotoGrip invested in breakthrough technology: a real-time 3D leather jacket customizer. Using Three.js and React, we built an immersive design tool that lets riders visualize their custom jacket before purchasing. No competitor in the motorcycle apparel industry had this capability.",
    },
    {
      year: "2025–Present",
      title: "Global Leader",
      subtitle: "Serving Premium Riders Across USA, UK, and EU",
      description: "Today, MotoGrip operates 6 physical stores across 3 continents (New York, Los Angeles, London, Manchester, Berlin, Amsterdam) and serves 400–500 product catalog online. We're the standard for premium, customizable motorcycle leather apparel. Riders in 3 continents trust MotoGrip.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-surface-muted">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-4xl font-bold text-surface-light text-center mb-20">
          Our Journey: From Sialkot Artisan to Global Premium Brand
        </h2>

        <div className="space-y-12">
          {milestones.map((milestone, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
            >
              {/* Image/Placeholder */}
              <div className={`bg-surface-base rounded-lg h-64 flex items-center justify-center border-2 border-brand-accent/30 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="text-center">
                  <p className="text-text-light text-sm">[Timeline Image]</p>
                </div>
              </div>

              {/* Text */}
              <div className={idx % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="mb-4">
                  <span className="text-brand-accent font-heading font-bold text-2xl">
                    {milestone.year}
                  </span>
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-surface-light mt-2 mb-1">
                    {milestone.title}
                  </h3>
                  <p className="text-brand-accent font-semibold mb-4">
                    {milestone.subtitle}
                  </p>
                </div>
                <p className="text-text-light leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Sialkot Heritage Section ──────────────────────────────────────────────────
function SialkotHeritage() {
  return (
    <section className="py-20 md:py-32 bg-surface-base">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-4xl font-bold text-surface-light text-center mb-16">
          Sialkot: Pakistan's Leather Manufacturing Capital
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-text-light text-lg leading-relaxed mb-8 max-w-4xl mx-auto">
            Sialkot is to leather what Milan is to fashion or Burgundy is to wine. For over 500 years, Sialkot has been the epicenter of leather goods manufacturing in the Indian subcontinent. The city is home to generations of artisans who've perfected the craft of tanning, cutting, stitching, and finishing leather to museum quality.
          </p>

          <h3 className="font-heading text-2xl font-bold text-surface-light mt-12 mb-8">
            Why Sialkot Leather is Premium
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-surface-muted p-6 rounded-lg border border-brand-accent/20">
              <h4 className="font-heading text-lg font-bold text-surface-light mb-3">
                Climate & Craftsmanship
              </h4>
              <p className="text-text-light">
                Sialkot's climate and water quality create ideal conditions for tanning leather. Combined with centuries of accumulated skill, Sialkot leather develops character and patina that improves with age.
              </p>
            </div>

            <div className="bg-surface-muted p-6 rounded-lg border border-brand-accent/20">
              <h4 className="font-heading text-lg font-bold text-surface-light mb-3">
                Access to Quality Hides
              </h4>
              <p className="text-text-light">
                Sialkot's tanning infrastructure gives us direct access to the finest full-grain Pakistani cowhide. We hand-select every hide for durability and color consistency.
              </p>
            </div>

            <div className="bg-surface-muted p-6 rounded-lg border border-brand-accent/20">
              <h4 className="font-heading text-lg font-bold text-surface-light mb-3">
                Artisan Skill
              </h4>
              <p className="text-text-light">
                MotoGrip employs master artisans trained in traditional hand-stitching and construction techniques. These aren't assembly-line workers—they're craftspeople who've spent decades perfecting their trade.
              </p>
            </div>

            <div className="bg-surface-muted p-6 rounded-lg border border-brand-accent/20">
              <h4 className="font-heading text-lg font-bold text-surface-light mb-3">
                Global Recognition
              </h4>
              <p className="text-text-light">
                Luxury brands worldwide source leather from Sialkot. Hermès, Gucci, and other heritage houses work with Sialkot tanneries. MotoGrip's advantage is we control the entire process.
              </p>
            </div>
          </div>

          <h3 className="font-heading text-2xl font-bold text-surface-light mt-12 mb-6">
            Our Commitment to Sialkot Heritage
          </h3>

          <p className="text-text-light text-lg leading-relaxed max-w-4xl mx-auto">
            Every MotoGrip jacket carries Sialkot's 500-year legacy. We use full-grain Pakistani cowhide, YKK zippers from Japan (premium standard), and hand-stitched seams using traditional needle-and-thread techniques. We invest in Sialkot artisans and tanneries, supporting the community that made us possible.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Craftsmanship Process ─────────────────────────────────────────────────────
function CraftsmanshipProcess() {
  const steps = [
    {
      step: 1,
      title: "Leather Selection",
      description: "Our procurement team travels to Sialkot tanneries to hand-select full-grain cowhide. We inspect each hide for grain quality, color consistency, and durability. We reject 30% of hides that don't meet our premium standards.",
    },
    {
      step: 2,
      title: "Pattern Design & Cutting",
      description: "Our design team creates precise patterns for each jacket style (biker, cafe racer, touring, etc.). We use computer-aided pattern software to ensure consistency, but cutting is done by hand using traditional techniques.",
    },
    {
      step: 3,
      title: "Hand-Stitching & Assembly",
      description: "Master artisans hand-stitch every seam using needle and thread. We reinforce stress points (armholes, collar, hems) with double or triple stitching. Each jacket takes 6–12 hours of hand-labor depending on complexity.",
    },
    {
      step: 4,
      title: "Hardware Installation",
      description: "We install premium YKK zippers, stainless steel snaps, and rivets by hand. Each piece is inspected for function (zippers glide smoothly, snaps secure firmly). We use hardware rated for 10+ years of daily use.",
    },
    {
      step: 5,
      title: "Quality Control",
      description: "Every jacket undergoes rigorous inspection: seam strength test, zipper function test, leather finish check, hardware durability check, overall fit review. Jackets that don't pass are repaired or rejected.",
    },
    {
      step: 6,
      title: "Finishing & Packaging",
      description: "Jackets are conditioned with premium leather conditioner, hung to cure, then carefully packaged in branded boxes with care instructions and warranty documentation. Each box includes a personal note with craftsmanship details.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-surface-muted">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-4xl font-bold text-surface-light text-center mb-20">
          How We Make a MotoGrip Jacket
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="bg-surface-base rounded-lg p-6 border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-brand-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                  {step.step}
                </span>
                <h3 className="font-heading text-lg font-bold text-surface-light">
                  {step.title}
                </h3>
              </div>
              <p className="text-text-light text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Values Section ────────────────────────────────────────────────────────────
function Values() {
  const values = [
    {
      title: "Premium Quality",
      description: "Every jacket is built to last decades, not seasons. Full-grain leather, hand-stitching, YKK hardware. We reject hides and jackets that don't meet premium standards. This isn't negotiable.",
    },
    {
      title: "Customization First",
      description: "Your style, your design. Our 3D customizer lets you create the jacket you've always wanted. You see it before you buy it. No surprises. Complete control.",
    },
    {
      title: "Transparency",
      description: "We tell you where your leather comes from (Sialkot tanneries), who makes it (Sialkot master artisans), how it's made (hand-stitched, full-grain cowhide), and what to expect.",
    },
    {
      title: "Direct Relationship",
      description: "You buy directly from MotoGrip, not through aggregators or middlemen. Better customer service. Better prices. Honest relationship.",
    },
    {
      title: "Long-Term Durability",
      description: "We stand behind our work. Lifetime warranty on craftsmanship means if a seam fails, a zipper breaks, or hardware snaps due to manufacturing defect, we fix it. For free. For life.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-surface-base">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-4xl font-bold text-surface-light text-center mb-20">
          How We Run MotoGrip
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="bg-surface-muted rounded-lg p-8 border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
            >
              <h3 className="font-heading text-xl font-bold text-surface-light mb-3 flex items-center gap-3">
                <span className="text-brand-accent">✓</span>
                {value.title}
              </h3>
              <p className="text-text-light leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Global Presence Section ───────────────────────────────────────────────────
function GlobalPresence() {
  return (
    <section className="py-20 md:py-32 bg-surface-muted">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-4xl font-bold text-surface-light text-center mb-20">
          Serving Premium Riders Across 3 Continents
        </h2>

        <div className="space-y-16">
          {/* USA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-2xl font-bold text-surface-light mb-8">
              United States
            </h3>
            <div className="bg-surface-base rounded-lg p-8 border border-brand-accent/20">
              <p className="text-text-light mb-6 leading-relaxed">
                MotoGrip serves riders across the USA with two flagship stores and nationwide shipping.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-heading font-bold text-surface-light mb-2">New York</h4>
                  <p className="text-text-light text-sm">Premium leather destination in Manhattan</p>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-surface-light mb-2">Los Angeles</h4>
                  <p className="text-text-light text-sm">West Coast hub for custom motorcycle gear</p>
                </div>
              </div>
              <p className="text-text-light text-sm mb-4 pb-4 border-b border-brand-accent/10">
                <strong>Shipping:</strong> Standard 5–7 business days. Express 2–3 days to major cities. All orders tracked and insured.
              </p>
              <p className="text-text-light text-sm">
                <strong>Why US Riders Choose MotoGrip:</strong> Premium quality at fair prices. Direct relationship (no wholesalers). Fast shipping. Lifetime warranty on craftsmanship.
              </p>
            </div>
          </motion.div>

          {/* UK & EU Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-heading text-2xl font-bold text-surface-light mb-8">
              United Kingdom & Europe
            </h3>
            <div className="bg-surface-base rounded-lg p-8 border border-brand-accent/20">
              <p className="text-text-light mb-6 leading-relaxed">
                MotoGrip operates 4 stores across the UK and EU, serving Europe's most discerning riders.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-heading font-bold text-surface-light mb-2">London</h4>
                  <p className="text-text-light text-sm">Premium leather destination in Central London</p>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-surface-light mb-2">Manchester</h4>
                  <p className="text-text-light text-sm">Northern England hub</p>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-surface-light mb-2">Berlin</h4>
                  <p className="text-text-light text-sm">German engineering aesthetic</p>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-surface-light mb-2">Amsterdam</h4>
                  <p className="text-text-light text-sm">Benelux regional center</p>
                </div>
              </div>
              <p className="text-text-light text-sm mb-4 pb-4 border-b border-brand-accent/10">
                <strong>Shipping:</strong> Standard 5–7 business days across UK and EU. Express 2–3 days to major cities. Full EU VAT compliance.
              </p>
              <p className="text-text-light text-sm">
                <strong>Why European Riders Choose MotoGrip:</strong> Heritage manufacturing (15 years, Sialkot tradition) + modern technology (3D customizer). Proven durability. Lifetime warranty.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── CTA Section ───────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-surface-base">
      <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl font-bold text-surface-light mb-6">
            Ready to Design Your Perfect Leather Jacket?
          </h2>
          <p className="text-text-light text-lg mb-8 leading-relaxed">
            You now know the story, the craftsmanship, and the heritage behind MotoGrip. Let's create your custom jacket in 3D.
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

// ── Main About Page ───────────────────────────────────────────────────────────
export default function About() {
  return (
    <PageWrapper>
      <SEOHead
        title="Sialkot Leather Heritage | MotoGrip Gear Craftsmanship"
        description="15 years of leather expertise from Sialkot, Pakistan. Learn how we hand-craft premium motorcycle jackets with full-grain cowhide and YKK zippers for riders worldwide."
        keywords="motorcycle leather craftsmanship, Sialkot leather, full-grain cowhide, handmade leather jackets, premium leather apparel, motorcycle gear quality"
        canonical="/about/"
        ogImage="https://motogripgear.com/images/og/about-og.webp"
        ogType="website"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "About", item: "/about/" }
        ]}
      />

      <HeroSection />
      <Timeline />
      <SialkotHeritage />
      <CraftsmanshipProcess />
      <Values />
      <GlobalPresence />
      <CTASection />
    </PageWrapper>
  );
}
