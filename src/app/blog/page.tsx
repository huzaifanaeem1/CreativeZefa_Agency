import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { blogPostsData } from "@/data/blogs";
import { constructMetadata, generateBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";
import { Sparkles, Instagram, Linkedin, Facebook, ArrowRight } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Production Artwork, Vector Tracing & Web Engineering Blog | CreativeZefa",
  description:
    "Explore technical guides on manual bezier vector tracing, embroidery digitizing (DST/PES), DTF prepress separations, 3D logo design, and Next.js web development.",
  path: "/blog",
  keywords: [
    "vector tracing blog",
    "embroidery digitizing guide",
    "DTF printing prepress",
    "Next.js web development agency",
    "CreativeZefa insights",
  ],
});

export default function BlogPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
  ]);

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-background-secondary pt-8 pb-16 sm:pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Blog & Guides", href: "/blog" }]} />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Technical Knowledge Base • SEO &amp; Production Guides</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              CreativeZefa Studio Blog &amp; Production Guides.
            </h1>

            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              In-depth technical breakdowns on manual bezier vector tracing, commercial embroidery digitizing, DTF prepress separations, 3D branding, and high-speed Next.js web engineering.
            </p>

            {/* Quick Social & Service Cross-Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/services/vector-artwork"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-card border border-border text-xs font-semibold text-white hover:border-[#3C9E61] hover:text-[#3C9E61] transition-colors"
              >
                <span>Explore Vector Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-card border border-border text-xs font-semibold text-secondary-text hover:text-white hover:border-[#3C9E61] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#3C9E61]" />
                <span>Instagram @creativezefa</span>
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-card border border-border text-xs font-semibold text-secondary-text hover:text-white hover:border-[#3C9E61] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#3C9E61]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-card border border-border text-xs font-semibold text-secondary-text hover:text-white hover:border-[#3C9E61] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5 text-[#3C9E61]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </MainContainer>
      </section>

      {/* Blog Articles List */}
      <SectionContainer background="default">
        <MainContainer>
          <BlogListClient posts={blogPostsData} />
        </MainContainer>
      </SectionContainer>

      <CTASection
        title="Need Production-Ready Vector, Embroidery, or Web Execution?"
        description="Submit your reference artwork or project brief for a structured technical evaluation and quote."
        primaryCtaText="Start a Project"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="View Our Services"
        secondaryCtaHref="/services"
      />
    </div>
  );
}
