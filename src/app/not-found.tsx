import React from "react";
import { MainContainer } from "@/components/layout/MainContainer";
import { Button } from "@/components/ui/Button";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
      <MainContainer size="narrow" className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-card text-accent text-2xl font-black border border-border shadow-card-subtle">
          404
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Page Not Found
        </h1>

        <p className="text-base text-secondary-text max-w-md mx-auto leading-relaxed">
          The requested page could not be located on CreativeZefa. It may have been moved, renamed, or temporarily archived.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/" variant="accent" size="md">
            <Home className="w-4 h-4 mr-2" />
            <span>Return to Homepage</span>
          </Button>

          <Button href="/services" variant="outline" size="md">
            <Search className="w-4 h-4 mr-2" />
            <span>Explore Services</span>
          </Button>
        </div>
      </MainContainer>
    </div>
  );
}
