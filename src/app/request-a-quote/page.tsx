import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { constructMetadata } from "@/lib/seo";
import { Sparkles, ShieldCheck, Zap } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Start a Project & Request a Quote | CreativeZefa",
  description:
    "Request an itemized proposal for custom vector art, embroidery digitizing, screen printing separations, web development, or video productions.",
  path: "/request-a-quote",
});

export default function RequestAQuotePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-background-secondary pt-8 pb-20 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Start a Project", href: "/request-a-quote" }]} />

          <div className="mt-8 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Itemized Project Proposals</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Start a Project with CreativeZefa.
            </h1>
            <p className="text-base sm:text-xl text-secondary-text leading-relaxed font-normal max-w-3xl">
              Tell us about your project requirements, quantities, and deadlines. Our production team will review your specifications and provide a structured, transparent proposal.
            </p>
          </div>
        </MainContainer>
      </section>

      <SectionContainer background="default">
        <MainContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Column */}
            <div className="lg:col-span-8 bg-card p-7 sm:p-10 rounded-2xl border border-border shadow-card-subtle">
              <QuoteRequestForm />
            </div>

            {/* Sidebar Value & Guarantees */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-7 rounded-2xl bg-card border border-border space-y-4">
                <h3 className="text-base font-bold text-white">
                  What Happens Next?
                </h3>
                <ol className="space-y-3.5 text-xs sm:text-sm text-secondary-text">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-accent/20 text-accent font-bold flex items-center justify-center shrink-0">1</span>
                    <span><strong>Technical Review:</strong> A senior production artist reviews your files and requirements.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-accent/20 text-accent font-bold flex items-center justify-center shrink-0">2</span>
                    <span><strong>Itemized Proposal:</strong> You receive a clear scope with fixed pricing and delivery dates.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-accent/20 text-accent font-bold flex items-center justify-center shrink-0">3</span>
                    <span><strong>Production Kickoff:</strong> Once approved, we begin immediate production and provide status proofs.</span>
                  </li>
                </ol>
              </div>

              <div className="p-7 rounded-2xl bg-background-secondary border border-border space-y-3">
                <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase">
                  <Zap className="w-4 h-4" />
                  <span>Rush Turnaround Available</span>
                </div>
                <h4 className="text-sm font-bold text-white">Have an Urgent Deadline?</h4>
                <p className="text-xs text-secondary-text leading-relaxed">
                  Need embroidery stitch files or vector redraws in 24 hours? Mention your urgent deadline in the project details for priority queuing.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-card border border-border space-y-3">
                <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Confidentiality</span>
                </div>
                <p className="text-xs text-secondary-text leading-relaxed">
                  We respect brand NDAs and never share client vector artwork, embroidery files, or unreleased product designs.
                </p>
              </div>
            </div>
          </div>
        </MainContainer>
      </SectionContainer>
    </div>
  );
}
