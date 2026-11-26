"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { PortfolioItem } from "@/types";
import {
  ShieldCheck,
  Lock,
  ArrowRight,
  Video,
  Share2,
  ExternalLink,
  Globe,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";

interface PortfolioFilterProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const PortfolioFilter: React.FC<PortfolioFilterProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-border/80">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 relative cursor-pointer ${
              isActive
                ? "bg-accent text-background font-bold shadow-accent-glow scale-[1.02]"
                : "bg-card/80 text-secondary-text hover:text-white border border-border hover:border-accent/40 hover:bg-card"
            }`}
          >
            {cat}
            {isActive && (
              <motion.span
                layoutId="activeFilterIndicator"
                className="absolute inset-0 rounded-xl border-2 border-accent pointer-events-none"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

interface PortfolioShowcaseProps {
  items: PortfolioItem[];
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ items }) => {
  const categories = [
    "All Projects",
    "Embroidery Digitizing",
    "Web Development",
    "Logo & Branding",
    "Vector Tracing",
  ];

  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [modalSlideIndex, setModalSlideIndex] = useState(0);

  // Reset slide index when changing selected item
  const handleOpenItem = (item: PortfolioItem) => {
    setSelectedItem(item);
    setModalSlideIndex(0);
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      } else if (e.key === "ArrowRight" && selectedItem?.slides && selectedItem.slides.length > 1) {
        setModalSlideIndex((prev) => (prev + 1) % (selectedItem.slides?.length || 1));
      } else if (e.key === "ArrowLeft" && selectedItem?.slides && selectedItem.slides.length > 1) {
        setModalSlideIndex((prev) => (prev - 1 + (selectedItem.slides?.length || 1)) % (selectedItem.slides?.length || 1));
      }
    };
    if (selectedItem) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedItem]);

  const filteredItems =
    activeCategory === "All Projects"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Pills */}
      <PortfolioFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Grid of Verified Project Work */}
      {filteredItems.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-card border border-border space-y-3">
          <p className="text-base font-bold text-white">No projects found in &ldquo;{activeCategory}&rdquo;</p>
          <p className="text-xs text-secondary-text max-w-sm mx-auto">
            Check back soon as we continuously update our portfolio with recent client case studies and production deliverables.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All Projects")}
            className="text-xs font-semibold text-accent underline mt-2 cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredItems.map((item, index) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: Math.min(index * 0.02, 0.15) }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/90 backdrop-blur-xs transition-all duration-300 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between hover:-translate-y-1"
              >
                {/* Glow Border Gradient on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Thumbnail Container */}
                  <div
                    onClick={() => {
                      if (!item.liveUrl) handleOpenItem(item);
                    }}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-background-secondary cursor-pointer"
                  >
                    <Image
                      src={item.thumbnail}
                      alt={`${item.title} - CreativeZefa Creative Agency`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Quick Inspect Hover Overlay (Desktop) */}
                    {!item.liveUrl && (
                      <div className="absolute inset-0 z-0 hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100 bg-background/60 backdrop-blur-xs transition-all duration-300">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent text-background text-xs font-extrabold shadow-accent-glow transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Inspect High-Res Artwork</span>
                        </span>
                      </div>
                    )}

                    {/* Slides Indicator Badge for Multi-slide items */}
                    {item.slides && item.slides.length > 1 && (
                      <div className="absolute bottom-3 right-3 z-10">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-md border border-accent/40 text-accent text-[11px] font-bold shadow-md">
                          <Layers className="w-3 h-3" />
                          <span>Before &amp; After Slides</span>
                        </span>
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 z-10 pointer-events-none">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-background/90 backdrop-blur-md text-white border border-border">
                        {item.category}
                      </span>
                    </div>

                    {/* Live Website Status Pulse */}
                    {item.liveUrl && (
                      <div className="absolute top-3 right-3 z-10">
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/95 backdrop-blur-md border border-accent/60 text-accent text-[11px] font-bold shadow-accent-glow hover:bg-accent hover:text-background transition-all"
                          title="Open Live Web Application"
                        >
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                          </span>
                          <span>Live Site</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Clean Body Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-accent transition-colors leading-snug">
                      {item.liveUrl ? (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline focus:outline-none inline-flex items-center gap-1.5"
                        >
                          <span>{item.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenItem(item)}
                          className="text-left focus:outline-none hover:underline cursor-pointer"
                        >
                          {item.title}
                        </button>
                      )}
                    </h3>

                    {/* Tags */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-background-secondary border border-border/60 text-secondary-text"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Streamlined Bottom Action Footer */}
                <div className="p-5 sm:p-6 pt-0">
                  <div className="pt-3.5 border-t border-border flex items-center justify-between gap-2">
                    {item.liveUrl ? (
                      <>
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-background text-xs font-bold hover:bg-accent-hover hover:shadow-accent-glow transition-all"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Visit Live Website</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <Link
                          href="/request-a-quote?service=web-development"
                          className="text-xs font-bold text-secondary-text hover:text-accent transition-colors"
                        >
                          Order Web &rarr;
                        </Link>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpenItem(item)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-background-secondary border border-border hover:border-accent text-xs font-bold text-white hover:text-accent transition-all cursor-pointer"
                        >
                          <ZoomIn className="w-3.5 h-3.5 text-accent" />
                          <span>{item.slides && item.slides.length > 1 ? "Before / After Slides" : "Inspect Artwork"}</span>
                        </button>
                        <Link
                          href={`/request-a-quote?service=${item.category.toLowerCase().replace(/\s+/g, "-")}`}
                          className="text-xs font-bold text-accent hover:underline inline-flex items-center gap-1"
                        >
                          <span>Get Quote</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* ========================================================
          FULLSCREEN LIGHTBOX / ARTWORK INSPECTOR MODAL
          Allows clients to examine high-resolution embroidery stitches
          ======================================================== */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[92vh] overflow-y-auto rounded-2xl bg-card border border-border shadow-2xl flex flex-col md:flex-row overflow-hidden"
            >
              {/* Image Preview Side with Slide Navigation */}
              <div className="relative md:w-1/2 min-h-[340px] md:min-h-[480px] bg-background-secondary p-4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-border">
                {/* Active Image */}
                <div className="relative w-full flex-1 min-h-[300px]">
                  <Image
                    src={
                      selectedItem.slides && selectedItem.slides.length > 0
                        ? selectedItem.slides[modalSlideIndex]
                        : selectedItem.thumbnail
                    }
                    alt={`${selectedItem.title} - Slide ${modalSlideIndex + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-2 transition-all duration-300"
                  />
                </div>

                {/* Multi-Slide Controls (Before/After vs Vector Conversion) */}
                {selectedItem.slides && selectedItem.slides.length > 1 && (
                  <div className="w-full mt-3 pt-3 border-t border-border/60 flex items-center justify-between gap-2 px-2">
                    <button
                      type="button"
                      onClick={() =>
                        setModalSlideIndex(
                          (prev) => (prev - 1 + (selectedItem.slides?.length || 1)) % (selectedItem.slides?.length || 1)
                        )
                      }
                      className="p-1.5 rounded-lg bg-card border border-border hover:border-accent text-secondary-text hover:text-white transition-colors cursor-pointer"
                      title="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setModalSlideIndex(0)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          modalSlideIndex === 0
                            ? "bg-accent text-background shadow-accent-glow"
                            : "bg-card text-secondary-text border border-border hover:text-white"
                        }`}
                      >
                        Slide 1: Before &amp; After
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalSlideIndex(1)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          modalSlideIndex === 1
                            ? "bg-accent text-background shadow-accent-glow"
                            : "bg-card text-secondary-text border border-border hover:text-white"
                        }`}
                      >
                        Slide 2: Vector Output
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setModalSlideIndex(
                          (prev) => (prev + 1) % (selectedItem.slides?.length || 1)
                        )
                      }
                      className="p-1.5 rounded-lg bg-card border border-border hover:border-accent text-secondary-text hover:text-white transition-colors cursor-pointer"
                      title="Next slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Details & CTA Side */}
              <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <Badge variant="accent" size="sm">
                      {selectedItem.category}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => setSelectedItem(null)}
                      className="p-1.5 rounded-lg text-secondary-text hover:text-white hover:bg-background-secondary border border-transparent hover:border-border transition-colors cursor-pointer"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-white leading-tight">
                    {selectedItem.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-3 text-xs text-secondary-muted font-medium">
                    <span>Client: {selectedItem.client || "Verified Client"}</span>
                    <span>•</span>
                    <span>Year: {selectedItem.year || "2024"}</span>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {selectedItem.shortDescription}
                  </p>

                  <div className="mt-5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted block">
                      Production Specs &amp; Deliverables
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium px-2.5 py-1 rounded bg-background-secondary border border-border text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal CTA Buttons */}
                <div className="pt-6 border-t border-border space-y-3">
                  {selectedItem.liveUrl ? (
                    <a
                      href={selectedItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-background font-bold text-sm hover:bg-accent-hover hover:shadow-accent-glow transition-all"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Open Live Web Application</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={`/request-a-quote?service=${selectedItem.category.toLowerCase().replace(/\s+/g, "-")}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-background font-bold text-sm hover:bg-accent-hover hover:shadow-accent-glow transition-all"
                    >
                      <span>Request Production Files / Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  <Button
                    variant="outline"
                    size="md"
                    href="/contact"
                    className="w-full"
                  >
                    Inquire via Studio Contact
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================
          CONFIDENTIAL WORK & NDA ENGAGEMENTS SECTION
          Elevates agency authority and explains private media work
          ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-border bg-card p-8 sm:p-10 relative overflow-hidden shadow-card-subtle"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background-secondary border border-border text-accent text-xs font-bold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              <span>Confidential &amp; White-Label Portfolio</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Looking for our Social Media &amp; Video Animation Work?
            </h3>

            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed max-w-2xl">
              A substantial portion of our multimedia production—including <strong>AI Cinematic Commercials</strong>, <strong>2D/3D Motion Graphics</strong>, and <strong>Full-Scale Social Media Management</strong>—is produced under strict Non-Disclosure Agreements (NDAs) and white-label partnerships for international apparel brands, corporate clients, and agency partners.
            </p>

            <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed max-w-2xl">
              To respect brand embargos and client exclusivity, these commercial deliverables are not published in our open catalog. Private showreels, social campaign decks, and tailored samples are provided directly upon request.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-secondary-text">
              <span className="flex items-center gap-1.5">
                <Video className="w-4 h-4 text-accent" />
                <span>Commercial Video Showreels</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-accent" />
                <span>Social Media Strategy Decks</span>
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>Protected Under Mutual NDA</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-3">
            <Button
              href="/request-a-quote?service=ai-cinematic-videos"
              variant="accent"
              size="md"
              className="w-full sm:w-auto"
            >
              <span>Request Private Media Reel</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
            >
              <span>Inquire via Studio Contact</span>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
