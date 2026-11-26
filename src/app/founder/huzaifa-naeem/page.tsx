import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { FounderProfile } from "@/components/founder/FounderProfile";
import { Button } from "@/components/ui/Button";
import { constructMetadata, generatePersonSchema } from "@/lib/seo";
import {
  Sparkles,
  PenTool,
  Scissors,
  Layers,
  Code,
  ArrowRight,
  Quote,
} from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Huzaifa Naeem | Founder of CreativeZefa",
  description:
    "Meet Huzaifa Naeem, Founder of CreativeZefa. Leading an international creative agency specializing in precision vector artwork, machine embroidery digitizing, prepress engineering, and web development.",
  path: "/founder/huzaifa-naeem",
});

export default function FounderPage() {
  const personSchema = generatePersonSchema();

  const leadershipPillars = [
    {
      icon: PenTool,
      title: "Manual Bezier Vector Precision",
      desc: "Championing 100% hand-drawn vector paths with optimized node counts, closed curves, and plotter-tested geometry to prevent manufacturing failures.",
    },
    {
      icon: Scissors,
      title: "Production-Calibrated Digitizing",
      desc: "Setting industrial standards for embroidery stitch density, underlay architecture, and fabric pull compensation across cap, flat, and 3D puff formats.",
    },
    {
      icon: Layers,
      title: "Commercial Prepress & Separation",
      desc: "Enforcing color separation rigor, CMYK/Pantone calibrations, and white underbase choke parameters for flawless textile and print production.",
    },
    {
      icon: Code,
      title: "High-Performance Digital Architecture",
      desc: "Bridging physical apparel craftsmanship with modern Next.js and Shopify web engineering that achieves top-tier Core Web Vitals.",
    },
  ];

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs
            items={[
              { label: "About", href: "/about" },
              { label: "Huzaifa Naeem", href: "/founder/huzaifa-naeem" },
            ]}
          />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Founder &amp; Creative Director</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Huzaifa Naeem
            </h1>

            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              Founder of CreativeZefa. Uniting creative artistic direction with the rigorous engineering standards of commercial apparel decoration, industrial print manufacturing, and modern software development.
            </p>
          </div>
        </MainContainer>
      </section>

      {/* Main Profile Section */}
      <SectionContainer background="default">
        <MainContainer>
          <FounderProfile showFullBio={true} showCta={false} />
        </MainContainer>
      </SectionContainer>

      {/* Leadership Philosophy & Vision */}
      <SectionContainer background="muted">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <div className="p-8 sm:p-10 rounded-2xl bg-card border border-border space-y-6 shadow-card-subtle relative overflow-hidden">
                <Quote className="w-12 h-12 text-accent/20 absolute -top-2 -right-2" />
                <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                  Founder&apos;s Statement
                </span>
                <blockquote className="text-lg sm:text-xl font-medium text-white leading-relaxed italic">
                  &ldquo;A great design that fails on the press, tears fabric in an embroidery hoop, or crashes on a mobile browser is not a finished design. True creative craftsmanship requires mastering the physical and digital medium of production.&rdquo;
                </blockquote>
                <div className="pt-2 border-t border-border">
                  <p className="text-sm font-bold text-white">Huzaifa Naeem</p>
                  <p className="text-xs text-accent">Founder, CreativeZefa</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                The CreativeZefa Mandate
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Eliminating the Gap Between Art and Production
              </h2>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                Before founding CreativeZefa, Huzaifa identified a pervasive inefficiency throughout the global design landscape: creative studios produced striking mockups, but apparel decorators, screen printers, and embroidery shops spent countless hours manually fixing broken vectors, correcting color separations, and repathing stitch files.
              </p>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                CreativeZefa was engineered to be the definitive solution to that problem. By leading a multidisciplinary team with unified technical guidelines, Huzaifa ensures every client receives master files that perform seamlessly on commercial machines, laser cutters, web servers, and marketing campaigns worldwide.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Button href="/services" variant="accent" size="md">
                  <span>Explore Agency Capabilities</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button href="/contact" variant="outline" size="md">
                  <span>Get in Touch</span>
                </Button>
              </div>
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* Strategic Technical Pillars */}
      <SectionContainer background="default">
        <MainContainer>
          <SectionHeading
            badge="Engineering Standards"
            title="Strategic Leadership Pillars"
            description="The core production principles Huzaifa Naeem instills across every creative engagement."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadershipPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-card border border-border space-y-4 hover:border-border-hover transition-colors shadow-card-subtle"
                >
                  <div className="w-12 h-12 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* CTA */}
      <CTASection
        title="Collaborate Directly With Huzaifa &amp; The CreativeZefa Team"
        description="Ready to elevate your brand with production-grade vector artwork, digitizing, or custom digital experiences? Let's connect."
        primaryCtaText="Start a Project"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="Contact Studio"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
