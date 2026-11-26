import React from "react";
import { cn } from "@/lib/utils";

interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article" | "aside";
  background?: "default" | "muted" | "card" | "dark";
}

export const SectionContainer: React.FC<SectionContainerProps> = ({
  as: Component = "section",
  background = "default",
  className,
  children,
  ...props
}) => {
  const backgrounds = {
    default: "bg-background text-white",
    muted: "bg-background-secondary text-white",
    card: "bg-card text-white",
    dark: "bg-black text-white",
  };

  return (
    <Component
      className={cn(
        "py-16 sm:py-20 md:py-24 lg:py-28 transition-colors relative",
        backgrounds[background],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
