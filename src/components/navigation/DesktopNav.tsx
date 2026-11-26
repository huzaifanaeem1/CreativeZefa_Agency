"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationData } from "@/data/navigation";
import { ServicesDropdown } from "./ServicesDropdown";
import { cn } from "@/lib/utils";

export const DesktopNav: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
      {navigationData.mainNav.map((item) => {
        if ("categories" in item && item.categories) {
          return <ServicesDropdown key={item.label} />;
        }

        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "px-3.5 py-2 text-sm font-medium rounded-lg transition-colors",
              isActive
                ? "text-white font-semibold bg-white/[0.06]"
                : "text-secondary-text hover:text-white hover:bg-white/[0.04]"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};
