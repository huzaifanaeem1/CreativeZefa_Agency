"use client";

import React, { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, CheckCircle2 } from "lucide-react";

interface VideoShowcaseProps {
  src?: string;
  poster?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  steps?: { title: string; desc: string }[];
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  src = "/videos/vector-process.mp4",
  poster = "/videos/vector-process-poster.png",
  title = "Watch Our Real Vector Tracing Process in Action",
  subtitle = "No automated autotrace. Every curve, corner, and anchor node is manually plotted with surgical precision in Adobe Illustrator for clean CNC, embroidery, and press manufacturing.",
  badge = "Live Screen Recording • 100% Manual Craftsmanship",
  steps = [
    {
      title: "Hand-Crafted Bezier Paths",
      desc: "Manually placing minimal anchor points along contours to maintain buttery-smooth organic curves without bumpy facets.",
    },
    {
      title: "Geometric Symmetry & Corner Radii",
      desc: "Mathematical alignment of geometric shapes, badge borders, and typographic counter-spaces.",
    },
    {
      title: "Color Separation & Layer Hierarchy",
      desc: "Arranged into clean cut-ready or print-ready spot layers with choke/trap compensation.",
    },
    {
      title: "Final Machine Verification",
      desc: "Checked for zero overlapping nodes, closed paths, and infinite resolution scalability (AI, EPS, SVG, PDF).",
    },
  ],
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn("Video playback error:", err);
      });
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className="rounded-3xl bg-card border border-border overflow-hidden shadow-2xl relative">
      {/* Subtle accent glow background */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#3C9E61]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#3C9E61]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="p-6 sm:p-10 lg:p-12 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-8 space-y-3">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3C9E61]/10 border border-[#3C9E61]/30 text-[#3C9E61] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badge}</span>
            </div>
          )}
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Video Player Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Video Screen */}
          <div className="lg:col-span-8">
            <div
              className="relative aspect-video rounded-2xl overflow-hidden bg-black/90 border border-white/10 group cursor-pointer shadow-inner"
              onClick={togglePlay}
            >
              <video
                ref={videoRef}
                src={src}
                poster={poster}
                playsInline
                preload="metadata"
                loop
                muted={isMuted}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              />

              {/* Play / Pause Overlay Button */}
              <div
                className={`absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                <button
                  type="button"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#3C9E61] text-white flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover:scale-110 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
                  ) : (
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current translate-x-0.5" />
                  )}
                </button>
              </div>

              {/* Player Bottom Control Bar */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-semibold text-white/90 tracking-wide flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#3C9E61] animate-ping" />
                  Adobe Illustrator • Manual Redraw Footage
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Fullscreen"
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Process Breakdown List */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3C9E61]">
              Why Manual Precision Matters:
            </h3>

            <div className="space-y-3.5">
              {steps.map((st, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-background-secondary border border-border/80 hover:border-[#3C9E61]/40 transition-colors"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3C9E61] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">
                        {st.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-secondary-text mt-1 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
