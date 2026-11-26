"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MainContainer } from "@/components/layout/MainContainer";
import { Button } from "@/components/ui/Button";
import {
  ArrowRight,
  Sparkles,
  PenTool,
  Scissors,
  Code,
  Layers,
  Palette,
  Video,
  CheckCircle2,
  Clock,
  Globe,
} from "lucide-react";

const FLOATING_BADGES = [
  {
    icon: PenTool,
    label: "Manual Vector",
    position: "top-16 left-[6%] xl:left-[10%]",
    delay: 0,
    duration: 5.5,
  },
  {
    icon: Scissors,
    label: "DST Digitizing",
    position: "top-44 left-[3%] xl:left-[7%]",
    delay: 0.6,
    duration: 6.2,
  },
  {
    icon: Layers,
    label: "DTF Prepress",
    position: "bottom-24 left-[7%] xl:left-[11%]",
    delay: 1.1,
    duration: 5.8,
  },
  {
    icon: Palette,
    label: "3D Brand Marks",
    position: "top-16 right-[6%] xl:right-[10%]",
    delay: 0.3,
    duration: 6.0,
  },
  {
    icon: Code,
    label: "Next.js & Shopify",
    position: "top-44 right-[3%] xl:right-[7%]",
    delay: 0.9,
    duration: 5.4,
  },
  {
    icon: Video,
    label: "AI & Motion",
    position: "bottom-24 right-[7%] xl:right-[11%]",
    delay: 1.4,
    duration: 6.4,
  },
];

const HERO_METRICS = [
  {
    value: "500+",
    label: "Projects Delivered",
    icon: CheckCircle2,
    accent: false,
  },
  {
    value: "100%",
    label: "Manual Precision",
    icon: PenTool,
    accent: true,
  },
  {
    value: "12–24h",
    label: "Express Turnaround",
    icon: Clock,
    accent: false,
  },
  {
    value: "USA / UK",
    label: "Worldwide Studio",
    icon: Globe,
    accent: true,
  },
];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-36 border-b border-border bg-[#111315]">
      {/* Technical Studio Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_65%,transparent_100%)] pointer-events-none" />

      {/* Animated Emerald Studio Glows */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.16, 0.24, 0.16],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[920px] h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(60,158,97,0.32),transparent_70%)] blur-[95px] rounded-full pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -25, 0],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 -left-48 w-96 h-96 bg-[#3C9E61] rounded-full blur-[130px] pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 25, 0],
          opacity: [0.08, 0.14, 0.08],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-48 w-96 h-96 bg-[#3C9E61] rounded-full blur-[130px] pointer-events-none"
      />

      {/* Floating Glassmorphic Craft Icons (Desktop) */}
      <div className="hidden lg:block pointer-events-none">
        {FLOATING_BADGES.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: [0.55, 0.9, 0.55],
                y: [0, -10, 0],
                scale: 1,
              }}
              transition={{
                opacity: { duration: item.duration, repeat: Infinity, ease: "easeInOut", delay: item.delay },
                y: { duration: item.duration, repeat: Infinity, ease: "easeInOut", delay: item.delay },
                scale: { duration: 0.5, delay: item.delay * 0.3 },
              }}
              className={`absolute ${item.position} z-10 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#191C1F]/80 backdrop-blur-md border border-white/10 shadow-lg`}
            >
              <span className="w-6 h-6 rounded-lg bg-[#3C9E61]/15 border border-[#3C9E61]/30 flex items-center justify-center text-[#3C9E61]">
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-white/80 tracking-wide">
                {item.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <MainContainer>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          {/* Small Label */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/90 backdrop-blur-md border border-[#3C9E61]/30 text-[#3C9E61] text-xs font-bold uppercase tracking-wider shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>CREATIVE AGENCY • DESIGN • DIGITAL SOLUTIONS</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
          >
            Creative Design, <br className="hidden sm:inline" />
            <span className="text-[#3C9E61] underline decoration-[#3C9E61]/35 underline-offset-8">
              Production Artwork
            </span>{" "}
            &amp; Digital Solutions
          </motion.h1>

          {/* Description with High-Value Technical SEO Keywords */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-base sm:text-lg md:text-xl text-secondary-text max-w-3xl mx-auto leading-relaxed font-normal"
          >
            CreativeZefa is a premier creative agency trusted by brands across the USA, UK, and worldwide. We deliver commercial-grade{" "}
            <Link
              href="/services/embroidery-digitizing"
              className="text-white hover:text-[#3C9E61] font-semibold underline underline-offset-4 decoration-border hover:decoration-[#3C9E61] transition-colors"
            >
              embroidery digitizing (DST, PES, EXP)
            </Link>
            , manual bezier{" "}
            <Link
              href="/services/vector-artwork"
              className="text-white hover:text-[#3C9E61] font-semibold underline underline-offset-4 decoration-border hover:decoration-[#3C9E61] transition-colors"
            >
              vector tracing &amp; redraw
            </Link>
            , custom{" "}
            <Link
              href="/services/logo-design"
              className="text-white hover:text-[#3C9E61] font-semibold underline underline-offset-4 decoration-border hover:decoration-[#3C9E61] transition-colors"
            >
              brand identity &amp; logo design
            </Link>
            , and modern, high-speed{" "}
            <Link
              href="/services/web-development"
              className="text-white hover:text-[#3C9E61] font-semibold underline underline-offset-4 decoration-border hover:decoration-[#3C9E61] transition-colors"
            >
              Next.js web development
            </Link>{" "}
            engineered for rapid business growth and flawless production output.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button href="/services" variant="accent" size="lg">
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
            <Button href="/request-a-quote" variant="secondary" size="lg">
              Start a Project
            </Button>
          </motion.div>

          {/* Animated Trust Badges Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="pt-8 sm:pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left"
          >
            {HERO_METRICS.map((metric) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.label}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-xl bg-card/70 backdrop-blur-md border border-border/80 hover:border-[#3C9E61]/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-xl sm:text-2xl font-black ${
                        metric.accent ? "text-[#3C9E61]" : "text-white"
                      }`}
                    >
                      {metric.value}
                    </span>
                    <Icon className="w-4 h-4 text-[#3C9E61]/80" />
                  </div>
                  <p className="text-xs text-secondary-muted">{metric.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </MainContainer>
    </section>
  );
};
