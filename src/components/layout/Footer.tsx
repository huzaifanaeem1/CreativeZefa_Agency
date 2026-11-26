import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MainContainer } from "@/components/layout/MainContainer";
import { FooterNav } from "@/components/footer/FooterNav";
import { FooterSocials } from "@/components/footer/FooterSocials";
import { navigationData } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { Mail, Globe, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary text-secondary-text border-t border-border pt-16 pb-12 transition-colors">
      <MainContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-border">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group" aria-label="CreativeZefa Home">
              <Image
                src="/Main-craetivezefa-logo/creativezefa.png"
                alt="CreativeZefa Icon"
                width={48}
                height={48}
                className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <span className="text-xl sm:text-2xl font-black tracking-tight leading-none">
                <span className="text-accent">Creative</span>
                <span className="text-white">Zefa</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed max-w-sm">
              Your Creative Partner for Design, Production &amp; Digital Growth. Full-service international agency serving clients in the USA, UK, and worldwide.
            </p>
            <div className="pt-2">
              <FooterSocials />
            </div>
          </div>

          {/* Navigation Links Col */}
          <div className="lg:col-span-8">
            <FooterNav />
          </div>
        </div>

        {/* Operational & Legal Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-secondary-text">
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-accent" />
              <span>creativezefa.art</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-accent" />
              <span>hello@creativezefa.art</span>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              <span>{SITE_CONFIG.contact.location}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {navigationData.legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-secondary-muted">
          <p>© {currentYear} CreativeZefa. Founded by Huzaifa Naeem. All rights reserved.</p>
          <p>Creative Design • Technical Precision • Digital Innovation</p>
        </div>
      </MainContainer>
    </footer>
  );
};
