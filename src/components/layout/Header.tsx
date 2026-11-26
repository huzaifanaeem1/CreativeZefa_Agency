import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MainContainer } from "@/components/layout/MainContainer";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNav } from "@/components/navigation/MobileNav";
import { Button } from "@/components/ui/Button";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border transition-colors">
      <MainContainer size="wide" className="flex items-center justify-between h-16 sm:h-20">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group" aria-label="CreativeZefa Home">
          <Image
            src="/Main-craetivezefa-logo/creativezefa.png"
            alt="CreativeZefa Icon"
            width={48}
            height={48}
            priority
            className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <span className="text-xl sm:text-2xl font-black tracking-tight leading-none">
            <span className="text-accent">Creative</span>
            <span className="text-white">Zefa</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <DesktopNav />

        {/* Action Button & Mobile Nav Trigger */}
        <div className="flex items-center gap-3">
          <Button
            href="/request-a-quote"
            variant="accent"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Start a Project
          </Button>

          <MobileNav />
        </div>
      </MainContainer>
    </header>
  );
};
