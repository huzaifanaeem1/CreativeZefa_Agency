import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { portfolioData } from "@/data/portfolio";
import { faqsData } from "@/data/faqs";
import { blogPostsData } from "@/data/blogs";
import { constructMetadata } from "@/lib/seo";
import {
  ArrowRight,
  Layers,
  Palette,
  PenTool,
  Printer,
  Scissors,
  Shield,
  Code,
  Video,
  Share2,
  Building2,
  Check,
  ExternalLink,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "CreativeZefa | Manual Vector Tracing, Embroidery Digitizing & Web Agency",
  description:
    "CreativeZefa is a global creative agency trusted across the USA, UK & worldwide for 100% manual bezier vector tracing, commercial embroidery digitizing (DST/PES), DTF prepress, custom 3D logo design, video editing, and high-speed Next.js web development.",
  path: "/",
});

export default function HomePage() {
  // Nine primary services for Section 03
  const primaryServices = [
    {
      title: "Graphic Design",
      slug: "graphic-design",
      icon: Palette,
      desc: "High-impact visual communication, brand collateral, and publication layouts engineered for modern businesses.",
    },
    {
      title: "Vector Artwork & Conversion",
      slug: "vector-artwork",
      icon: PenTool,
      desc: "Manual pixel-perfect redraws and mathematical bezier vectors optimized for cutting plotters, lasers, and presses.",
    },
    {
      title: "Print-Ready Artwork",
      slug: "print-ready-artwork",
      icon: Printer,
      desc: "Commercial prepress, Pantone spot colors, CMYK color profiles, and traps configured to eliminate press downtime.",
    },
    {
      title: "Embroidery Digitizing",
      slug: "embroidery-digitizing",
      icon: Scissors,
      desc: "Flawless stitch-path digitized files (DST, PES, EXP) with custom underlays and puff 3D compensation.",
    },
    {
      title: "Custom Embroidery Patches",
      slug: "embroidery-patches",
      icon: Shield,
      desc: "Embroidered, woven, and PVC patch production design with merrowed edges and laser cut-lines.",
    },
    {
      title: "DTF & Screen Printing",
      slug: "dtf-printing",
      icon: Layers,
      desc: "White ink underbase choke, halftone fades, and spot color separations for vibrant textile production.",
    },
    {
      title: "Web Development",
      slug: "web-development",
      icon: Code,
      desc: "High-performance digital web platforms and custom Shopify storefronts engineered with Next.js.",
    },
    {
      title: "AI Videos & Animation",
      slug: "ai-cinematic-videos",
      icon: Video,
      desc: "Generative AI cinematic brand visuals, 2D/3D motion graphics, and high-converting commercial storytelling.",
    },
    {
      title: "Social Media Management",
      slug: "social-media-management",
      icon: Share2,
      desc: "Strategic content calendars, aesthetic feed harmonization, and viral short-form video creative.",
    },
  ];

  // Featured Work (Balanced across Web, Embroidery, Vector Tracing, 3D Logo Design)
  const featuredWork = [
    portfolioData.find((p) => p.slug === "type-blog-publishing-platform"),
    portfolioData.find((p) => p.slug === "3d-metallic-luxury-emblem"),
    portfolioData.find((p) => p.slug === "dragon-mascot-raster-to-vector-redraw"),
    portfolioData.find((p) => p.slug === "harley-davidson-heritage-patch"),
    portfolioData.find((p) => p.slug === "rezupro-ai-resume-builder"),
    portfolioData.find((p) => p.slug === "3d-beveled-gold-corporate-mark"),
  ].filter((p): p is typeof portfolioData[number] => Boolean(p));

  // Industries (Section 06)
  const industries = [
    { title: "Printing Companies", desc: "Prepress, color separation & gang sheet nesting" },
    { title: "Apparel Brands", desc: "Streetwear graphics, tech packs & merchandise art" },
    { title: "Embroidery Businesses", desc: "Production stitch files with zero thread breaks" },
    { title: "E-commerce Brands", desc: "Next.js & Shopify stores with fast loading speeds" },
    { title: "Startups", desc: "Complete visual identities and digital launch kits" },
    { title: "Small Businesses", desc: "Commercial graphic collateral and web presence" },
    { title: "Marketing Agencies", desc: "Scalable white-label vector and motion production" },
    { title: "Corporate Businesses", desc: "Editorial publications and brand identity guidelines" },
  ];

  // Process Steps (Section 07)
  const processSteps = [
    { num: "01", name: "Discover", desc: "We analyze reference assets, physical garment specs, machinery types, and target goals." },
    { num: "02", name: "Plan", desc: "We structure the technical roadmap, establish dimensions, color separations, or code architecture." },
    { num: "03", name: "Create", desc: "Our specialists manually draw bezier curves, program stitch paths, or build responsive UI components." },
    { num: "04", name: "Review", desc: "Files undergo digital preflight, sew-out simulation, and client feedback refinements." },
    { num: "05", name: "Deliver", desc: "Production-ready master packages (AI, DST, PDF/X, Next.js code) are handed off." },
    { num: "06", name: "Support", desc: "We remain on standby for machine operator adjustments or ongoing campaign assets." },
  ];

  // General FAQs preview (Section 09)
  const homeFaqs = faqsData.slice(0, 5).map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
  }));

  return (
    <div className="min-h-screen" suppressHydrationWarning>
      {/* ========================================================
          SECTION 01 — HERO (Animated Studio Background + Floating Icons)
          ======================================================== */}
      <HeroSection />

      {/* ========================================================
          SECTION 02 — INTRODUCTION
          ======================================================== */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                Full-Service Creative Partnership
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                More Than Just a Design Studio.
              </h2>
              <p className="text-base sm:text-lg text-secondary-text leading-relaxed">
                CreativeZefa is a full-service creative agency helping businesses, printing companies, and brands transform ideas into professional visual and digital solutions.
              </p>
              <p className="text-sm sm:text-base text-secondary-muted leading-relaxed">
                While traditional agencies deliver unprintable concepts, we build with manufacturing and digital code in mind. From day one, your visual assets are prepared with exact vector nodes, color separations, stitch densities, and responsive performance.
              </p>
              <div className="pt-2">
                <Button href="/about" variant="outline" size="md">
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 rounded-2xl bg-card border border-border space-y-4">
              <h3 className="text-base font-bold text-white uppercase tracking-wider text-accent border-b border-border pb-3">
                The CreativeZefa Difference
              </h3>
              <ul className="space-y-3.5">
                {[
                  "Led by founder Huzaifa Naeem with end-to-end technical oversight",
                  "17 specialized services spanning design, prepress, embroidery & web",
                  "100% manual vector redraws with zero automated trace errors",
                  "Production-ready stitch files tested for commercial embroidery machines",
                  "High-speed modern Next.js web applications with 95+ Core Web Vitals",
                ].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-secondary-text">
                    <span className="w-4 h-4 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 03 — SERVICES OVERVIEW (Nine Primary Services)
          ======================================================== */}
      <SectionContainer background="muted">
        <MainContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <SectionHeading
                badge="Comprehensive Capabilities"
                title="Creative Solutions Under One Roof."
                description="Explore our primary creative, manufacturing prepress, embroidery, and digital engineering specializations."
                align="left"
                className="mb-0"
              />
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent hover:underline shrink-0"
            >
              <span>View All 17 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {primaryServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.slug}
                  className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-card border border-border hover:border-border-hover hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-background-secondary border border-border flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-accent transition-colors">
                      <Link href={`/services/${service.slug}`} className="focus:outline-none">
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-secondary-text leading-relaxed line-clamp-3">
                      {service.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/50 flex items-center gap-1.5 text-xs font-semibold text-accent group-hover:translate-x-1 transition-transform">
                    <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-1">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 04 — FEATURED WORK
          ======================================================== */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <SectionHeading
                badge="Curated Portfolio"
                title="Selected Creative Work."
                description="Explore recent case studies across apparel graphics, vector redraws, embroidery stitch files, and web builds."
                align="left"
                className="mb-0"
              />
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent hover:underline shrink-0"
            >
              <span>View Complete Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredWork.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-accent/40 hover:shadow-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-background-secondary">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 z-10">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-background/90 text-accent border border-border">
                        {item.category}
                      </span>
                    </div>
                    {item.liveUrl && (
                      <div className="absolute top-3 right-3 z-10">
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-md border border-accent/40 text-accent text-[11px] font-bold shadow hover:bg-accent hover:text-background transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                          <span>Live Site</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-2">
                    <div className="flex items-center justify-between text-xs text-secondary-muted">
                      <span>{item.client || "Studio Project"}</span>
                      <span>{item.year || "2024"}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-accent transition-colors leading-snug">
                      {item.liveUrl ? (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:underline"
                        >
                          <span>{item.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                        </a>
                      ) : (
                        <Link href="/portfolio">{item.title}</Link>
                      )}
                    </h3>
                    <p className="text-xs text-secondary-text line-clamp-2 leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-accent hover:underline inline-flex items-center gap-1"
                      >
                        <span>Visit Live Website</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <Link
                        href="/request-a-quote"
                        className="font-semibold text-secondary-text hover:text-white inline-flex items-center gap-1"
                      >
                        <span>Inquire Project</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                    <span className="text-[11px] text-secondary-muted font-mono">
                      {item.tags[0]}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 05 — WHY CREATIVEZEFA (Editorial Visual Composition)
          ======================================================== */}
      <SectionContainer background="muted">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-accent block">
                The Agency Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Creative Thinking. <br />
                <span className="text-accent">Technical Precision.</span>
              </h2>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                We believe that great creative design only reaches its true potential when executed with flawless technical accuracy. That is why we bridge artistry with machine engineering.
              </p>
              <div className="pt-2">
                <Button href="/our-process" variant="outline" size="md">
                  <span>Explore Our 6-Step Workflow</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>

            {/* Editorial Feature Highlights (Not an overcrowded grid) */}
            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  title: "Multiple Services Under One Roof",
                  desc: "Eliminate fragmented communication by managing graphics, vectors, digitizing, print prep, and web under a single team.",
                },
                {
                  title: "Production-Focused Expertise",
                  desc: "We understand pull compensation, ink opacity, white underbase choke, and code minification at an industrial level.",
                },
                {
                  title: "Detail-Oriented Execution",
                  desc: "Every vector node is calibrated, every stitch path is optimized, and every line of code is type-checked.",
                },
                {
                  title: "Professional Communication",
                  desc: "Direct, transparent dialogue with clear milestone updates, honest scheduling, and zero guesswork.",
                },
                {
                  title: "Flexible Creative Solutions",
                  desc: "From standalone 24-hour rush redraws to complete multi-month brand development pipelines.",
                },
                {
                  title: "Worldwide Collaboration",
                  desc: "Serving apparel decorators, commercial print shops, and digital businesses across the USA, UK, and worldwide.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-card border border-border flex items-start gap-4 hover:border-border-hover transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-accent/15 text-accent text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-secondary-text mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 06 — INDUSTRIES WE SERVE
          ======================================================== */}
      <SectionContainer background="default">
        <MainContainer>
          <SectionHeading
            badge="Target Sectors"
            title="Creative Solutions for Every Business."
            description="We partner with diverse businesses requiring production-calibrated artwork and modern digital experiences."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="p-6 rounded-2xl bg-card border border-border hover:border-border-hover hover:shadow-card-subtle transition-all duration-200 space-y-2"
              >
                <div className="w-10 h-10 rounded-lg bg-background-secondary border border-border flex items-center justify-center text-accent">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white pt-1">{ind.title}</h3>
                <p className="text-xs text-secondary-text leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 07 — OUR PROCESS (Timeline)
          ======================================================== */}
      <SectionContainer background="muted">
        <MainContainer>
          <SectionHeading
            badge="Structured Delivery"
            title="From First Idea to Final Delivery."
            description="A clear 6-stage workflow ensuring every project is delivered on schedule with production integrity."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="p-7 rounded-2xl bg-card border border-border space-y-3"
              >
                <span className="text-3xl font-black text-accent">{step.num}</span>
                <h3 className="text-lg font-bold text-white">{step.name}</h3>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 08 — PRODUCTION BLOG & GUIDES
          ======================================================== */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Technical Blog &amp; SEO Guides</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Vector, Embroidery &amp; Web Production Insights
              </h2>
              <p className="mt-2 text-sm sm:text-base text-secondary-text max-w-2xl">
                Learn how manual bezier vector tracing, DST digitizing, DTF prepress, and Next.js engineering eliminate costly production errors.
              </p>
            </div>
            <Button href="/blog" variant="outline" size="md">
              <span>Explore All Guides</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {blogPostsData.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-[#3C9E61]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block relative aspect-[16/10] bg-background-secondary overflow-hidden"
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-secondary-muted">
                      <span className="font-bold text-[#3C9E61]">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#3C9E61] transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="text-xs text-secondary-text line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-bold text-[#3C9E61] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                    <Link
                      href={`/services/${post.relatedServiceSlugs[0]}`}
                      className="text-[11px] text-secondary-muted hover:text-white transition-colors"
                    >
                      Related Service →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 09 — FAQ PREVIEW
          ======================================================== */}
      <SectionContainer background="muted">
        <MainContainer size="narrow">
          <SectionHeading
            badge="Client Inquiries"
            title="Common Questions."
            description="Clear answers regarding our turnarounds, file formats, and technical standards."
          />

          <Accordion items={homeFaqs} />

          <div className="mt-10 text-center">
            <Button href="/faq" variant="outline" size="md">
              View All Frequently Asked Questions
            </Button>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* ========================================================
          SECTION 09 — FINAL CTA
          ======================================================== */}
      <CTASection
        title="Have an Idea? Let's Create Something Great."
        description="Tell us about your project and discover how CreativeZefa can help bring your ideas to life."
        primaryCtaText="Start a Project"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="Contact Us"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
