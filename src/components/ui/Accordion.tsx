"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  id: string;
  title: string;
  content: string;
  category?: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  className?: string;
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  className,
  allowMultiple = false,
}) => {
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id || ""]);

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={cn(
              "rounded-xl border transition-all duration-200 bg-card",
              isOpen ? "border-border-hover shadow-card-subtle" : "border-border hover:border-border-hover"
            )}
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-xl"
            >
              <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                {item.title}
              </span>
              <div
                className={cn(
                  "w-8 h-8 rounded-full bg-background-secondary border border-border flex items-center justify-center shrink-0 transition-transform duration-200 text-secondary-text",
                  isOpen && "rotate-180 text-accent border-accent/30"
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-secondary-text leading-relaxed border-t border-border/40">
                <p className="mt-2">{item.content}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
