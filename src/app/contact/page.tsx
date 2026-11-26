import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { constructMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";
import { Mail, Clock, MapPin, Globe, ShieldCheck, Instagram, Linkedin, Facebook } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Contact Studio | CreativeZefa",
  description:
    "Connect with CreativeZefa for project discussions, production file inquiries, and creative collaboration.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Contact Us", href: "/contact" }]} />

          <div className="mt-8 max-w-4xl space-y-6">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Connect With CreativeZefa.
            </h1>
            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              Have questions about file preparation, production capabilities, or custom project collaborations? Our team is available to assist.
            </p>
          </div>
        </MainContainer>
      </section>

      <SectionContainer background="default">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Contact Information & Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Global Studio Headquarters
                </h2>
                <p className="mt-2 text-sm text-secondary-text leading-relaxed">
                  We serve clients internationally across North America, Europe, Australia, and worldwide with prompt communication and structured deliveries.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-secondary-muted">
                      Official Domain
                    </h3>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      https://creativezefa.art
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-secondary-muted">
                      Instagram Official
                    </h3>
                    <a
                      href={SITE_CONFIG.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-accent hover:underline mt-0.5 block"
                    >
                      @creativezefa
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-secondary-muted">
                      LinkedIn Official
                    </h3>
                    <a
                      href={SITE_CONFIG.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-accent hover:underline mt-0.5 block"
                    >
                      Huzaifa Naeem • CreativeZefa
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center shrink-0">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-secondary-muted">
                      Facebook Official
                    </h3>
                    <a
                      href={SITE_CONFIG.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-accent hover:underline mt-0.5 block"
                    >
                      fb.com/creativezefa
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-secondary-muted">
                      Direct Email Inquiries
                    </h3>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="text-sm font-semibold text-white hover:text-accent transition-colors mt-0.5 block"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                    <p className="text-xs text-secondary-muted mt-1">
                      Direct form messages are delivered straight to our studio inbox.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-secondary-muted">
                      Operating Hours
                    </h3>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {SITE_CONFIG.contact.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-background-secondary border border-border text-accent flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-secondary-muted">
                      Worldwide Client Services
                    </h3>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {SITE_CONFIG.contact.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-background-secondary border border-border border-l-4 border-l-accent flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-xs text-secondary-text leading-relaxed">
                  <strong>Production Privacy:</strong> All client assets, artwork files, and trademarked materials remain strictly confidential under our standard Non-Disclosure guidelines.
                </p>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7 bg-card p-7 sm:p-10 rounded-2xl border border-border shadow-card-subtle">
              <div className="mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-secondary-text mt-1">
                  Fill out the form below and our studio team will follow up promptly.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </MainContainer>
      </SectionContainer>
    </div>
  );
}
