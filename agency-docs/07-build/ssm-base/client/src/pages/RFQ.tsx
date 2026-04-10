import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  FileText,
  Globe,
  MessageCircle,
  Package,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEOHead from "@/components/SEOHead";
import { PageWrapper } from "@/components/animations";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

const productTypes = [
  "Hunting Wear",
  "Sports Wear",
  "Ski Wear",
  "Tech Wear",
  "Streetwear",
  "Martial Arts Wear",
  "Security Uniforms",
  "Mixed / Multiple Categories",
  "Other (specify in notes)",
];

const quantities = [
  "50-100 pieces",
  "100-300 pieces",
  "300-500 pieces",
  "500-1,000 pieces",
  "1,000-5,000 pieces",
  "5,000-10,000 pieces",
  "10,000+ pieces",
];

const brandingMethods = [
  "Embroidery",
  "Screen Printing",
  "DTF / DTG",
  "Sublimation",
  "Woven Labels / Hangtags",
  "Mixed Branding Methods",
  "Need Recommendation",
];

const targetMarkets = [
  "United States",
  "United Kingdom",
  "European Union",
  "Canada",
  "Australia",
  "Middle East",
  "Multiple Markets",
];

const timelines = [
  "ASAP (Rush Order)",
  "2-4 weeks",
  "4-6 weeks",
  "6-8 weeks",
  "8-12 weeks",
  "Flexible / No Rush",
];

const services = [
  "Custom Manufacturing",
  "Private Label",
  "Sample Development",
  "Bulk Production",
  "Tech Pack Review",
  "Design Consultation",
];

const benefits = [
  { icon: Clock, text: "Response within 24 business hours" },
  { icon: Package, text: "Sample-first workflow before bulk production" },
  { icon: Shield, text: "Private label and custom branding support" },
  { icon: Globe, text: "Export planning for air, sea, and DDP programs" },
];

const nextSteps = [
  "We review your product type, quantity, and destination market.",
  "We reply with sample timing, MOQ guidance, and the right next step.",
  "If needed, we ask for your tech pack, reference photos, or size chart.",
];

type SubmissionMode = "quick" | "detailed";

type FormState = {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  productType: string;
  quantity: string;
  timeline: string;
  serviceType: string;
  fabricPreference: string;
  brandingMethod: string;
  targetMarket: string;
  budgetRange: string;
  description: string;
  productReference: string;
};

const initialFormState: FormState = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  country: "",
  website: "",
  productType: "",
  quantity: "",
  timeline: "",
  serviceType: "",
  fabricPreference: "",
  brandingMethod: "",
  targetMarket: "",
  budgetRange: "",
  description: "",
  productReference: "",
};

function buildProjectNotes(form: FormState, mode: SubmissionMode) {
  const sections = [
    form.productReference ? `Product reference: ${form.productReference}` : null,
    form.targetMarket ? `Target market: ${form.targetMarket}` : null,
    form.brandingMethod ? `Branding method: ${form.brandingMethod}` : null,
    form.description ? `Project notes: ${form.description}` : null,
    `Submission type: ${mode === "quick" ? "Quick Quote" : "Detailed RFQ"}`,
  ].filter(Boolean);

  return sections.join("\n");
}

export default function RFQ() {
  const [submittedMode, setSubmittedMode] = useState<SubmissionMode | null>(null);
  const [form, setForm] = useState<FormState>(initialFormState);
  const [prefillApplied, setPrefillApplied] = useState(false);

  const submitRFQ = trpc.rfq.submit.useMutation({
    onSuccess: (_data, variables) => {
      setSubmittedMode(variables.description?.includes("Submission type: Detailed RFQ") ? "detailed" : "quick");
      toast.success("Your quote request has been submitted. We will respond within 24 business hours.");
    },
    onError: () => {
      toast.error("Failed to submit. Please try again or contact us directly on WhatsApp.");
    },
  });

  useEffect(() => {
    if (prefillApplied || typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const nextValues: Partial<FormState> = {};

    const productType = params.get("productType");
    const productReference = params.get("productRef");
    const quantity = params.get("quantity");

    if (productType) nextValues.productType = productType;
    if (productReference) nextValues.productReference = productReference;
    if (quantity) nextValues.quantity = quantity;

    if (Object.keys(nextValues).length > 0) {
      setForm((prev) => ({ ...prev, ...nextValues }));
    }

    setPrefillApplied(true);
  }, [prefillApplied]);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submitQuote = (mode: SubmissionMode) => {
    const requiredFields: Array<keyof FormState> = ["companyName", "contactName", "email", "productType", "quantity", "country"];
    const missingField = requiredFields.find((field) => !form[field]?.trim());

    if (missingField) {
      toast.error("Please complete the core buyer and project fields before submitting.");
      return;
    }

    submitRFQ.mutate({
      companyName: form.companyName,
      contactName: form.contactName,
      email: form.email,
      phone: form.phone || undefined,
      country: form.country,
      website: form.website || undefined,
      productType: form.productType,
      quantity: form.quantity,
      timeline: form.timeline || undefined,
      serviceType: form.serviceType || undefined,
      fabricPreference: form.fabricPreference || undefined,
      customizationType: [form.brandingMethod, form.serviceType].filter(Boolean).join(" | ") || undefined,
      budgetRange: form.budgetRange || undefined,
      description: buildProjectNotes(form, mode),
      howHeard: undefined,
    });
  };

  const whatsappHref = `https://wa.me/923022922242?text=${encodeURIComponent(
    `Hello Sialkot Sample Masters, I need a quote for ${form.productType || "custom apparel"}. Quantity: ${form.quantity || "not finalized yet"}. Delivery country: ${form.country || "not shared yet"}.`
  )}`;

  if (submittedMode) {
    return (
      <>
        <SEOHead title="Quote Request Submitted | Sialkot Sample Masters" canonical="/rfq" />
        <main className="min-h-screen flex items-center justify-center pt-20 px-4 bg-background">
          <div className="max-w-2xl text-center">
            <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-gold" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Quote Request Received</h1>
            <p className="text-muted-foreground mb-6">
              Your {submittedMode === "quick" ? "quick quote" : "detailed RFQ"} is in. Our team will review your quantity, product type, and destination market and reply within <strong className="text-foreground">24 business hours</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-8">
              {nextSteps.map((step) => (
                <div key={step} className="bg-card border border-border rounded-sm p-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <Button className="bg-[#25D366] text-white hover:bg-[#1ea855] font-condensed font-bold tracking-widest uppercase text-sm px-6 py-3 h-auto rounded-sm">
                  Open WhatsApp
                </Button>
              </a>
              <Link href="/tech-pack">
                <Button variant="outline" className="border-gold/30 text-gold hover:bg-gold/5 font-condensed font-semibold tracking-widest uppercase text-sm px-6 py-3 h-auto rounded-sm bg-transparent">
                  Build a Tech Pack
                </Button>
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <PageWrapper>
      <SEOHead
        title="Start a Quick Quote | Sialkot Sample Masters"
        description="Start a fast quote request for custom apparel manufacturing. Share product type, quantity, branding method, and delivery country for a 24-hour response."
        keywords="quick quote apparel manufacturer, RFQ clothing manufacturing Pakistan, private label apparel quote, custom garment quote Sialkot"
        canonical="/rfq"
      />

      <section className="relative pt-32 pb-16 bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold font-condensed font-semibold tracking-widest uppercase text-sm mb-3">Sprint 2 Quote Funnel</p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Start a <span className="text-gradient-gold italic">Quick Quote</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Start with the shortest path first. Share your product type, quantity, branding method, and delivery country and we will guide the right sampling or quoting next step.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8 text-[11px] font-condensed font-semibold tracking-[0.18em] uppercase text-foreground/80">
            {["24h response", "MOQ from 50 pcs", "Sample in 7-10 days", "Private label support"].map((item) => (
              <span key={item} className="border border-border bg-background px-4 py-2 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 pb-5 border-b border-border">
                <div>
                  <p className="text-gold font-condensed font-semibold tracking-widest uppercase text-xs mb-2">Quick Quote Form</p>
                  <h2 className="font-serif text-3xl font-bold text-foreground">Core Buyer Details</h2>
                </div>
                <p className="text-sm text-muted-foreground max-w-sm">
                  This is the fastest path for first contact. If you need a more technical quote, use the detailed section below after filling these fields.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm mb-1.5 block">Company Name <span className="text-gold">*</span></Label>
                  <Input value={form.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="Your brand or company name" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Contact Name <span className="text-gold">*</span></Label>
                  <Input value={form.contactName} onChange={(e) => update("contactName", e.target.value)} placeholder="Your full name" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Email Address <span className="text-gold">*</span></Label>
                  <Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@brand.com" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Phone / WhatsApp</Label>
                  <Input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 234 567 8900" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Product Type <span className="text-gold">*</span></Label>
                  <Select value={form.productType} onValueChange={(value) => update("productType", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select product type" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {productTypes.map((item) => (
                        <SelectItem key={item} value={item}>{item}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Quantity <span className="text-gold">*</span></Label>
                  <Input
                    value={form.quantity}
                    onChange={(e) => update("quantity", e.target.value)}
                    placeholder={quantities[0]}
                  />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Branding Method</Label>
                  <Select value={form.brandingMethod} onValueChange={(value) => update("brandingMethod", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select branding method" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {brandingMethods.map((item) => (
                        <SelectItem key={item} value={item}>{item}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Target Market</Label>
                  <Select value={form.targetMarket} onValueChange={(value) => update("targetMarket", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select target market" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {targetMarkets.map((item) => (
                        <SelectItem key={item} value={item}>{item}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Delivery Country <span className="text-gold">*</span></Label>
                  <Input value={form.country} onChange={(e) => update("country", e.target.value)} placeholder="United States" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Product Reference</Label>
                  <Input value={form.productReference} onChange={(e) => update("productReference", e.target.value)} placeholder="Product page, sample name, or reference image note" />
                </div>
              </div>

              <div className="mt-4">
                <Label className="text-sm mb-1.5 block">Project Notes</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Tell us what you need: style, fabric feel, fit, reference photo, logo placements, packaging, or any deadlines."
                  className="min-h-[120px]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 pt-5 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Need a fast answer first? Submit this quick quote now, then add technical details below if needed.
                </p>
                <Button
                  onClick={() => submitQuote("quick")}
                  disabled={submitRFQ.isPending}
                  className="bg-gold text-background hover:bg-gold/90 font-condensed font-bold tracking-widest uppercase text-sm px-8 py-3 h-auto rounded-sm"
                >
                  {submitRFQ.isPending ? "Submitting..." : "Submit Quick Quote"}
                  {!submitRFQ.isPending && <ArrowRight className="ml-2 w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div className="bg-card border border-border rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4 mb-6 pb-5 border-b border-border">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-gold font-condensed font-semibold tracking-widest uppercase text-xs mb-2">Detailed RFQ</p>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Add More Production Detail</h2>
                  <p className="text-sm text-muted-foreground">
                    Use this section when you already know your timeline, fabric, service type, budget range, or website reference.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm mb-1.5 block">Website / Instagram</Label>
                  <Input value={form.website} onChange={(e) => update("website", e.target.value)} placeholder="https://yourbrand.com" />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Required Timeline</Label>
                  <Select value={form.timeline} onValueChange={(value) => update("timeline", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeline" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {timelines.map((item) => (
                        <SelectItem key={item} value={item}>{item}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Service Required</Label>
                  <Select value={form.serviceType} onValueChange={(value) => update("serviceType", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {services.map((item) => (
                        <SelectItem key={item} value={item}>{item}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Budget Range</Label>
                  <Input value={form.budgetRange} onChange={(e) => update("budgetRange", e.target.value)} placeholder="e.g. $5,000-$10,000" />
                </div>
                <div className="sm:col-span-2">
                  <Label className="text-sm mb-1.5 block">Fabric Preference</Label>
                  <Input value={form.fabricPreference} onChange={(e) => update("fabricPreference", e.target.value)} placeholder="e.g. 400 GSM French Terry, 4-way stretch poly-spandex, ripstop" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 pt-5 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  If you already have references or a tech pack, this detailed submission gives us a cleaner handoff into pricing and sampling.
                </p>
                <Button
                  onClick={() => submitQuote("detailed")}
                  disabled={submitRFQ.isPending}
                  variant="outline"
                  className="border-gold/30 text-gold hover:bg-gold/5 font-condensed font-semibold tracking-widest uppercase text-sm px-8 py-3 h-auto rounded-sm bg-transparent"
                >
                  Submit Detailed RFQ
                </Button>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-card border border-border rounded-sm p-6">
              <h3 className="font-condensed font-bold text-foreground uppercase tracking-widest text-xs mb-4">
                What Happens Next
              </h3>
              <div className="space-y-4">
                {benefits.map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <item.icon className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-sm p-6">
              <h3 className="font-condensed font-bold text-foreground uppercase tracking-widest text-xs mb-4">
                Best Entry Points
              </h3>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  Use <strong className="text-foreground">Quick Quote</strong> when you know the product type, quantity, and delivery country.
                </p>
                <p>
                  Use <strong className="text-foreground">Detailed RFQ</strong> when you also know fabric, target market, or budget range.
                </p>
                <p>
                  Use <strong className="text-foreground">Tech Pack Builder</strong> when your project needs structured specs, measurements, and branding placements.
                </p>
              </div>
              <div className="mt-5">
                <Link href="/tech-pack">
                  <Button variant="outline" className="w-full border-gold/30 text-gold hover:bg-gold/5 font-condensed font-semibold tracking-widest uppercase text-xs px-4 py-3 h-auto rounded-sm bg-transparent">
                    Build Tech Pack
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-card border border-border rounded-sm p-6">
              <h3 className="font-condensed font-bold text-foreground uppercase tracking-widest text-xs mb-4">
                Prefer WhatsApp?
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                If you want a faster back-and-forth, send your category and target quantity directly on WhatsApp.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-condensed font-bold tracking-widest uppercase text-xs px-4 py-3 rounded-sm hover:bg-[#1ea855] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
    </PageWrapper>
  );
}
