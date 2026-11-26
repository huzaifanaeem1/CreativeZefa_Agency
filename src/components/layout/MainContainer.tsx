import React from "react";
import { cn } from "@/lib/utils";

interface MainContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide" | "full";
}

export const MainContainer: React.FC<MainContainerProps> = ({
  className,
  size = "default",
  children,
  ...props
}) => {
  const maxSizes = {
    narrow: "max-w-4xl",
    default: "max-w-7xl",
    wide: "max-w-[90rem]",
    full: "max-w-full",
  };

  return (
    <div
      className={cn(
        "w-full mx-auto px-4 sm:px-6 lg:px-8",
        maxSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
