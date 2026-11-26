"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export const PageLoader: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 950);

    return () => clearTimeout(timer);
  }, []);

  // Top progress bar during page switches / route transitions
  const [routeChanging, setRouteChanging] = useState(false);
  useEffect(() => {
    if (!mounted) return;
    setRouteChanging(true);
    const routeTimer = setTimeout(() => {
      setRouteChanging(false);
    }, 400);
    return () => clearTimeout(routeTimer);
  }, [pathname, mounted]);

  if (!mounted) return null;

  return (
    <>
      {/* Top ambient navigation loader bar (Active on route navigation or network lag) */}
      <AnimatePresence>
        {routeChanging && (
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#3C9E61] to-[#3C9E61] shadow-[0_0_12px_#3C9E61] z-[9999] origin-left pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Initial Entry Agency Preloader Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
            className="fixed inset-0 z-[99999] bg-[#111315] flex flex-col items-center justify-center pointer-events-none select-none"
          >
            {/* Ambient Background Glow */}
            <div className="absolute w-72 h-72 bg-[#3C9E61]/10 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center space-y-6">
              {/* Animated Official CreativeZefa Logo */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative flex items-center justify-center p-3 rounded-2xl bg-[#191C1F] border border-[#3C9E61]/30 shadow-[0_0_30px_-5px_rgba(60,158,97,0.4)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/Main-craetivezefa-logo/creativezefa.png"
                  alt="CreativeZefa Logo"
                  className="h-10 sm:h-12 w-auto object-contain animate-pulse"
                />

                {/* Rotating accent border ring */}
                <div className="absolute inset-0 rounded-2xl border border-[#3C9E61]/40 animate-ping opacity-25" />
              </motion.div>

              {/* Agency Brand Name & Tagline */}
              <div className="text-center space-y-1.5">
                <motion.h2
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15, duration: 0.35 }}
                  className="text-lg font-black tracking-widest text-white uppercase"
                >
                  Creative<span className="text-[#3C9E61]">Zefa</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.35 }}
                  className="text-[11px] font-semibold tracking-wider text-secondary-muted uppercase"
                >
                  Design &bull; Precision &bull; Digital
                </motion.p>
              </div>

              {/* Smooth Progress Indicator Bar */}
              <div className="w-44 h-1 rounded-full bg-[#1D2124] overflow-hidden border border-white/5">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-[#3C9E61]/60 via-[#3C9E61] to-[#3C9E61] shadow-[0_0_10px_#3C9E61]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
