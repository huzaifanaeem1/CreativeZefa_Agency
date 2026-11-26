import React from "react";
import { MainContainer } from "@/components/layout/MainContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { googleReviewsData } from "@/data/testimonials";
import { Star, CheckCircle } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  return (
    <SectionContainer background="default">
      <MainContainer>
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3C9E61]/10 border border-[#3C9E61]/30 text-[#3C9E61] text-xs font-bold uppercase tracking-wider mb-3">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Google Business Reviews • 5.0 Star Verified</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Trusted by Screen Printers, Embroidery Shops &amp; Brands Worldwide
          </h2>
          <p className="mt-4 text-base sm:text-lg text-secondary-text leading-relaxed">
            Read authentic client feedback from business owners, print shops, and agencies who count on CreativeZefa for commercial precision and zero production delays.
          </p>

          {/* Rating Summary Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center gap-4 p-3.5 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-1.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <div className="text-sm">
              <span className="font-extrabold text-white">4.9 / 5.0 Rating</span>
              <span className="text-secondary-muted ml-2">• 500+ Worldwide Deliveries</span>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {googleReviewsData.map((item) => (
            <div
              key={item.id}
              className="p-7 sm:p-8 rounded-2xl bg-card border border-border hover:border-[#3C9E61]/40 transition-all duration-300 flex flex-col justify-between group shadow-card-subtle relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#3C9E61]/5 rounded-bl-full pointer-events-none group-hover:bg-[#3C9E61]/10 transition-colors" />

              <div className="space-y-4 relative z-10">
                {/* Header: Stars & Google Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <span className="text-[11px] font-semibold text-secondary-muted flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 inline" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Google Review
                  </span>
                </div>

                {/* Service Tag */}
                <div className="inline-block px-2.5 py-0.5 rounded-md bg-background-secondary border border-border text-[11px] font-semibold text-[#3C9E61]">
                  {item.service}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed italic">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-border flex items-center justify-between relative z-10">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-white">{item.name}</span>
                    {item.verified && (
                      <span title="Verified Client" className="inline-flex">
                        <CheckCircle className="w-3.5 h-3.5 text-[#3C9E61]" />
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-secondary-muted">
                    {item.role} {item.company ? `• ${item.company}` : ""}
                  </p>
                </div>

                <span className="text-[11px] text-secondary-muted font-mono">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </MainContainer>
    </SectionContainer>
  );
};
