import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { IconByName } from "@/components/ui/IconByName";
import {
  blogPostsData,
  getAllBlogSlugs,
  getBlogBySlug,
} from "@/data/blogs";
import { getServiceBySlug } from "@/data/services";
import type { ServiceItem } from "@/types";
import {
  constructMetadata,
  generateBlogPostSchema,
  generateBreadcrumbSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";
import {
  Clock,
  Calendar,
  CheckCircle2,
  Lightbulb,
  ArrowRight,
  Instagram,
  Linkedin,
  Facebook,
  Globe,
  User,
} from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return constructMetadata({
      title: "Article Not Found",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    image: `${SITE_CONFIG.url}${post.coverImage}`,
    keywords: post.keywords,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const linkedServices = post.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter(Boolean) as ServiceItem[];

  const relatedPosts = blogPostsData
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const blogSchema = generateBlogPostSchema(post);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${post.slug}` },
  ]);

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Article Header */}
      <section className="bg-background-secondary pt-8 pb-16 border-b border-border">
        <MainContainer>
          <Breadcrumbs
            items={[
              { label: "Blog", href: "/blog" },
              { label: post.category, href: "/blog" },
            ]}
          />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#3C9E61]/15 border border-[#3C9E61]/30 text-[#3C9E61] font-bold uppercase tracking-wider">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-secondary-muted">
                <Calendar className="w-3.5 h-3.5 text-[#3C9E61]" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 text-secondary-muted">
                <Clock className="w-3.5 h-3.5 text-[#3C9E61]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-secondary-text leading-relaxed">
              {post.excerpt}
            </p>

            {/* Author & Social Link Strip */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border/70">
              <Link
                href={post.author.url}
                className="inline-flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-[#3C9E61]">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-[#3C9E61] transition-colors">
                    {post.author.name}
                  </p>
                  <p className="text-xs text-secondary-muted">
                    {post.author.role}
                  </p>
                </div>
              </Link>

              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-border text-xs font-semibold text-secondary-text hover:text-[#3C9E61] hover:border-[#3C9E61]/40 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-border text-xs font-semibold text-secondary-text hover:text-[#3C9E61] hover:border-[#3C9E61]/40 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </MainContainer>
      </section>

      {/* Main Content + Sidebar */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Article Body */}
            <article className="lg:col-span-8 space-y-10">
              {/* Cover Image */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border bg-card">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              {/* Key Takeaways Box */}
              <div className="p-6 sm:p-8 rounded-2xl bg-card border border-[#3C9E61]/30 space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#3C9E61]">
                  Key Production Takeaways
                </h2>
                <ul className="space-y-2.5">
                  {post.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-white leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3C9E61] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Sections */}
              <div className="space-y-10">
                {post.sections.map((section, sIdx) => (
                  <section key={sIdx} className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-base text-secondary-text leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pt-2">
                        {section.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary-text leading-relaxed"
                          >
                            <span className="text-[#3C9E61] font-bold mt-0.5">
                              •
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.proTip && (
                      <div className="p-5 rounded-xl bg-background-secondary border-l-4 border-[#3C9E61] flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-[#3C9E61] shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-white leading-relaxed">
                          <strong className="text-[#3C9E61]">Studio Pro Tip:</strong>{" "}
                          {section.proTip}
                        </p>
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </article>

            {/* Sidebar: Linked Services & Official Backlinks */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Linked Services Card */}
              <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3C9E61]">
                  Services Covered in This Guide
                </h3>
                <div className="space-y-3">
                  {linkedServices.map((srv) => (
                    <Link
                      key={srv.id}
                      href={`/services/${srv.slug}`}
                      className="block p-4 rounded-xl bg-background-secondary border border-border hover:border-[#3C9E61]/50 transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <IconByName
                            name={srv.iconName}
                            className="w-4 h-4 text-[#3C9E61]"
                          />
                          <span className="text-sm font-bold text-white group-hover:text-[#3C9E61] transition-colors">
                            {srv.title}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-secondary-muted group-hover:text-[#3C9E61]" />
                      </div>
                      <p className="text-xs text-secondary-text mt-1.5 line-clamp-2">
                        {srv.shortDescription}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/request-a-quote"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#3C9E61] text-white text-xs font-bold hover:bg-[#348A54] transition-colors"
                  >
                    <span>Request a Free Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Official Backlinks & Channels */}
              <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  Official CreativeZefa Profiles
                </h3>
                <p className="text-xs text-secondary-text leading-relaxed">
                  Follow our daily vector redraws, embroidery sew-outs, and web engineering launches:
                </p>
                <div className="space-y-2.5">
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-background-secondary border border-border hover:border-[#3C9E61]/40 text-xs font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Instagram className="w-4 h-4 text-[#3C9E61]" />
                      Instagram (@creativezefa)
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-secondary-muted" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-background-secondary border border-border hover:border-[#3C9E61]/40 text-xs font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-[#3C9E61]" />
                      LinkedIn (CreativeZefa)
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-secondary-muted" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-background-secondary border border-border hover:border-[#3C9E61]/40 text-xs font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Facebook className="w-4 h-4 text-[#3C9E61]" />
                      Facebook (/creativezefa)
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-secondary-muted" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-background-secondary border border-border hover:border-[#3C9E61]/40 text-xs font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#3C9E61]" />
                      Behance Portfolio
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-secondary-muted" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* Related Articles */}
      <SectionContainer background="muted">
        <MainContainer>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              More Technical Production Guides
            </h2>
            <Link
              href="/blog"
              className="text-xs sm:text-sm font-bold text-[#3C9E61] hover:underline inline-flex items-center gap-1"
            >
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.slug}`}
                className="p-6 rounded-2xl bg-card border border-border hover:border-[#3C9E61]/40 transition-colors space-y-2.5 group"
              >
                <span className="text-[11px] font-bold text-[#3C9E61]">
                  {rel.category}
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-[#3C9E61] transition-colors line-clamp-2">
                  {rel.title}
                </h3>
                <p className="text-xs text-secondary-text line-clamp-2">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </MainContainer>
      </SectionContainer>

      <CTASection
        title="Ready to Put These Standards Into Production?"
        description="Send us your artwork, embroidery specs, or web project brief and receive a prompt quote."
        primaryCtaText="Start a Project"
        primaryCtaHref="/request-a-quote"
        secondaryCtaText="Contact Studio"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
