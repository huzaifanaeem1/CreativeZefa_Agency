"use client";

import React, { useEffect } from "react";
import { MainContainer } from "@/components/layout/MainContainer";
import { Button } from "@/components/ui/Button";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <div className="min-h-[65vh] flex items-center justify-center py-16 px-4">
      <MainContainer size="narrow" className="text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-950/50 text-red-400 border border-red-800/60 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          Application Error Encountered
        </h1>

        <p className="text-sm sm:text-base text-secondary-text max-w-md mx-auto leading-relaxed">
          An unexpected error occurred while rendering this page. Our technical team has been notified.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button onClick={() => reset()} variant="accent" size="md">
            <RefreshCw className="w-4 h-4 mr-2" />
            <span>Try Again</span>
          </Button>

          <Button href="/" variant="outline" size="md">
            <Home className="w-4 h-4 mr-2" />
            <span>Return Home</span>
          </Button>
        </div>
      </MainContainer>
    </div>
  );
}
