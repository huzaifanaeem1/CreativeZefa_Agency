import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { PortfolioItem } from "@/types";

interface PortfolioCardProps {
  item: PortfolioItem;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ item }) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-border-hover hover:shadow-card-hover">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-background-secondary">
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="accent" size="sm">
            {item.category}
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between text-xs text-secondary-muted mb-2">
          <span>{item.client || "Studio Project"}</span>
          <span>{item.year || "2024"}</span>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-accent transition-colors">
          <Link href="/contact" className="focus:outline-none">
            {item.title}
          </Link>
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-secondary-text line-clamp-2 leading-relaxed">
          {item.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-border">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2 py-0.5 rounded bg-background-secondary border border-border/50 text-secondary-text"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
