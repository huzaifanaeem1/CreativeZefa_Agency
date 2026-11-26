import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { PortfolioShowcase } from "@/components/portfolio/PortfolioShowcase";
import { CTASection } from "@/components/sections/CTASection";
import { portfolioData } from "@/data/portfolio";
import { constructMetadata } from "@/lib/seo";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Creative Agency Portfolio | Embroidery Digitizing, Vector Redraw & Web Platforms",
  description:
    "Explore CreativeZefa's curated international agency showcase: commercial embroidery digitizing, manual vector redraws, brand identities, and high-performance Next.js web applications.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
        <MainContainer>
          <Breadcrumbs items={[{ label: "Portfolio", href: "/portfolio" }]} />

          <div className="mt-8 max-w-4xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Client Deliverables &bull; USA, UK &amp; Global</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Work That Speaks Through <span className="text-accent">Precision &amp; Creativity</span>.
            </h1>
            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              From flawless machine embroidery stitch paths and manual bezier vector conversions to high-converting Next.js digital platforms, explore production-ready creative assets built for brands worldwide.
            </p>
          </div>
        </MainContainer>
      </section>

      {/* Portfolio Showcase with Dynamic Filtering */}
      <SectionContainer background="default">
        <MainContainer>
          <PortfolioShowcase items={portfolioData} />
        </MainContainer>
      </SectionContainer>

      {/* Final CTA */}
      <CTASection
        title="Have a Project in Mind?"
        description="Share your project brief with our creative team for tailored estimates and turnaround schedules."
        primaryCtaText="Start a Project"
        primaryCtaHref="/request-a-quote"
      />
    </div>
  );
}
