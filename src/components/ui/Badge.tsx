import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "brand" | "gold" | "outline" | "muted";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}) => {
  const variants = {
    default: "bg-card text-white border border-border",
    accent: "bg-accent/10 text-accent border border-accent/20 font-semibold",
    brand: "bg-accent/10 text-accent border border-accent/20 font-semibold",
    gold: "bg-accent/10 text-accent border border-accent/20 font-semibold",
    outline: "border border-border text-secondary-text",
    muted: "bg-background-secondary text-secondary-muted border border-border/50",
  };

  const sizes = {
    sm: "text-[11px] px-2 py-0.5 rounded",
    md: "text-xs px-2.5 py-1 rounded-md tracking-wider uppercase font-semibold",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center transition-colors",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
