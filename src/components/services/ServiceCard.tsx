import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { IconByName } from "@/components/ui/IconByName";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-7 transition-all duration-300 hover:border-border-hover hover:shadow-card-hover hover:-translate-y-1">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-background-secondary border border-border flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
            <IconByName name={service.iconName} className="w-6 h-6" />
          </div>
          <Badge variant="outline" size="sm">
            {service.category}
          </Badge>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-accent transition-colors">
          <Link href={`/services/${service.slug}`} className="focus:outline-none">
            <span className="absolute inset-0" aria-hidden="true" />
            {service.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-xs sm:text-sm text-secondary-text line-clamp-3 leading-relaxed">
          {service.shortDescription}
        </p>

        <ul className="mt-5 space-y-2 pt-4 border-t border-border">
          {service.features.slice(0, 3).map((feat, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-secondary-muted">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-border/40 flex items-center gap-1.5 text-xs font-semibold text-accent group-hover:translate-x-1 transition-transform">
        <span>Explore Service</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </article>
  );
};
