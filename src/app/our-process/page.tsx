import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { constructMetadata } from "@/lib/seo";
import {
  Search,
  Calendar,
  PenTool,
  CheckCircle,
  Truck,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "From First Idea to Final Delivery | CreativeZefa 6-Step Process",
  description:
    "Learn about CreativeZefa's systematic 6-step creative and technical manufacturing workflow: Discover, Plan, Create, Review, Deliver, and Support.",
  path: "/our-process",
});

export default function OurProcessPage() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      icon: Search,
      tagline: "Asset Inspection & Target Parameters",
      desc: "We analyze your design assets, garment blanks, machine types, or digital tech stack to establish exact resolution, stitch, or architectural requirements.",
      details: [
        "Audit of provided reference art, logos, sketches, or mockups",
        "Verification of technical parameters (DPI, stitch count, roll width, mesh count)",
        "Alignment on target delivery timelines and milestone checkpoints",
      ],
    },
    {
      number: "02",
      title: "Plan",
      icon: Calendar,
      tagline: "Roadmap, Color Strategy & Prepress Planning",
      desc: "We plan out layer hierarchy, Pantone/CMYK color formulas, embroidery underlay strategies, or component state trees.",
      details: [
        "Selection of appropriate print process (DTF, Screen, Offset, Embroidery)",
        "Underbase choke calibration and spot color sequence mapping",
        "Component design system and accessibility planning for web projects",
      ],
    },
    {
      number: "03",
      title: "Create",
      icon: PenTool,
      tagline: "Precision Manual Crafting & Engineering",
      desc: "Our senior specialists manually draw bezier vectors, digitize stitch paths with custom pull compensation, or write modular TypeScript code.",
      details: [
        "100% manual vector redrawing with minimal, smooth anchor nodes",
        "Custom fabric-matched underlay and density pathing for embroidery",
        "Accessible, high-performance React component coding in TypeScript",
      ],
    },
    {
      number: "04",
      title: "Review",
      icon: CheckCircle,
      tagline: "Preflight Simulation & Client Proofing",
      desc: "Before any file leaves our studio, it undergoes digital proofing and machine simulation to identify potential production flaws.",
      details: [
        "Virtual 3D sew-out simulation verifying thread trims and jump stitches",
        "Digital press proofing with trim, bleed, and safe-zone validation",
        "Cross-browser and mobile viewport testing across real devices",
      ],
    },
    {
      number: "05",
      title: "Deliver",
      icon: Truck,
      tagline: "Master Packages & Factory Specs",
      desc: "We deliver organized master files with full production documentation, remaining available for machine operator adjustments if needed.",
      details: [
        "Master editable vector files (AI) alongside ready-to-run machine formats (DST, PES)",
        "Detailed color run sheets, thread spec blueprints, and cutline guides",
        "Direct collaboration with your print shop or embroidery machine operator",
      ],
    },
    {
      number: "06",
      title: "Support",
      icon: HeartHandshake,
      tagline: "Continuous Production Partnership",
      desc: "Our commitment extends beyond delivery. We stand behind our files with a technical correction guarantee.",
      details: [
        "Immediate technical adjustments if machine operators request modifications",
        "Secure digital archiving for effortless client re-orders",
        "Ongoing design and digital retainer availability for scaling brands",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Our Process", href: "/our-process" }]} />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Methodology &amp; Precision</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              From First Idea to Final Delivery.
            </h1>
            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              Explore our structured 6-stage production and creative methodology—engineered to ensure every project is delivered on schedule with flawless technical integrity.
            </p>
          </div>
        </MainContainer>
      </section>

      {/* 6 Steps Timeline */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="space-y-10 max-w-4xl mx-auto">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col md:flex-row gap-6 md:gap-8 p-8 sm:p-10 rounded-2xl bg-card border border-border hover:border-border-hover transition-colors"
                >
                  <div className="flex md:flex-col items-center md:items-start justify-between shrink-0">
                    <span className="text-4xl font-black text-accent">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center mt-3">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="space-y-3.5 flex-1">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-secondary-muted block">
                        {step.tagline}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                        {step.title}
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                      {step.desc}
                    </p>

                    <div className="pt-4 border-t border-border">
                      <ul className="space-y-2.5">
                        {step.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2.5 text-xs text-secondary-text">
                            <span className="text-accent font-bold">✓</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* Real Process Video Showcase */}
      <SectionContainer background="muted">
        <MainContainer>
          <VideoShowcase />
        </MainContainer>
      </SectionContainer>

      {/* CTA */}
      <CTASection
        title="Experience the CreativeZefa Process on Your Next Project"
        description="Submit your project details for an evaluation and structured quotation."
        primaryCtaText="Start a Project"
        primaryCtaHref="/request-a-quote"
      />
    </div>
  );
}
