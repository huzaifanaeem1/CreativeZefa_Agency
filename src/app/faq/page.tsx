import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { FAQClient } from "@/components/faq/FAQClient";
import { faqsData } from "@/data/faqs";
import { constructMetadata, generateFAQSchema } from "@/lib/seo";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Frequently Asked Questions | CreativeZefa Agency",
  description:
    "Find answers to frequently asked questions about CreativeZefa's graphic design, vector artwork, embroidery digitizing, DTF prepress, and web development services.",
  path: "/faq",
});

export default function FAQPage() {
  const faqSchema = generateFAQSchema(faqsData);

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Frequently Asked Questions", href: "/faq" }]} />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Client Knowledge Base</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Frequently Asked Questions.
            </h1>
            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              Find detailed explanations regarding our file formats, embroidery specifications, turnarounds, revisions, and agency workflows across all 10 service divisions.
            </p>
          </div>
        </MainContainer>
      </section>

      {/* Interactive Accordion & Search */}
      <FAQClient faqs={faqsData} />

      {/* CTA */}
      <CTASection
        title="Still Have Questions?"
        description="Our client support team is available to answer any technical or production inquiries."
        primaryCtaText="Contact Studio"
        primaryCtaHref="/contact"
        secondaryCtaText="Start a Project"
        secondaryCtaHref="/request-a-quote"
      />
    </div>
  );
}
