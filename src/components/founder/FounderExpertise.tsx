import React from "react";
import { Check } from "lucide-react";

interface FounderExpertiseProps {
  expertise: string[];
}

export const FounderExpertise: React.FC<FounderExpertiseProps> = ({ expertise }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {expertise.map((item, idx) => (
        <div
          key={idx}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-background-secondary border border-border text-xs text-secondary-text"
        >
          <span className="w-4 h-4 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
            <Check className="w-2.5 h-2.5 stroke-[3]" />
          </span>
          <span className="font-medium text-white truncate">{item}</span>
        </div>
      ))}
    </div>
  );
};
