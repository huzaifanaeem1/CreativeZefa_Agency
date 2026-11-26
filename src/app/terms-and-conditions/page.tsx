import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Terms and Conditions | CreativeZefa",
  description:
    "CreativeZefa's terms and conditions covering design services, project deliverables, payment milestones, and intellectual property ownership.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-background-secondary pt-8 pb-14 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-6 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-secondary-muted">
            Last Updated: November 2024 • CreativeZefa (creativezefa.art)
          </p>
        </MainContainer>
      </section>

      <SectionContainer background="default">
        <MainContainer size="narrow" className="max-w-3xl space-y-8 text-sm sm:text-base text-secondary-text leading-relaxed">
          <div className="p-4 rounded-xl bg-card border border-border text-xs text-secondary-muted">
            <p><strong>Note:</strong> Standard commercial terms for creative commissions and digital manufacturing prepress. Specific enterprise SLA agreements are available upon contract request.</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing CreativeZefa services or commissioning work through our website, you agree to be bound by these Terms and Conditions and our production specifications.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              2. Scope of Services &amp; Deliverables
            </h2>
            <p>
              CreativeZefa agrees to provide design, vectorization, embroidery digitizing, web engineering, or multimedia services as outlined in each approved written quotation or invoice. Any modifications or additions outside the agreed scope are subject to additional estimates.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              3. Intellectual Property Ownership
            </h2>
            <p>
              Upon receipt of full payment for contracted services, all rights, title, and interest in the approved custom deliverables are transferred to the client. Pre-existing tools, proprietary scripts, and production frameworks remain the property of CreativeZefa.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              4. Revisions &amp; Proof Approvals
            </h2>
            <p>
              Clients are provided digital proofs for review. Project fees typically include up to 2-3 standard revision rounds. It is the client&apos;s responsibility to review and approve all spelling, dimensions, and color callouts prior to mass physical production.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              5. Limitation of Liability
            </h2>
            <p>
              While we guarantee high-precision file prep, CreativeZefa is not liable for manufacturing losses incurred if the client produces mass runs without first conducting a physical pre-production sample test.
            </p>
          </section>
        </MainContainer>
      </SectionContainer>
    </div>
  );
}
