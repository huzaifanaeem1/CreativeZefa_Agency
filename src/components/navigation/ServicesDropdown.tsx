"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { navigationData } from "@/data/navigation";
import { IconByName } from "@/components/ui/IconByName";
import { cn } from "@/lib/utils";

export const ServicesDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesItem = navigationData.mainNav.find(
    (item) => item.label === "Services" && "categories" in item
  );
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const categories = (servicesItem as any)?.categories || [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Toggle services navigation menu"
        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-secondary-text hover:text-white transition-colors rounded-lg group"
      >
        <span className="group-hover:text-white">Services</span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-secondary-muted group-hover:text-white transition-transform duration-200",
            isOpen && "rotate-180 text-accent"
          )}
        />
      </button>

      {isOpen && (
        <div
          onMouseLeave={() => setIsOpen(false)}
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-screen max-w-5xl bg-card rounded-2xl shadow-2xl border border-border p-7 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {/* Header row in dropdown */}
          <div className="flex items-center justify-between pb-5 mb-6 border-b border-border">
            <div>
              <p className="text-sm font-bold text-white tracking-tight">
                CreativeZefa Service Architecture
              </p>
              <p className="text-xs text-secondary-text mt-0.5">
                17 specialized design, manufacturing prepress, embroidery &amp; digital solutions
              </p>
            </div>
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              <span>Explore All 17 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4 Category Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat: { category: string; tagline: string; items: { label: string; href: string; description?: string; iconName?: string }[] }) => (
              <div key={cat.category} className="space-y-3">
                <div className="border-b border-border/60 pb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-accent">
                    {cat.category}
                  </h4>
                  <p className="text-[11px] text-secondary-muted line-clamp-1 mt-0.5">
                    {cat.tagline}
                  </p>
                </div>

                <ul className="space-y-1.5">
                  {cat.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-start gap-2.5 p-2 rounded-lg hover:bg-background-secondary transition-colors"
                      >
                        {item.iconName && (
                          <div className="w-6 h-6 rounded bg-background flex items-center justify-center shrink-0 border border-border group-hover:border-accent/40 transition-colors">
                            <IconByName
                              name={item.iconName}
                              className="w-3.5 h-3.5 text-secondary-text group-hover:text-accent transition-colors"
                            />
                          </div>
                        )}
                        <div>
                          <span className="block text-xs font-semibold text-white group-hover:text-accent transition-colors">
                            {item.label}
                          </span>
                          {item.description && (
                            <span className="block text-[11px] text-secondary-muted line-clamp-1">
                              {item.description}
                            </span>
                          )}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
