import React from "react";
import { SITE_CONFIG } from "@/lib/constants";
import { Instagram, Linkedin, Facebook, Globe } from "lucide-react";

export const FooterSocials: React.FC = () => {
  const socials = [
    { name: "Instagram", href: SITE_CONFIG.social.instagram, icon: Instagram },
    { name: "LinkedIn", href: SITE_CONFIG.social.linkedin, icon: Linkedin },
    { name: "Facebook", href: SITE_CONFIG.social.facebook, icon: Facebook },
    { name: "Behance", href: SITE_CONFIG.social.behance, icon: Globe },
  ];

  return (
    <div className="flex items-center gap-2.5">
      {socials.map((s) => {
        const Icon = s.icon;
        return (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow CreativeZefa on ${s.name}`}
            className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-secondary-text hover:text-accent hover:border-accent/40 transition-colors"
          >
            <Icon className="w-4 h-4" />
          </a>
        );
      })}
    </div>
  );
};
