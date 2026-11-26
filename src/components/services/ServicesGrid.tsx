import React from "react";
import { ServiceCard } from "./ServiceCard";
import type { ServiceItem } from "@/types";

interface ServicesGridProps {
  services: ServiceItem[];
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ services }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};
