import React from "react";
import Link from "next/link";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { IconByName } from "@/components/ui/IconByName";
import { Accordion } from "@/components/ui/Accordion";
import { Check, ShieldCheck, ArrowRight, Layers, Building2, Workflow, BookOpen } from "lucide-react";
import type { ServiceItem } from "@/types";
import { getServiceBySlug } from "@/data/services";
import { getBlogsByServiceSlug } from "@/data/blogs";
import { VideoShowcase } from "@/components/sections/VideoShowcase";

interface ServiceDetailLayoutProps {
  service: ServiceItem;
}

export const ServiceDetailLayout: React.FC<ServiceDetailLayoutProps> = ({ service }) => {
  const relatedServices = service.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean) as ServiceItem[];
  const relatedBlogs = getBlogsByServiceSlug(service.slug);

  const faqAccordionItems = service.faqs.map((f, i) => ({
    id: `faq-${i}`,
    title: f.question,
    content: f.answer,
  }));

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.title, href: `/services/${service.slug}` },
            ]}
          />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent" size="md">
                {service.category}
              </Badge>
              <div className="flex items-center gap-1.5 text-xs text-secondary-text">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>Production-Ready Guarantee</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {service.heroHeading}
            </h1>

            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              {service.fullDescription}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button href="/request-a-quote" variant="accent" size="lg">
                <span>Start a Project for {service.title}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact Studio
              </Button>
            </div>
          </div>
        </MainContainer>
      </section>

      {/* 2. Visual Composition & Features Matrix */}
      <SectionContainer background="default">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Features List */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider">
                <IconByName name={service.iconName} className="w-4 h-4" />
                <span>Core Technical Specifications</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Engineered for Commercial Production
              </h2>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                We eliminate the friction between creative ideas and real-world machinery. Every asset is calibrated for its target production technology.
              </p>

              <ul className="space-y-3.5 pt-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="text-sm sm:text-base text-white">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits & Deliverables Box */}
            <div className="lg:col-span-5 space-y-8 bg-card p-7 sm:p-8 rounded-2xl border border-border">
              <div>
                <h3 className="text-lg font-bold text-white mb-4">
                  Commercial Business Benefits
                </h3>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary-text">
                      <span className="text-accent font-bold">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {service.deliverables && (
                <div className="pt-6 border-t border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-accent" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                      Standard Client Deliverables
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.deliverables.map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-lg bg-background-secondary border border-border text-xs font-medium text-secondary-text"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </MainContainer>
      </SectionContainer>

      {/* 3. How It Works (Step-by-Step for this service) */}
      {service.howItWorks && service.howItWorks.length > 0 && (
        <SectionContainer background="muted">
          <MainContainer>
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-2">
                <Workflow className="w-4 h-4" />
                <span>Production Workflow</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                How We Deliver {service.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-secondary-text">
                A structured 4-step pipeline designed for zero misprints, fast turnarounds, and complete client satisfaction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.howItWorks.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-2xl bg-card border border-border space-y-3"
                >
                  <span className="text-2xl font-black text-accent">{step.step}</span>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="text-xs text-secondary-text leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Video Showcase for Vector / Artwork related services */}
            {(service.slug === "vector-artwork" || service.slug === "raster-to-vector") && (
              <div className="mt-14">
                <VideoShowcase />
              </div>
            )}
          </MainContainer>
        </SectionContainer>
      )}

      {/* 4. Industries Served */}
      {service.industriesServed && service.industriesServed.length > 0 && (
        <SectionContainer background="default">
          <MainContainer>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-2">
                  <Building2 className="w-4 h-4" />
                  <span>Target Sectors</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Industries We Support with {service.title}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {service.industriesServed.map((industry) => (
                <div
                  key={industry}
                  className="p-5 rounded-xl bg-card border border-border text-center space-y-1"
                >
                  <p className="text-sm font-bold text-white">{industry}</p>
                  <p className="text-[11px] text-secondary-muted">Commercial Partnership</p>
                </div>
              ))}
            </div>
          </MainContainer>
        </SectionContainer>
      )}

      {/* 5. Service-Specific FAQs */}
      {faqAccordionItems.length > 0 && (
        <SectionContainer background="muted">
          <MainContainer size="narrow">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                Technical Clarity
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Frequently Asked Questions About {service.title}
              </h2>
            </div>

            <Accordion items={faqAccordionItems} />
          </MainContainer>
        </SectionContainer>
      )}

      {/* 6. Related Technical Blog Guides */}
      {relatedBlogs.length > 0 && (
        <SectionContainer background="default">
          <MainContainer>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4" />
                  <span>Production Knowledge Base</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Technical Guides for {service.title}
                </h3>
              </div>
              <Link
                href="/blog"
                className="text-xs sm:text-sm font-semibold text-accent hover:underline inline-flex items-center gap-1"
              >
                <span>All Blog Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedBlogs.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/blog/${blog.slug}`}
                  className="p-6 rounded-2xl border border-border bg-card hover:border-accent/50 transition-colors space-y-2.5 group"
                >
                  <div className="flex items-center justify-between text-xs text-secondary-muted">
                    <span className="font-bold text-accent">{blog.category}</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h4 className="text-base font-bold text-white group-hover:text-accent transition-colors">
                    {blog.title}
                  </h4>
                  <p className="text-xs text-secondary-text line-clamp-2 leading-relaxed">
                    {blog.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent pt-1">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </MainContainer>
        </SectionContainer>
      )}

      {/* 7. Related Production Services */}
      {relatedServices.length > 0 && (
        <SectionContainer background="muted">
          <MainContainer>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Related Production Services
                </h3>
                <p className="text-xs sm:text-sm text-secondary-text">
                  Complementary creative and manufacturing capabilities
                </p>
              </div>
              <Link
                href="/services"
                className="text-xs sm:text-sm font-semibold text-accent hover:underline inline-flex items-center gap-1"
              >
                <span>View All 17 Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <div
                  key={rel.id}
                  className="p-6 rounded-2xl border border-border bg-card hover:border-border-hover transition-colors space-y-2.5"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <IconByName name={rel.iconName} className="w-4 h-4 text-accent" />
                    <span className="text-xs font-semibold uppercase text-secondary-muted">
                      {rel.category}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white">
                    <Link href={`/services/${rel.slug}`} className="hover:text-accent">
                      {rel.title}
                    </Link>
                  </h4>
                  <p className="text-xs text-secondary-text line-clamp-2 leading-relaxed">
                    {rel.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </MainContainer>
        </SectionContainer>
      )}

      {/* 7. Conversion CTA */}
      <CTASection
        title={`Ready to Start Your ${service.title} Project?`}
        description="Connect with our specialists for technical consultation, precision samples, and transparent timelines."
      />
    </div>
  );
};
