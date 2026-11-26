import React from "react";
import { MainContainer } from "@/components/layout/MainContainer";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  title = "Have an Idea? Let's Create Something Great.",
  description = "Tell us about your project and discover how CreativeZefa can help bring your ideas to life.",
  primaryCtaText = "Start a Project",
  primaryCtaHref = "/request-a-quote",
  secondaryCtaText = "Contact Us",
  secondaryCtaHref = "/contact",
}) => {
  return (
    <section className="relative overflow-hidden bg-background-secondary border-t border-border py-20 md:py-28">
      {/* Subtle Ambient Radial Highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <MainContainer className="relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-accent text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Collaborate With CreativeZefa</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          {title}
        </h2>

        <p className="mt-5 text-base sm:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href={primaryCtaHref} variant="accent" size="lg">
            <span>{primaryCtaText}</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
          <Button href={secondaryCtaHref} variant="outline" size="lg">
            {secondaryCtaText}
          </Button>
        </div>
      </MainContainer>
    </section>
  );
};
