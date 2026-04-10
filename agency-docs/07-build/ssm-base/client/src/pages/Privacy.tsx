import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { FadeIn, PageWrapper } from "@/components/animations";
import { ArrowRight } from "lucide-react";

export default function Privacy() {
  return (
    <PageWrapper>
      <SEOHead
        title="Privacy Policy | MotoGrip Gear Legal"
        description="MotoGrip Gear privacy policy: GDPR compliant, Stripe secure payments, data protection, cookies. Full transparency on how we handle rider and customer information."
        keywords="privacy policy, GDPR, data protection, privacy, terms"
        canonical="/privacy/"
        ogType="website"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Privacy Policy", item: "/privacy/" }
        ]}
      />

      <section className="relative pt-24 pb-16 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-oxblood font-condensed font-semibold tracking-widest uppercase text-sm mb-3">Trust & Transparency</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Privacy <span className="text-oxblood italic">Policy</span>
            </h1>
            <div className="w-20 h-1 bg-oxblood mx-auto" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6">
              Effective Date: April 1, 2026. Last Updated: April 10, 2026.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <FadeIn>
            <div className="prose-custom max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                MotoGrip Gear Ltd ("we," "us," "our," or "Company") respects your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website www.motogripgear.com (the "Site") and use our services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our Site.
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground mb-2">Information You Provide Directly</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Account Registration:</strong> Name, email, password, billing address, shipping address, phone number</span></li>
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Orders & Purchases:</strong> Payment information (processed securely via Stripe; we do not store full card numbers), order details, product preferences</span></li>
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Contact & Support:</strong> Email, name, phone, message content when contacting our support team</span></li>
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Newsletter:</strong> Email address when subscribing to our leather care tips and product announcements</span></li>
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>3D Configurator:</strong> Your custom jacket design preferences (colors, materials, patches, hardware)</span></li>
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Reviews & Feedback:</strong> Customer reviews, ratings, photos, testimonials</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">Information Collected Automatically</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Cookies & Tracking:</strong> Browser type, IP address, pages visited, time spent on site, referring URL</span></li>
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Analytics:</strong> Google Analytics data (aggregated, anonymized)</span></li>
                    <li className="flex gap-3"><span className="text-oxblood mt-1">•</span> <span><strong>Device Information:</strong> Device type, operating system, mobile device ID</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
              <div className="space-y-2 text-muted-foreground">
                <p>We use your information to:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Process orders and send confirmation emails</span></li>
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Ship products and provide tracking information</span></li>
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Respond to customer support inquiries within 24 hours</span></li>
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Send newsletter emails (if you opted in) with leather care tips and product announcements</span></li>
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Improve our Site and services based on user behavior and feedback</span></li>
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Prevent fraud and ensure security</span></li>
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Comply with legal obligations (tax, customs, etc.)</span></li>
                  <li className="flex gap-3"><span className="text-oxblood">•</span> <span>Personalize your shopping experience (saved designs, wishlist, recommended products)</span></li>
                </ul>
              </div>
              <p className="text-muted-foreground mt-4"><strong>Marketing Communications:</strong> We will only send marketing emails if you've opted in. You can unsubscribe from any email by clicking "Unsubscribe" at the bottom.</p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">3. How We Share Your Information</h2>
              <p className="text-muted-foreground mb-4">We do NOT sell your personal data. We share information only in these cases:</p>
              <ul className="space-y-2 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Service Providers:</strong> Stripe (payments), Google Analytics (analytics), Mailchimp (email), Hostinger (hosting), AWS (storage)</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Legal Requirement:</strong> If required by law, court order, or government request</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Business Transfer:</strong> If MotoGrip is acquired or merged, your data may be transferred to the acquirer</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Your Consent:</strong> With your explicit permission</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">4. Data Retention</h2>
              <ul className="space-y-2 text-muted-foreground ml-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Account Data:</strong> Kept for as long as your account is active, plus 7 years for tax purposes</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Order Data:</strong> Kept for 7 years (required by UK/EU tax law)</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Newsletter:</strong> Kept until you unsubscribe</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Cookies:</strong> Deleted according to browser settings (typically 1–2 years)</span></li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">5. Your Rights (GDPR / UK Data Protection)</h2>
              <p className="text-muted-foreground mb-4">You have the right to:</p>
              <ul className="space-y-2 text-muted-foreground ml-4 mb-4">
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Access:</strong> Request a copy of your personal data</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Correct:</strong> Update inaccurate information</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Delete:</strong> Request deletion of your data (with exceptions for legal retention)</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Restrict Processing:</strong> Limit how we use your data</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Data Portability:</strong> Receive your data in a portable format</span></li>
                <li className="flex gap-3"><span className="text-oxblood">•</span> <span><strong>Withdraw Consent:</strong> Unsubscribe from marketing emails anytime</span></li>
              </ul>
              <p className="text-muted-foreground"><strong>To exercise these rights, contact:</strong> support@motogripgear.com with "Data Subject Request" in the subject line.</p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">6. Security</h2>
              <p className="text-muted-foreground">
                Your payment information is encrypted via SSL (secure connection). MotoGrip uses industry-standard security measures. However, no online transmission is 100% secure. Use strong passwords and do not share login credentials.
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">7. Contact Us</h2>
              <p className="text-muted-foreground mb-2"><strong>Email:</strong> support@motogripgear.com</p>
              <p className="text-muted-foreground mb-2"><strong>Response Time:</strong> 24–48 hours</p>
              <p className="text-muted-foreground">For questions about this Privacy Policy or your data, please contact us using the email above.</p>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="bg-oxblood/10 border border-oxblood/30 rounded-sm p-6 sm:p-8 text-center">
              <p className="text-foreground font-bold mb-4">Questions about your privacy or data?</p>
              <Link href="/contact">
                <Button className="bg-oxblood hover:bg-oxblood/90 text-white font-bold py-3">
                  Contact Our Team <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}
