"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight, Sparkles, Mail, MessageSquare } from "lucide-react";
import { navigationData } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { IconByName } from "@/components/ui/IconByName";
import { cn } from "@/lib/utils";

export const MobileNav: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleOpen = () => setIsOpen((prev) => !prev);
  const closeMenu = () => {
    setIsOpen(false);
    setServicesExpanded(false);
  };

  // Lock body scroll completely when mobile menu is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    };
  }, [isOpen]);

  // Automatically close mobile menu when navigating to another route
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  const servicesItem = navigationData.mainNav.find(
    (item) => item.label === "Services" && "categories" in item
  );
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const categories = (servicesItem as any)?.categories || [];

  return (
    <div className="lg:hidden">
      {/* Menu Trigger Button inside Header */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        className="relative z-50 flex items-center justify-center w-11 h-11 rounded-2xl bg-card border border-border hover:border-accent text-white hover:text-accent shadow-card-subtle focus:outline-none focus:ring-2 focus:ring-accent transition-all cursor-pointer"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-5 h-5 text-accent" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Menu className="w-5 h-5 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Fullscreen Mobile Drawer Overlay Portal directly to document.body */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="fixed inset-0 z-[999999] bg-[#111315] flex flex-col justify-between overflow-hidden"
              >
                {/* Top Header Row inside Mobile Menu */}
                <div className="h-16 sm:h-20 px-6 flex items-center justify-between border-b border-border/80 bg-[#111315] shrink-0">
                  <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5">
                    <Image
                      src="/Main-craetivezefa-logo/creativezefa.png"
                      alt="CreativeZefa Icon"
                      width={40}
                      height={40}
                      className="h-8 w-auto object-contain"
                    />
                    <span className="text-xl font-black tracking-tight leading-none">
                      <span className="text-accent">Creative</span>
                      <span className="text-white">Zefa</span>
                    </span>
                  </Link>

                  {/* Dedicated Close Button in Overlay */}
                  <button
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                    className="flex items-center justify-center w-11 h-11 rounded-2xl bg-card border border-border hover:border-accent text-accent shadow-card-subtle cursor-pointer transition-all"
                  >
                    <X className="w-5 h-5 text-accent" />
                  </button>
                </div>

                {/* Scrollable Navigation Body */}
                <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                  {/* Badge Announcement */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    <span>Full-Service Creative Agency</span>
                  </div>

                  {/* Main Links List */}
                  <nav className="flex flex-col space-y-2">
                    {navigationData.mainNav.map((item) => {
                      if ("categories" in item && item.categories) {
                        return (
                          <div key={item.label} className="rounded-2xl border border-border/80 bg-card/60 overflow-hidden transition-all">
                            <button
                              type="button"
                              onClick={() => setServicesExpanded(!servicesExpanded)}
                              aria-expanded={servicesExpanded}
                              className="w-full flex items-center justify-between p-4 text-base font-bold text-white cursor-pointer hover:bg-card"
                            >
                              <span className="flex items-center gap-2.5">
                                <span className="text-lg">Services</span>
                                <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-[#3C9E61]/15 text-accent border border-[#3C9E61]/30">
                                  17 Areas
                                </span>
                              </span>
                              <motion.div
                                animate={{ rotate: servicesExpanded ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <ChevronDown className="w-5 h-5 text-accent" />
                              </motion.div>
                            </button>

                            <AnimatePresence>
                              {servicesExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="px-4 pb-4 pt-1 border-t border-border/60 bg-[#15181B]"
                                >
                                  <Link
                                    href="/services"
                                    onClick={closeMenu}
                                    className="inline-flex items-center gap-1.5 py-2 text-xs font-bold text-accent hover:underline mb-2"
                                  >
                                    <span>View Complete Services Directory</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </Link>

                                  <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                                    {categories.map((cat: { category: string; items: { label: string; href: string; iconName?: string }[] }) => (
                                      <div key={cat.category} className="space-y-1.5 pt-1">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted block">
                                          {cat.category}
                                        </span>
                                        <div className="grid grid-cols-1 gap-1">
                                          {cat.items.map((sub) => (
                                            <Link
                                              key={sub.href}
                                              href={sub.href}
                                              onClick={closeMenu}
                                              className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-xs text-secondary-text hover:text-white hover:bg-card transition-colors"
                                            >
                                              {sub.iconName && (
                                                <IconByName name={sub.iconName} className="w-3.5 h-3.5 text-accent shrink-0" />
                                              )}
                                              <span>{sub.label}</span>
                                            </Link>
                                          ))}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      }

                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href);

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeMenu}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-2xl border text-base font-bold transition-all",
                            isActive
                              ? "bg-[#3C9E61]/10 text-accent border-[#3C9E61]/40 shadow-sm"
                              : "bg-card/40 text-white border-border/60 hover:border-accent/40 hover:bg-card"
                          )}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className={cn("w-4 h-4 transition-transform", isActive ? "text-accent translate-x-1" : "text-secondary-muted")} />
                        </Link>
                      );
                    })}
                  </nav>

                  {/* Direct Studio Quick Contacts */}
                  <div className="p-4 rounded-2xl bg-card/60 border border-border/80 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted block">
                      Direct Studio Support
                    </span>
                    <div className="flex flex-col gap-2 text-xs text-secondary-text">
                      <a
                        href="mailto:hello@creativezefa.art"
                        className="flex items-center gap-2 hover:text-accent transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-accent" />
                        <span>hello@creativezefa.art</span>
                      </a>
                      <Link
                        href="/contact"
                        onClick={closeMenu}
                        className="flex items-center gap-2 hover:text-accent transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-accent" />
                        <span>Inquire via Studio Contact</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Sticky Action Footer */}
                <div className="p-6 border-t border-border/80 bg-[#111315] space-y-3 shrink-0">
                  <Button
                    href="/request-a-quote"
                    variant="accent"
                    size="md"
                    className="w-full font-bold shadow-accent-glow"
                  >
                    <span>Start a Project Today</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
