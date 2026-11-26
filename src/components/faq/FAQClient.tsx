"use client";

import React, { useState } from "react";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Accordion } from "@/components/ui/Accordion";
import type { FAQItem } from "@/types";
import { Search } from "lucide-react";

interface FAQClientProps {
  faqs: FAQItem[];
}

export const FAQClient: React.FC<FAQClientProps> = ({ faqs }) => {
  const categories = [
    "All Questions",
    "General Questions",
    "Graphic Design",
    "Vector Artwork",
    "Printing & Gang Sheets",
    "Embroidery Digitizing",
    "Custom Patches",
    "Web Development",
    "Video & Animation",
    "Social Media Management",
    "Pricing & Orders",
  ];

  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter((item) => {
    const matchesCategory =
      activeCategory === "All Questions" || item.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const accordionItems = filteredFaqs.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
    category: f.category,
  }));

  return (
    <SectionContainer background="default">
      <MainContainer size="narrow">
        {/* Search Input */}
        <div className="relative max-w-xl mx-auto mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-muted" />
          <input
            type="text"
            placeholder="Search questions (e.g. DST, vector, choke, turnarounds)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-8 mb-8 border-b border-border">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-background shadow-accent-glow"
                    : "bg-card text-secondary-text hover:text-white border border-border hover:border-border-hover"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results Accordion */}
        {accordionItems.length === 0 ? (
          <div className="p-10 text-center rounded-2xl bg-card border border-border space-y-3">
            <p className="text-base font-bold text-white">No questions matched your search</p>
            <p className="text-xs text-secondary-text">
              Try searching for a different keyword or select another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All Questions");
              }}
              className="text-xs font-semibold text-accent underline mt-2"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <Accordion items={accordionItems} allowMultiple={false} />
        )}
      </MainContainer>
    </SectionContainer>
  );
};
