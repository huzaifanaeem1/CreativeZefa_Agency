import React from "react";
import Link from "next/link";
import Image from "next/image";
import { founderData } from "@/data/founder";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FounderExpertise } from "./FounderExpertise";
import { Instagram, Globe, ArrowRight, ShieldCheck } from "lucide-react";

interface FounderProfileProps {
  showFullBio?: boolean;
  showCta?: boolean;
}

export const FounderProfile: React.FC<FounderProfileProps> = ({
  showFullBio = true,
  showCta = false,
}) => {
  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card-subtle">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 p-7 sm:p-10 lg:p-12 items-center">
        {/* Left Side: Founder Photograph Placeholder */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-sm aspect-[4/5] rounded-xl overflow-hidden border border-border shadow-md bg-background-secondary">
            <Image
              src={founderData.photograph.src}
              alt={founderData.photograph.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              priority
              className="object-cover"
            />
          </div>
          <div className="mt-3.5 flex items-center gap-1.5 text-xs text-secondary-muted text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
            <span>Placeholder image • Official portrait will be added once supplied</span>
          </div>
        </div>

        {/* Right Side: Introduction & Biography */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="accent" size="md">
                Agency Leadership
              </Badge>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {founderData.name}
            </h3>
            <p className="text-sm sm:text-base font-semibold text-accent mt-1">
              {founderData.designation}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-background-secondary border border-border border-l-4 border-l-accent text-sm sm:text-base text-white leading-relaxed">
            <p>&ldquo;{founderData.professionalIntro}&rdquo;</p>
          </div>

          {showFullBio && (
            <div className="space-y-3 text-xs sm:text-sm text-secondary-text leading-relaxed">
              <p>{founderData.biography}</p>
            </div>
          )}

          {/* Core Areas of Strategic Expertise */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Strategic Areas of Leadership &amp; Expertise
            </h4>
            <FounderExpertise expertise={founderData.areasOfExpertise} />
          </div>

          {/* Social Links & CTA */}
          <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/creativezefa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-secondary border border-border hover:border-accent/40 text-xs font-medium text-secondary-text hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-accent" />
                <span>@creativezefa</span>
              </a>
              <a
                href="https://creativezefa.art"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-secondary border border-border hover:border-accent/40 text-xs font-medium text-secondary-text hover:text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-accent" />
                <span>creativezefa.art</span>
              </a>
              <Link
                href="/founder/huzaifa-naeem"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-secondary border border-border hover:border-accent/40 text-xs font-medium text-secondary-text hover:text-white transition-colors"
              >
                <span>Founder Profile</span>
                <ArrowRight className="w-3.5 h-3.5 text-accent" />
              </Link>
            </div>

            {showCta && (
              <Button href="/about" variant="outline" size="sm">
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
