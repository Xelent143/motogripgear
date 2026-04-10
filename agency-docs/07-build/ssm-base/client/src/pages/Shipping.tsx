import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { FadeIn, PageWrapper } from "@/components/animations";
import { ArrowRight, Truck, Package, MapPin, Clock } from "lucide-react";

export default function Shipping() {
  return (
    <PageWrapper>
      <SEOHead
        title="Shipping & Returns | MotoGrip Gear Policy"
        description="Free worldwide shipping on orders over $150. 30-day returns, lifetime warranty on stitching. Estimated delivery: US 2-3 days, UK 2-3 days, EU 5-7 days."
        keywords="shipping policy, returns policy, free shipping, warranty, motorcycle gear returns"
        canonical="/shipping/"
        ogType="website"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Shipping & Returns", item: "/shipping/" }
        ]}
      />

      <section className="relative pt-24 pb-16 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-oxblood font-condensed font-semibold tracking-widest uppercase text-sm mb-3">Delivery & Returns</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Shipping & <span className="text-oxblood italic">Returns</span>
            </h1>
            <div className="w-20 h-1 bg-oxblood mx-auto" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6">
              Fast, reliable shipping worldwide with free returns within 30 days. We stand behind every jacket with our satisfaction guarantee.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-oxblood/10 rounded-sm">
                    <Truck className="w-6 h-6 text-oxblood" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Express Shipping</h2>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>2-3 business days</strong> to major cities in USA, UK, EU</p>
                  <p>Premium tracking and insurance included with every order</p>
                  <p>Next-day delivery available to selected cities for orders placed by 2pm GMT</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-oxblood/10 rounded-sm">
                    <Clock className="w-6 h-6 text-oxblood" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Standard Shipping</h2>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>5-7 business days</strong> to USA, UK, EU</p>
                  <p>Full tracking and insurance included</p>
                  <p>Perfect for planned purchases at a lower cost</p>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-oxblood/10 rounded-sm">
                    <MapPin className="w-6 h-6 text-oxblood" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">In-Store Pickup</h2>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>Same-day or next-day collection</strong> at our city locations</p>
                  <p>Available in London, Manchester, New York, Los Angeles, Berlin, Amsterdam</p>
                  <p>Design in-store on our 3D configurator with expert guidance</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-oxblood/10 rounded-sm">
                    <Package className="w-6 h-6 text-oxblood" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Shipping Guarantee</h2>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>We guarantee delivery</strong> of every order</p>
                  <p>Lost packages replaced at no cost</p>
                  <p>Full tracking and insurance with every shipment</p>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="bg-oxblood/5 border border-oxblood/20 rounded-sm p-8 mb-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Destination Shipping Times</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="font-bold text-foreground mb-3">United Kingdom</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>Express:</strong> 2–3 days</li>
                  <li><strong>Standard:</strong> 5–7 days</li>
                  <li><strong>In-Store Pickup:</strong> Next day</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-foreground mb-3">United States</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>Express:</strong> 2–3 days</li>
                  <li><strong>Standard:</strong> 5–7 days</li>
                  <li><strong>In-Store Pickup:</strong> Same day</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-foreground mb-3">European Union</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>Express:</strong> 2–3 days</li>
                  <li><strong>Standard:</strong> 5–7 days</li>
                  <li><strong>In-Store Pickup:</strong> Next day</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">30-Day Satisfaction Guarantee</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>If you're not completely satisfied with your jacket for any reason, return it within 30 days of delivery for a full refund.</p>
                  <p><strong>What we ask:</strong> Jacket must be unworn and in original packaging with all tags attached.</p>
                  <p><strong>Return Shipping:</strong> We provide prepaid return labels to UK/EU customers. USA customers receive a prepaid USPS label.</p>
                  <p><strong>Refunds:</strong> Processed within 7–10 business days of receiving your return.</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Lifetime Warranty on Craftsmanship</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>Every MotoGrip jacket comes with a lifetime warranty on craftsmanship. If a seam fails, zipper breaks, or hardware snaps due to manufacturing defect, we'll repair or replace it for free—for life.</p>
                  <p><strong>To claim warranty:</strong> Email support@motogripgear.com with photos and your order number. We'll assess and arrange repair or replacement at no cost.</p>
                  <p><strong>Not covered:</strong> Normal wear, accidental damage, misuse, improper care, or alterations by third parties.</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Custom Jacket Orders</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>Custom-designed jackets have a 24-hour cancellation window from order confirmation. After that, your jacket will be manufactured and cannot be cancelled or returned, except in cases of manufacturing defect.</p>
                  <p>However, our 30-day satisfaction guarantee still applies. If your custom jacket has a manufacturing defect or flaw, we'll repair or replace it.</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-card border border-border rounded-sm p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">International Orders</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>Customs & Duties:</strong> For orders outside USA/UK/EU, you are responsible for any applicable customs duties or import taxes based on your country's regulations.</p>
                  <p><strong>Tracking:</strong> All international orders include full tracking and insurance.</p>
                  <p><strong>Delivery Delays:</strong> While we estimate 5–7 business days for standard shipping, customs clearance in your country may add 1–2 additional days.</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-oxblood/10 border border-oxblood/30 rounded-sm p-6 sm:p-8 text-center">
                <p className="text-foreground font-bold mb-6">Questions about shipping or returns?</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/contact">
                    <Button className="bg-oxblood hover:bg-oxblood/90 text-white font-bold py-3">
                      Contact Shipping Team <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/locations/london">
                    <Button variant="outline" className="border-oxblood/30 text-oxblood hover:bg-oxblood/5 font-semibold py-3">
                      Visit a Store
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
