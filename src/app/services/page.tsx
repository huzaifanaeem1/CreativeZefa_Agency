import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { CTASection } from "@/components/sections/CTASection";
import { getAllServices } from "@/data/services";
import { constructMetadata } from "@/lib/seo";
import { Sparkles, ShieldCheck } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Creative & Production Services (17 Specializations) | CreativeZefa",
  description:
    "Explore professional design, production, development, and digital solutions from CreativeZefa grouped across 4 core divisions.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getAllServices();

  const categories = [
    {
      name: "Design & Branding" as const,
      label: "CATEGORY A — DESIGN & BRANDING",
      tagline: "Visual identity marks, marketing design, and trendsetting streetwear collections.",
    },
    {
      name: "Vector & Production" as const,
      label: "CATEGORY B — VECTOR & PRODUCTION",
      tagline: "High-precision vector redraws, prepress color separation, and DTF gang sheets.",
    },
    {
      name: "Embroidery" as const,
      label: "CATEGORY C — EMBROIDERY",
      tagline: "Flawless stitch-path digitized files and custom patch production blueprints.",
    },
    {
      name: "Digital & Marketing" as const,
      label: "CATEGORY D — DIGITAL & MARKETING",
      tagline: "High-performance Next.js platforms, Shopify themes, cinematic video & social.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Production Spectrum</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Creative Services Built Around Your Vision.
            </h1>
            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              Explore professional design, production, development, and digital solutions from CreativeZefa. Every service is calibrated for real-world manufacturing and high-converting digital performance.
            </p>
          </div>
        </MainContainer>
      </section>

      {/* Services Catalog Grouped into Category A, B, C, D */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="space-y-20">
            {categories.map((category) => {
              const categoryServices = services.filter((s) => s.category === category.name);
              if (categoryServices.length === 0) return null;

              return (
                <div key={category.name} className="space-y-8">
                  <div className="border-b border-border pb-5">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-1">
                      {category.label}
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                      {category.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-secondary-text mt-1.5">
                      {category.tagline} ({categoryServices.length} specialized capabilities)
                    </p>
                  </div>

                  <ServicesGrid services={categoryServices} />
                </div>
              );
            })}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* Production Guarantee Banner */}
      <SectionContainer background="muted">
        <MainContainer size="narrow" className="text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-card border border-border text-accent flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">
            The CreativeZefa Production Guarantee
          </h2>
          <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
            All files delivered by CreativeZefa are rigorously pre-flighted against industry standards. If a print shop or embroidery machine operator flags a technical issue with our delivered files, we provide priority technical adjustments at no additional charge.
          </p>
        </MainContainer>
      </SectionContainer>

      {/* Conversion CTA */}
      <CTASection
        title="Need a Multi-Service Custom Production Package?"
        description="We tailor comprehensive service packages combining vector graphics, DTF gang sheets, and custom web development."
      />
    </div>
  );
}
