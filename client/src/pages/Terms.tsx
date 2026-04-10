import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { FadeIn, PageWrapper } from "@/components/animations";
import { ArrowRight } from "lucide-react";

export default function Terms() {
  return (
    <PageWrapper>
      <SEOHead
        title="Terms of Service | MotoGrip Gear Legal"
        description="MotoGrip Gear terms of service. Read our purchasing terms, customization policies, warranty, shipping, returns, and dispute resolution for riders worldwide."
        keywords="terms of service, legal terms, purchase agreement, warranty"
        canonical="/terms/"
        ogType="website"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Terms of Service", item: "/terms/" }
        ]}
      />

      <section className="relative pt-24 pb-16 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-oxblood font-condensed font-semibold tracking-widest uppercase text-sm mb-3">Legal & Operations</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Terms of <span className="text-oxblood italic">Service</span>
            </h1>
            <div className="w-20 h-1 bg-oxblood mx-auto" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6">
              Effective Date: April 1, 2026.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <FadeIn>
            <div className="prose-custom max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                These Terms of Service ("Terms") govern your use of www.motogripgear.com (the "Site") and purchase of products from MotoGrip Gear Ltd ("Company," "we," "us").
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or purchasing from our Site, you agree to be bound by these Terms. If you do not agree, do not use the Site.
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">1. Product Descriptions & Pricing</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Product Information:</strong> We strive for accuracy in product descriptions, images, and specifications. However, we do not warrant that descriptions are error-free. If you notice an error, contact support@motogripgear.com immediately.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Pricing:</strong> Prices are listed in GBP, USD, and EUR. Prices may change without notice. We reserve the right to refuse or cancel orders with pricing errors.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Availability:</strong> Products are subject to availability. We will notify you if an item is out of stock.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">2. Ordering & Payment</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Order Acceptance:</strong> Your order is an offer to purchase. We accept or reject orders at our discretion. Acceptance is confirmed via email.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Payment:</strong> Payment is processed securely via Stripe. By providing payment information, you authorize the charge.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Currency:</strong> Payment currency is determined by your billing address.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Taxes:</strong> You are responsible for any applicable sales tax, VAT, or customs duties based on your location.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">3. Shipping & Delivery</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Shipping:</strong> We ship to USA, UK, and EU. Estimated delivery times: Standard 5–7 business days, Express 2–3 business days. Shipping times are estimates, not guarantees.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Tracking:</strong> All orders receive tracking information via email.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Risk of Loss:</strong> Risk of loss transfers to you upon delivery to the carrier.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Delivery Failure:</strong> If delivery fails repeatedly, we will contact you to arrange reshipment or refund.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">4. Returns & Refunds</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>30-Day Satisfaction Guarantee:</strong> If you're not satisfied with your purchase for any reason within 30 days of delivery, you may return it for a full refund.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Return Condition:</strong> Products must be unused and in original packaging.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Return Shipping:</strong> UK/EU: Free (prepaid label included). USA: Prepaid USPS label included.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Refund Processing:</strong> Refunds are processed within 7–10 business days of receiving returned items.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Custom Designs:</strong> Custom designs are subject to a 24-hour cancellation window. After that, returns are not available (though satisfaction guarantee applies if manufacturing defect).</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">5. Warranty</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Lifetime Warranty on Craftsmanship:</strong> If a seam fails, zipper breaks, or hardware snaps due to manufacturing defect, we will repair or replace the item at no cost for the life of the product.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Exclusions:</strong> Warranty does not cover normal wear, accidental damage, misuse, improper care, or alteration by third parties.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Claim Process:</strong> Contact support@motogripgear.com with photos and order number. We will assess and arrange repair/replacement.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">6. User Accounts</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Registration:</strong> You are responsible for maintaining confidentiality of your password. Do not share your login credentials.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Accuracy:</strong> You agree to provide accurate, complete information.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Responsibility:</strong> You are responsible for all activity under your account.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Account Termination:</strong> We reserve the right to terminate accounts that violate these Terms.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">7. 3D Configurator</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>License:</strong> You are granted a limited, non-exclusive license to use the 3D configurator for personal, non-commercial purposes only.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Accuracy:</strong> The 3D preview is an approximation. Actual product colors, materials, and finishes may vary slightly due to lighting, screen settings, and leather variations.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Design Ownership:</strong> Your custom designs are your property. We may use anonymized design data for analytics and improvement.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Errors:</strong> If the 3D preview contains errors, contact support@motogripgear.com and we will investigate.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">8. Intellectual Property</h2>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Content Ownership:</strong> All Site content (text, images, logos, designs) is owned by MotoGrip Gear or licensed partners. You may not reproduce, distribute, or modify without permission.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>User Content:</strong> Any reviews, testimonials, or photos you submit may be used by MotoGrip on the Site and in marketing (unless you request otherwise).</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Trademarks:</strong> MotoGrip Gear, the logo, and related marks are trademarks of MotoGrip Gear Ltd. Unauthorized use is prohibited.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">9. Limitation of Liability</h2>
              <p className="text-muted-foreground mb-3"><strong>TO THE FULLEST EXTENT PERMITTED BY LAW:</strong></p>
              <ul className="space-y-3 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Disclaimer:</strong> The Site is provided "AS IS" without warranty. We disclaim all implied warranties (merchantability, fitness, non-infringement).</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Damage Limitation:</strong> Our total liability for any claim shall not exceed the amount you paid for the product in question.</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>No Liability For:</strong> Indirect, incidental, consequential, or punitive damages; loss of profits; interruption of service.</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">10. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We may update these Terms. Changes will be posted to this page with an updated "Effective Date." Continued use of the Site means you accept updates.
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">11. Contact</h2>
              <p className="text-muted-foreground">
                For questions about these Terms, contact: support@motogripgear.com
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-oxblood/10 border border-oxblood/30 rounded-sm p-6 sm:p-8 text-center">
              <p className="text-foreground font-bold mb-4">Questions about our Terms of Service?</p>
              <Link href="/contact">
                <Button className="bg-oxblood hover:bg-oxblood/90 text-white font-bold py-3">
                  Contact Support <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}
