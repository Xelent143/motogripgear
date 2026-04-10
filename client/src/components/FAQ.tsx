import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
  description?: string;
  className?: string;
  showSchema?: boolean;
}

/**
 * FAQ Component with Schema.org markup
 * 
 * SEO Benefits:
 * - Google may show FAQ rich snippets in search results
 * - Improves voice search optimization
 * - Increases CTR with expandable content in SERPs
 * 
 * @see https://schema.org/FAQPage
 * @see https://developers.google.com/search/docs/appearance/structured-data/faqpage
 * 
 * @example
 * <FAQ
 *   title="Frequently Asked Questions"
 *   items={[
 *     { question: "What is your MOQ?", answer: "Our MOQ starts at 50 pieces per style." },
 *     { question: "How long is shipping?", answer: "Shipping takes 7-10 days to USA." }
 *   ]}
 * />
 */
export default function FAQ({
  items,
  title = "Frequently Asked Questions",
  description,
  className,
  showSchema = true,
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Generate FAQPage schema
  const faqSchema = showSchema
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": items.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer,
          },
        })),
      }
    : null;

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (items.length === 0) return null;

  return (
    <>
      {/* JSON-LD Schema */}
      {showSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Visual FAQ Component */}
      <section
        className={cn("py-12", className)}
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-gold mb-4">
              <HelpCircle className="w-5 h-5" />
              <span className="text-sm font-bold uppercase tracking-widest">FAQ</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              {title}
            </h2>
            {description && (
              <p className="text-muted-foreground text-lg">{description}</p>
            )}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="border border-border rounded-lg overflow-hidden bg-card"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                {/* Question */}
                <button
                  onClick={() => toggleQuestion(index)}
                  className={cn(
                    "w-full flex items-center justify-between p-5 text-left transition-colors",
                    "hover:bg-secondary/50",
                    openIndex === index && "bg-secondary/30"
                  )}
                  aria-expanded={openIndex === index}
                >
                  <span
                    itemProp="name"
                    className="font-semibold text-foreground pr-4"
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200",
                      openIndex === index && "rotate-180"
                    )}
                  />
                </button>

                {/* Answer */}
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openIndex === index ? "max-h-96" : "max-h-0"
                  )}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="p-5 pt-0 border-t border-border">
                    <p
                      itemProp="text"
                      className="text-muted-foreground leading-relaxed"
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Predefined FAQ content for common pages
 */
export const FAQ_CONTENT = {
  // Home page FAQ
  home: [
    {
      question: "What is your minimum order quantity (MOQ)?",
      answer:
        "Our MOQ starts at 50 pieces per style for most products. This allows smaller brands to start without massive inventory commitments while still benefiting from wholesale pricing.",
    },
    {
      question: "How long does production and shipping take?",
      answer:
        "Sample production takes 7-10 days, and bulk production takes 3-4 weeks depending on order size. Shipping to USA takes 7-10 days via air freight (DDP), and to Europe takes 10-14 days.",
    },
    {
      question: "Do you offer custom design and branding services?",
      answer:
        "Yes! We offer full OEM/ODM services including custom patterns, fabric sourcing, private labeling, custom packaging, and tech pack development. Our in-house design team can help bring your vision to life.",
    },
    {
      question: "What certifications does your factory have?",
      answer:
        "We are ISO 9001:2015 certified for quality management. We also comply with international standards for textile manufacturing and can provide OEKO-TEX certified fabrics upon request.",
    },
    {
      question: "Which countries do you ship to?",
      answer:
        "We ship worldwide! Our main markets are USA, UK, Canada, Australia, and Europe. We offer DDP (Delivered Duty Paid) shipping to most countries, meaning we handle all customs and duties.",
    },
  ],

  // Shop page FAQ
  shop: [
    {
      question: "How do I get pricing for bulk orders?",
      answer:
        "Submit a Request for Quote (RFQ) through our form with your product specifications, quantities, and any customization requirements. We'll respond within 24 hours with detailed pricing.",
    },
    {
      question: "Can I order samples before placing a bulk order?",
      answer:
        "Absolutely! We encourage sampling to ensure quality meets your standards. Sample pricing starts at $50-100 per style depending on complexity. Sample costs are credited toward your bulk order.",
    },
    {
      question: "What is your quality control process?",
      answer:
        "We implement multi-stage QC: raw material inspection, in-line production checks, and final pre-shipment inspection. We provide QC reports with photos for every production batch.",
    },
    {
      question: "Do you offer eco-friendly or sustainable manufacturing?",
      answer:
        "Yes! We offer sustainable options including organic cotton, recycled polyester, and eco-friendly dyes. Our facility is 80% solar-powered, and we can provide GOTS or OEKO-TEX certifications.",
    },
  ],

  // RFQ page FAQ
  rfq: [
    {
      question: "What information do I need to provide for a quote?",
      answer:
        "Please provide: product type, quantity, fabric preferences, sizing requirements, design files or reference images, target price range, and shipping destination. The more details, the more accurate our quote.",
    },
    {
      question: "How long does it take to receive a quote?",
      answer:
        "We respond to all RFQs within 24 business hours. Complex custom designs may take 48 hours to ensure accurate material and labor costing.",
    },
    {
      question: "Is there a cost for the quote?",
      answer:
        "No, our quotes are completely free with no obligation. We believe in transparent pricing to help you make informed decisions.",
    },
    {
      question: "What payment terms do you offer?",
answer:
        "For new clients, we require 50% deposit to start production and 50% before shipping. For established clients (3+ orders), we can discuss net-30 terms. We accept wire transfer, PayPal, and Letters of Credit for large orders.",
    },
  ],

  // Services page FAQ
  services: [
    {
      question: "What manufacturing services do you offer?",
      answer:
        "We offer end-to-end apparel manufacturing including: pattern making, fabric sourcing, sample development, bulk production, quality control, custom packaging, and global logistics.",
    },
    {
      question: "Can you help with tech pack development?",
      answer:
        "Yes! Our technical team can create professional tech packs from your sketches or reference garments. This includes detailed measurements, construction notes, and material specifications.",
    },
    {
      question: "Do you offer cut-and-sew services?",
      answer:
        "Yes, we provide full CMT (Cut, Make, Trim) services as well as FOB manufacturing. We can work with your provided fabrics or source materials on your behalf.",
    },
    {
      question: "What printing and embellishment options are available?",
      answer:
        "We offer screen printing, DTG (Direct to Garment), sublimation, embroidery (including 3D puff), heat transfer, and woven labels. Our team can recommend the best method for your design.",
    },
  ],
};

/**
 * Hook to get FAQ content for a specific page
 */
export function useFAQ(page: keyof typeof FAQ_CONTENT) {
  return FAQ_CONTENT[page] || [];
}
