import React from "react";
import Link from "next/link";
import { navigationData } from "@/data/navigation";

export const FooterNav: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {navigationData.footerSections.map((section) => (
        <div key={section.title} className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-accent">
            {section.title}
          </h4>
          <ul className="space-y-2.5">
            {section.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs sm:text-sm text-secondary-text hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
