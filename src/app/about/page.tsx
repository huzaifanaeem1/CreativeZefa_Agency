import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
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
  Target,
  Compass,
  Layers,
  ArrowRight,
  Shield,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "About CreativeZefa | Founded by Huzaifa Naeem",
  description:
    "Learn about CreativeZefa, our story, mission, vision, core values, creative approach, and meet our founder Huzaifa Naeem.",
  path: "/about",
});

export default function AboutPage() {
  const personSchema = generatePersonSchema();

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "About CreativeZefa", href: "/about" }]} />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About CreativeZefa</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              A Global Creative Agency Built on Engineering &amp; Aesthetic Precision
            </h1>

            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              CreativeZefa was established to eliminate the friction between innovative creative design and the rigorous technical demands of modern manufacturing and digital production.
            </p>
          </div>
        </MainContainer>
      </section>

      {/* Who We Are & Our Story */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Who We Are */}
            <div className="space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Multidisciplinary Creative Engineers
              </h2>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                We are an international creative agency led by founder Huzaifa Naeem. We unite senior vector illustrators, prepress color separation technicians, machine digitizing craftspeople, and modern software engineers under one roof.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  "Specialized focus on high-precision commercial vector artwork",
                  "Expertise across DTF, screen printing, and industrial embroidery machinery",
                  "Next-generation web development and AI-assisted multimedia production",
                  "Global client delivery serving apparel brands, agencies, and manufacturers",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary-text">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Story */}
            <div className="p-8 rounded-2xl bg-card border border-border space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                Our Story
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Born From a Passion for Production-First Design
              </h3>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                In the design industry, a recurring dilemma plagued brands: agencies would design visually stunning concepts that were unprintable, suffered from thread breaks during embroidery, or ground web applications to a crawl.
              </p>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                Huzaifa Naeem founded CreativeZefa to solve this exact dilemma. By uniting master vector artists, commercial prepress specialists, embroidery digitizers, and software engineers, we provide a unified partner that respects the craft of production as much as the art of design.
              </p>
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* Our Mission & Our Vision */}
      <SectionContainer background="muted">
        <MainContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="p-8 rounded-2xl bg-card border border-border space-y-4 shadow-card-subtle">
              <div className="w-12 h-12 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                Our Mission
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Empowering Brands with Frictionless Production Art
              </h3>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                Our mission is to deliver mathematically flawless creative and technical digital assets that go straight from our screens to commercial machinery and digital platforms with zero errors, zero delays, and zero compromises in quality.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 rounded-2xl bg-card border border-border space-y-4 shadow-card-subtle">
              <div className="w-12 h-12 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                Our Vision
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                The Global Benchmark for Creative Engineering
              </h3>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                Our vision is to be the international standard-bearer for digital artwork and creative execution—recognized globally as the agency that seamlessly harmonizes creative innovation with industrial production standards.
              </p>
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* Our Core Values */}
      <SectionContainer background="default">
        <MainContainer>
          <SectionHeading
            badge="Guiding Principles"
            title="Our Core Values"
            description="These fundamental principles guide every anchor point we place, every stitch we map, and every line of code we ship."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Mathematical Precision",
                desc: "We do not guess bezier curves or underlays. Every path and node is calibrated for its final output medium.",
                icon: Shield,
              },
              {
                title: "Production Respect",
                desc: "We understand the constraints of embroidery needles, ink viscosity, and browser rendering engines.",
                icon: Layers,
              },
              {
                title: "Client Transparency",
                desc: "We communicate clearly, deliver on promised schedules, and offer straight-forward itemized project proposals.",
                icon: Target,
              },
              {
                title: "Continuous Innovation",
                desc: "We actively incorporate generative AI storytelling and modern frameworks while honoring classic design rules.",
                icon: Lightbulb,
              },
            ].map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-card border border-border space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-background-secondary border border-border text-accent flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white">{val.title}</h4>
                  <p className="text-xs text-secondary-text leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* The CreativeZefa Difference */}
      <SectionContainer background="muted">
        <MainContainer>
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
              Competitive Edge
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              What Makes CreativeZefa Different
            </h2>
            <p className="mt-3 text-sm text-secondary-text">
              Comparing standard design agencies vs. the CreativeZefa production methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-7 sm:p-8 rounded-2xl bg-card border border-border space-y-4">
              <h3 className="text-lg font-bold text-red-400">
                Traditional Design Agencies
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-secondary-muted">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Deliver RGB mockups with no color separation or trap knowledge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Use auto-trace vectorizing that results in jagged paths and plotter failure</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Outsource embroidery digitizing to third parties with frequent thread breaks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Build websites with bloated page-builders that achieve poor PageSpeed scores</span>
                </li>
              </ul>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-card border border-border border-l-4 border-l-accent space-y-4">
              <h3 className="text-lg font-bold text-accent">
                The CreativeZefa Standard
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-white">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Press-ready CMYK, Pantone spot-color channels, and bleed separation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>100% manual vector redraw with minimal nodes and closed plotter curves</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Machine-tested DST/PES stitch files with custom fabric pull compensation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Next.js App Router and clean TypeScript engineering with 95+ Core Web Vitals</span>
                </li>
              </ul>
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* Methodology & Services Overview */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Creative Approach */}
            <div className="p-8 rounded-2xl bg-card border border-border space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                Methodology
              </span>
              <h3 className="text-2xl font-bold text-white">
                Our Creative Approach
              </h3>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                Every project follows a rigorous 6-step framework: <strong>Discover</strong>, <strong>Plan</strong>, <strong>Create</strong>, <strong>Review</strong>, <strong>Deliver</strong>, and <strong>Support</strong>.
              </p>
              <div className="pt-2">
                <Link
                  href="/our-process"
                  className="text-xs font-semibold text-accent inline-flex items-center gap-1 hover:underline"
                >
                  <span>Explore the complete 6-stage process</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Services Overview */}
            <div className="space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                Capabilities
              </span>
              <h2 className="text-3xl font-extrabold text-white">
                Our Services Overview
              </h2>
              <p className="text-sm text-secondary-text leading-relaxed">
                CreativeZefa offers 17 interconnected services across Design &amp; Branding, Vector &amp; Production, Embroidery, and Digital &amp; Marketing. Our integrated model allows clients to execute multi-channel campaigns without juggling multiple vendors.
              </p>
              <div className="pt-2">
                <Button href="/services" variant="accent" size="md">
                  <span>Explore All 17 Service Offerings</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          MEET OUR FOUNDER (HUZAIFA NAEEM)
          ======================================================== */}
      <SectionContainer background="muted">
        <MainContainer>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
              Studio Leadership
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Meet Our Founder
            </h2>
            <p className="mt-3 text-sm sm:text-base text-secondary-text">
              The creative vision and technical standards behind CreativeZefa.
            </p>
          </div>

          <FounderProfile showFullBio={true} showCta={false} />
        </MainContainer>
      </SectionContainer>

      {/* Final CTA */}
      <CTASection
        title="Let's Collaborate on Your Next Creative Project"
        description="Whether you need precision vector conversions, production-grade embroidery digitizing, or custom web architecture, our team is ready."
        primaryCtaText="Start a Project"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="Contact Us"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
