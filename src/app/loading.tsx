import React from "react";
import { MainContainer } from "@/components/layout/MainContainer";

export default function Loading() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <MainContainer size="narrow" className="text-center space-y-4">
        <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-border border-t-accent" />
        <p className="text-xs uppercase tracking-widest text-secondary-text font-semibold">
          Loading CreativeZefa Content...
        </p>
      </MainContainer>
    </div>
  );
}
