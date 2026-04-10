import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import { FadeIn, PageWrapper } from "@/components/animations";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-[50vh] bg-surface-base text-surface-light flex items-center justify-center overflow-hidden pt-16 md:pt-0">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-3xl mx-auto px-4 md:px-8 text-center py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-surface-light mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-text-light">
            We're here to help. Reach out with questions about products, customization, shipping, sizing, or anything else. We respond within 24 hours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Quick Contact Methods ─────────────────────────────────────────────────────
function QuickContactMethods() {
  const methods = [
    {
      icon: Mail,
      label: "Email Support",
      value: "support@motogripgear.com",
      action: "mailto:support@motogripgear.com",
      actionText: "Email Us",
      description: "Send us your question, and we'll respond within 24 hours with detailed help.",
    },
    {
      icon: Phone,
      label: "Call Us",
      value: "+44 (0)20 XXXX XXXX",
      action: "tel:+442012345678",
      actionText: "Call Now",
      description: "Speak directly with our team Mon–Fri 9am–6pm GMT • Sat 10am–4pm GMT",
    },
    {
      icon: MessageCircle,
      label: "Live Chat",
      value: "Available Mon–Fri",
      action: "#",
      actionText: "Open Chat",
      description: "Real-time chat with our team for quick questions about products and customization.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-muted">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light text-center mb-16">
          Get in Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {methods.map((method, idx) => {
            const Icon = method.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-surface-base rounded-lg p-6 border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
              >
                <Icon className="w-8 h-8 text-brand-accent mb-4" />
                <h3 className="font-heading text-lg font-semibold text-surface-light mb-2">
                  {method.label}
                </h3>
                <p className="text-brand-accent font-semibold mb-3 text-sm">
                  {method.value}
                </p>
                <p className="text-text-light text-sm mb-4 leading-relaxed">
                  {method.description}
                </p>
                <a href={method.action} className="text-brand-accent text-sm font-semibold hover:text-brand-accent/80 transition-colors">
                  {method.actionText} →
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Contact Form ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Product Question",
    message: "",
    gdpr: false,
    marketing: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, type } = e.target;
    const value = type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Please enter a valid email";
    if (formData.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters";
    if (!formData.gdpr) newErrors.gdpr = "You must agree to our privacy policy";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // TODO: Implement contact form submission to backend
      // For now, show success message
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Product Question",
        message: "",
        gdpr: false,
        marketing: false,
      });
      toast.success("Message sent! We'll be in touch within 24 hours.");
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="py-16 md:py-24 bg-surface-base">
      <div className="max-w-2xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light text-center mb-4">
          Send Us a Message
        </h2>
        <p className="text-text-light text-center mb-12">
          Fill out the form below, and we'll get back to you as soon as possible.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <Label htmlFor="name" className="text-surface-light mb-2 block font-semibold">
              Name *
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              className="bg-surface-muted border-brand-accent/20 text-surface-light placeholder-text-secondary focus:border-brand-accent"
            />
            {errors.name && <p className="text-error text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="text-surface-light mb-2 block font-semibold">
              Email *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              className="bg-surface-muted border-brand-accent/20 text-surface-light placeholder-text-secondary focus:border-brand-accent"
            />
            {errors.email && <p className="text-error text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <Label htmlFor="phone" className="text-surface-light mb-2 block font-semibold">
              Phone Number (Optional)
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+44 (0)20 XXXX XXXX"
              value={formData.phone}
              onChange={handleChange}
              className="bg-surface-muted border-brand-accent/20 text-surface-light placeholder-text-secondary focus:border-brand-accent"
            />
          </div>

          {/* Subject */}
          <div>
            <Label htmlFor="subject" className="text-surface-light mb-2 block font-semibold">
              What is this about? *
            </Label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-surface-muted border border-brand-accent/20 rounded-md text-surface-light focus:outline-none focus:border-brand-accent transition-colors"
            >
              <option>Product Question</option>
              <option>Customization Support</option>
              <option>Shipping Inquiry</option>
              <option>Size / Fit Help</option>
              <option>Returns / Warranty</option>
              <option>Partnership / Wholesale</option>
              <option>Other</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <Label htmlFor="message" className="text-surface-light mb-2 block font-semibold">
              Your Message *
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Please describe your question or concern in detail..."
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="bg-surface-muted border-brand-accent/20 text-surface-light placeholder-text-secondary focus:border-brand-accent resize-none"
            />
            {errors.message && <p className="text-error text-sm mt-1">{errors.message}</p>}
          </div>

          {/* Preferred Contact Method */}
          <div>
            <Label className="text-surface-light mb-2 block font-semibold">
              How should we contact you? *
            </Label>
            <div className="space-y-2">
              {["Email", "Phone", "WhatsApp"].map(method => (
                <label key={method} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="contactMethod"
                    value={method}
                    defaultChecked={method === "Email"}
                    className="w-4 h-4 accent-brand-accent"
                  />
                  <span className="text-text-light">{method}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Privacy Consent */}
          <div className="flex items-start gap-3">
            <input
              id="gdpr"
              name="gdpr"
              type="checkbox"
              checked={formData.gdpr}
              onChange={handleChange}
              className="w-5 h-5 accent-brand-accent mt-1"
            />
            <label htmlFor="gdpr" className="text-text-light text-sm">
              I have read the <a href="/privacy" className="text-brand-accent hover:underline">Privacy Policy</a> and agree to MotoGrip contacting me about my inquiry. *
            </label>
          </div>
          {errors.gdpr && <p className="text-error text-sm">{errors.gdpr}</p>}

          {/* Marketing Consent */}
          <div className="flex items-start gap-3">
            <input
              id="marketing"
              name="marketing"
              type="checkbox"
              checked={formData.marketing}
              onChange={handleChange}
              className="w-5 h-5 accent-brand-accent mt-1"
            />
            <label htmlFor="marketing" className="text-text-light text-sm">
              Yes, I'd like to receive emails about leather care tips, new products, and exclusive offers. You can unsubscribe at any time.
            </label>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white py-6 rounded-md font-semibold transition-all duration-200 text-lg"
          >
            {submitted ? (
              <span className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Message Sent!
              </span>
            ) : (
              "Send Message"
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}

// ── Store Locator Section ─────────────────────────────────────────────────────
function StoreLocator() {
  const stores = [
    {
      region: "USA",
      locations: [
        {
          name: "New York",
          address: "[PLACEHOLDER: 123 Example Street, Manhattan, New York, NY 10001, USA]",
          phone: "[PLACEHOLDER: +1 (212) 555-1234]",
          hours: "Mon–Fri 10am–6pm EST • Sat 11am–5pm EST • Sun Closed",
        },
        {
          name: "Los Angeles",
          address: "[PLACEHOLDER: 456 Example Boulevard, Los Angeles, CA 90001, USA]",
          phone: "[PLACEHOLDER: +1 (213) 555-5678]",
          hours: "Mon–Fri 10am–7pm PST • Sat 10am–6pm PST • Sun 12–5pm PST",
        },
      ],
    },
    {
      region: "UK",
      locations: [
        {
          name: "London",
          address: "[PLACEHOLDER: 789 Example Lane, London, W1A 1AA, UK]",
          phone: "[PLACEHOLDER: +44 (0)20 7555 1234]",
          hours: "Mon–Sat 10am–6pm GMT • Sun 12–5pm GMT",
        },
        {
          name: "Manchester",
          address: "[PLACEHOLDER: 321 Example Street, Manchester, M1 1AB, UK]",
          phone: "[PLACEHOLDER: +44 (0)161 555 5678]",
          hours: "Mon–Fri 10am–6pm GMT • Sat 10am–5pm GMT • Sun Closed",
        },
      ],
    },
    {
      region: "EU",
      locations: [
        {
          name: "Berlin",
          address: "[PLACEHOLDER: 654 Example Strasse, Berlin 10115, Germany]",
          phone: "[PLACEHOLDER: +49 (0)30 555 1234]",
          hours: "Mon–Sat 10am–6pm CET • Sun Closed",
        },
        {
          name: "Amsterdam",
          address: "[PLACEHOLDER: 987 Example Gracht, Amsterdam 1012 AZ, Netherlands]",
          phone: "[PLACEHOLDER: +31 (0)20 555 5678]",
          hours: "Mon–Sat 10am–6pm CET • Sun 12–5pm CET",
        },
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-muted">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light text-center mb-16">
          Visit Us In Person
        </h2>
        <p className="text-text-light text-center mb-16 text-lg">
          We have physical locations across the USA, UK, and Europe. Stop by to design your custom jacket on our 3D configurator or chat with our team.
        </p>

        <div className="space-y-12">
          {stores.map((region, ridx) => (
            <div key={ridx}>
              <h3 className="font-heading text-2xl font-bold text-surface-light mb-6">
                {region.region} Stores
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {region.locations.map((store, sidx) => (
                  <motion.div
                    key={sidx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: sidx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-surface-base rounded-lg p-6 border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
                  >
                    <h4 className="font-heading text-xl font-semibold text-surface-light mb-4">
                      {store.name}
                    </h4>
                    <div className="space-y-3 text-text-light text-sm mb-4">
                      <p>
                        <strong className="text-surface-light">Address:</strong>
                        <br />
                        {store.address}
                      </p>
                      <p>
                        <strong className="text-surface-light">Phone:</strong> {store.phone}
                      </p>
                      <p>
                        <strong className="text-surface-light">Hours:</strong>
                        <br />
                        {store.hours}
                      </p>
                    </div>
                    <a href="#" className="text-brand-accent text-sm font-semibold hover:text-brand-accent/80 transition-colors">
                      Get Directions →
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ Section ───────────────────────────────────────────────────────────────
function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "What's the best way to reach support?",
      a: "Email is fastest for detailed inquiries—we respond within 24 hours. For urgent issues (order problems, missing packages), call during business hours (Mon–Fri 9am–6pm GMT). Live chat available Mon–Fri during business hours for quick questions.",
    },
    {
      q: "Do you have a return policy?",
      a: "Yes. 30-day satisfaction guarantee. If you're not completely happy with your purchase for any reason, ship it back for a full refund. UK/EU: Free (prepaid label included). USA: Prepaid USPS label included in package.",
    },
    {
      q: "Can I customize a jacket in your store?",
      a: "Absolutely! Visit any of our stores (New York, Los Angeles, London, Manchester, Berlin, Amsterdam) to design your custom jacket on our 3D configurator. Our team is available to answer questions and help with fit.",
    },
    {
      q: "How long does shipping take?",
      a: "Standard shipping: 5–7 business days to USA, UK, and EU. Express shipping: 2–3 business days to major cities. Next-day delivery: Available to London, Manchester, New York, Los Angeles (order by 2pm GMT for same-day processing).",
    },
    {
      q: "What's your warranty?",
      a: "Lifetime warranty on craftsmanship. If a seam fails, zipper breaks, or hardware snaps due to manufacturing defect, we repair or replace it for free.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-base">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-surface-light text-center mb-16">
          Common Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="bg-surface-muted rounded-lg border border-brand-accent/20 hover:border-brand-accent/50 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <h3 className="font-heading font-semibold text-surface-light">
                  {faq.q}
                </h3>
                <span className={`text-brand-accent transition-transform ${openIdx === idx ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>

              {openIdx === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4 border-t border-brand-accent/10"
                >
                  <p className="text-text-light leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Main Contact Page ─────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <PageWrapper>
      <SEOHead
        title="Contact MotoGrip Gear | Leather Jacket Support"
        description="Get in touch with MotoGrip Gear. 24-hour support for orders, customization, sizing, and warranty. Live chat available. Serving US, UK, and EU riders."
        keywords="motorcycle gear support, leather jacket help, customer service, sizing guide, warranty support, contact motorcycle brand"
        canonical="/contact/"
        ogImage="https://motogripgear.com/images/og/contact-og.webp"
        ogType="website"
        faq={[
          {
            question: "What is the return policy?",
            answer: "MotoGrip Gear offers a 30-day return policy on all items. Products must be in original condition with all tags attached. Once approved, we provide a prepaid return label."
          },
          {
            question: "How long does shipping take?",
            answer: "Shipping times vary by location: US orders typically arrive in 2-3 business days, UK orders in 2-3 days, and EU orders in 5-7 business days."
          },
          {
            question: "Can I customize my jacket?",
            answer: "Yes! Use our 3D Customizer tool to design your perfect jacket. Choose colors, materials, patches, and hardware in real-time. See your design before you buy."
          },
          {
            question: "Do you offer international shipping?",
            answer: "Yes, we ship to the US, UK, EU, and most countries worldwide. Standard international shipping is available, with multi-currency payment options via Stripe."
          },
          {
            question: "What is your warranty?",
            answer: "All MotoGrip Gear leather jackets come with a lifetime warranty on stitching. We guarantee hand-stitched seams against defects for the life of the product."
          }
        ]}
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Contact", item: "/contact/" }
        ]}
      />

      <HeroSection />
      <QuickContactMethods />
      <ContactForm />
      <StoreLocator />
      <FAQSection />
    </PageWrapper>
  );
}
