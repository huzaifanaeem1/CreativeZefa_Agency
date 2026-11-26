import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Refund Policy | CreativeZefa",
  description:
    "CreativeZefa's transparent refund policy regarding custom artwork commissions, digitizing files, and digital web services.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-background-secondary pt-8 pb-14 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Refund Policy", href: "/refund-policy" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-6 tracking-tight">
            Refund Policy
          </h1>
          <p className="mt-2 text-sm text-secondary-muted">
            Last Updated: November 2024 • CreativeZefa (creativezefa.art)
          </p>
        </MainContainer>
      </section>

      <SectionContainer background="default">
        <MainContainer size="narrow" className="max-w-3xl space-y-8 text-sm sm:text-base text-secondary-text leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              1. Custom Digital Services Nature
            </h2>
            <p>
              Because CreativeZefa delivers custom-crafted digital artwork, embroidery machine files, and software engineering tailored to client-specific specifications, standard physical return policies do not apply once work has commenced.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              2. Cancellation Prior to Work Inception
            </h2>
            <p>
              If a project order is cancelled in writing prior to our creative or digitizing team beginning production work, a full refund less any merchant processing fees will be issued immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              3. Technical Correction Guarantee
            </h2>
            <p>
              If any delivered vector or embroidery file encounters machine errors or fails to meet the approved technical specifications, CreativeZefa will modify and correct the file at zero additional cost until it meets production compliance.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              4. Milestone-Based Projects
            </h2>
            <p>
              For large-scale web development or branding engagements with scheduled milestones, refunds are calculated on a pro-rata basis based on unfinished phases upon mutual written termination.
            </p>
          </section>
        </MainContainer>
      </SectionContainer>
    </div>
  );
}
