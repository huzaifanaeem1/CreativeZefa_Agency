import React from "react";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy | CreativeZefa",
  description:
    "CreativeZefa's official privacy policy outlining client confidentiality, artwork protection, and digital data handling practices.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-background-secondary pt-8 pb-14 border-b border-border">
        <MainContainer>
          <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-6 tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-secondary-muted">
            Last Updated: November 2024 • CreativeZefa (creativezefa.art)
          </p>
        </MainContainer>
      </section>

      <SectionContainer background="default">
        <MainContainer size="narrow" className="max-w-3xl space-y-8 text-sm sm:text-base text-secondary-text leading-relaxed">
          <div className="p-4 rounded-xl bg-card border border-border text-xs text-secondary-muted">
            <p><strong>Note for Site Administration:</strong> This policy governs data handling across CreativeZefa. Official corporate registration number and legal address will be appended upon formal filing.</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              1. Information We Collect
            </h2>
            <p>
              CreativeZefa collects information that you provide directly to us when requesting a quote, contacting our studio, or commissioning artwork. This includes your name, email address, company or brand name, country, and submitted digital artwork files.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              2. Intellectual Property &amp; Artwork Confidentiality
            </h2>
            <p>
              We treat all client designs, vector files, logos, and proprietary concepts with strict confidentiality. CreativeZefa will never sell, license, or publish your confidential proprietary graphics to third parties. We do not use unreleased apparel graphics or private client trademarks in public showcases without explicit written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              3. Use of Information
            </h2>
            <p>
              We use collected information solely to prepare formal proposals, execute contracted design and production services, communicate project status, and provide customer support.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              4. Data Retention &amp; Security
            </h2>
            <p>
              We implement industry-standard security protocols to protect client files and personal data from unauthorized access, alteration, or disclosure. Production files are backed up securely for client re-order access.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              5. Contacting Our Studio
            </h2>
            <p>
              If you have any questions regarding this Privacy Policy or wish to request data deletion, contact us at hello@creativezefa.art.
            </p>
          </section>
        </MainContainer>
      </SectionContainer>
    </div>
  );
}
