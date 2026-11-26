"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

interface ChatOption {
  num: string;
  label: string;
  nextNode: string;
}

interface ChatLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: ChatOption[];
  links?: ChatLink[];
}

interface ChatNode {
  reply: string;
  options?: ChatOption[];
  links?: ChatLink[];
}

const MAIN_MENU_OPTIONS: ChatOption[] = [
  { num: "1", label: "Vector Tracing & Print Prepress", nextNode: "vector" },
  { num: "2", label: "Embroidery Digitizing & Patches", nextNode: "embroidery" },
  { num: "3", label: "Logo, 3D Branding & Apparel", nextNode: "branding" },
  { num: "4", label: "Video Editing, AI Cinematics & Motion", nextNode: "video" },
  { num: "5", label: "Web Development (Next.js / Shopify)", nextNode: "web" },
  { num: "6", label: "General Inquiries, Pricing & Rush Orders", nextNode: "inquiries" },
];

const CHAT_FLOW: Record<string, ChatNode> = {
  welcome: {
    reply:
      "Welcome to CreativeZefa Studio! 👋\n\nI'm your dedicated project concierge. Select an option (1–6) below or type a number to get instant details:",
    options: MAIN_MENU_OPTIONS,
  },
  vector: {
    reply:
      "1️⃣ Manual Vector Tracing & Print-Ready Artwork\nWe deliver 100% hand-drawn bezier vectors in Adobe Illustrator (zero auto-trace) calibrated for DTF, Screen Printing, Vinyl Plotters, and CNC.\n\n• Deliverables: AI, EPS, SVG, PDF/X, DXF\n• Turnaround: 4–24 Hours (Rush Available)",
    links: [
      { label: "Vector Artwork Service", href: "/services/vector-artwork" },
      { label: "Watch Real Vector Video", href: "/our-process" },
    ],
    options: [
      { num: "1", label: "Request a Vector Quote", nextNode: "quote" },
      { num: "2", label: "DTF, Screen Print & Gang Sheets", nextNode: "printing" },
      { num: "3", label: "Read Vector Tracing Guide", nextNode: "vector_blog" },
      { num: "4", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  vector_blog: {
    reply:
      "Explore our technical guide comparing Manual Bezier Tracing vs. Auto-Trace, along with verified before/after transformations:",
    links: [
      { label: "Manual Vector Tracing Guide", href: "/blog/manual-vector-tracing-vs-auto-trace-guide" },
      { label: "Before/After Portfolio", href: "/portfolio" },
    ],
    options: [
      { num: "1", label: "Start a Vector Project", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  printing: {
    reply:
      "🖨️ DTF, Screen Printing & Gang Sheet Prepress\nWe prepare 300 DPI true-transparent PNGs with white underbase choke, halftone fades, Pantone spot separations, and zero-waste 22\" gang sheets.",
    links: [
      { label: "DTF Printing Design", href: "/services/dtf-printing" },
      { label: "Screen Printing Art", href: "/services/screen-printing" },
      { label: "Gang Sheet Nesting", href: "/services/gang-sheet-design" },
    ],
    options: [
      { num: "1", label: "Get Prepress Quote", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  embroidery: {
    reply:
      "2️⃣ Commercial Embroidery Digitizing & Patches\nMachine-tested stitch files engineered for Tajima, Barudan & Brother heads with calibrated underlay & pull compensation.\n\n• Formats: DST, PES, EXP, JEF, EMB\n• Specialties: Caps, Left Chest, Jacket Back & 3D Puff\n• Turnaround: 4–12 Hours",
    links: [
      { label: "Embroidery Digitizing", href: "/services/embroidery-digitizing" },
      { label: "Custom Embroidery Patches", href: "/services/embroidery-patches" },
    ],
    options: [
      { num: "1", label: "Order Digitizing / Quote", nextNode: "quote" },
      { num: "2", label: "Read DST & 3D Puff Guide", nextNode: "embroidery_blog" },
      { num: "3", label: "View Embroidery Samples", nextNode: "portfolio_node" },
      { num: "4", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  embroidery_blog: {
    reply:
      "Discover how underlay architecture, stitch density, and 3D puff capping keep multi-head machines running with zero thread breaks:",
    links: [
      { label: "Embroidery Digitizing Blueprint", href: "/blog/embroidery-digitizing-dst-pes-puff-stitch-guide" },
      { label: "Submit Digitizing Brief", href: "/request-a-quote" },
    ],
    options: [
      { num: "1", label: "Request a Quote", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  branding: {
    reply:
      "3️⃣ Logo Design, 3D Emblems & Apparel Graphics\nBespoke minimalist & 3D metallic brand identities delivered with pure scalable vector master files and streetwear merchandise graphics.",
    links: [
      { label: "Logo Design Service", href: "/services/logo-design" },
      { label: "Apparel Graphic Design", href: "/services/apparel-graphic-design" },
      { label: "3D Logo Showcase", href: "/portfolio" },
    ],
    options: [
      { num: "1", label: "Start Brand / Logo Project", nextNode: "quote" },
      { num: "2", label: "Read 3D Logo Identity Guide", nextNode: "branding_blog" },
      { num: "3", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  branding_blog: {
    reply:
      "Learn how we craft logos that command attention in 3D mockups while remaining 100% vector-ready for print and embroidery:",
    links: [
      { label: "3D Logo & Identity Guide", href: "/blog/custom-3d-logo-design-brand-identity-guide" },
    ],
    options: [
      { num: "1", label: "Start a Project", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  video: {
    reply:
      "4️⃣ Video Editing, AI Cinematics & Motion Graphics\nHigh-retention commercial video editing, 2D/3D logo animations, kinetic typography, Reels/TikTok edits, and photorealistic AI brand commercials.",
    links: [
      { label: "AI Cinematic Videos", href: "/services/ai-cinematic-videos" },
      { label: "Animation & Motion Graphics", href: "/services/animation-motion-graphics" },
      { label: "Social Media Management", href: "/services/social-media-management" },
    ],
    options: [
      { num: "1", label: "Book Video / Motion Project", nextNode: "quote" },
      { num: "2", label: "Read AI Video & Social Guide", nextNode: "video_blog" },
      { num: "3", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  video_blog: {
    reply:
      "See how AI cinematic visuals and motion graphics boost retention across Instagram Reels and LinkedIn campaigns:",
    links: [
      { label: "AI Video & Motion Guide", href: "/blog/ai-cinematic-videos-motion-graphics-social-growth" },
    ],
    options: [
      { num: "1", label: "Request Video Quote", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  web: {
    reply:
      "5️⃣ High-Speed Web Development (Next.js, Shopify & WordPress)\nCustom-engineered Next.js web applications, conversion-focused Shopify storefronts, and clean WordPress builds optimized for Core Web Vitals & SEO.",
    links: [
      { label: "Next.js Web Development", href: "/services/web-development" },
      { label: "Shopify Store Builds", href: "/services/shopify-development" },
      { label: "WordPress Development", href: "/services/wordpress-development" },
    ],
    options: [
      { num: "1", label: "Request Website Quote", nextNode: "quote" },
      { num: "2", label: "View Live Web Portfolio", nextNode: "portfolio_node" },
      { num: "3", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  inquiries: {
    reply:
      "6️⃣ General Inquiries, Pricing & VIP Rush Support\n• Standard Turnaround: 12–24 Hours\n• Express / Rush Delivery: 4–8 Hours\n• Direct Email: hello@creativezefa.art\n• Worldwide Coverage: USA, UK, Canada, Australia & Global\n\nConnect directly via WhatsApp, Quote Form, or Email:",
    links: [
      { label: "Chat on WhatsApp", href: SITE_CONFIG.social.whatsapp, external: true },
      { label: "Request Custom Quote", href: "/request-a-quote" },
      { label: "Send Direct Message", href: "/contact" },
      { label: "Instagram", href: SITE_CONFIG.social.instagram, external: true },
      { label: "LinkedIn", href: SITE_CONFIG.social.linkedin, external: true },
    ],
    options: [
      { num: "1", label: "Open WhatsApp Direct Chat", nextNode: "whatsapp" },
      { num: "2", label: "View Frequently Asked Questions", nextNode: "faq_node" },
      { num: "3", label: "Explore Our 6-Step Process", nextNode: "process_node" },
      { num: "4", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  whatsapp: {
    reply:
      "💬 Direct WhatsApp Studio Line\nConnect instantly with our CreativeZefa team on WhatsApp for fast project quotes, file checks, and rush orders:",
    links: [
      { label: "Message Us on WhatsApp", href: SITE_CONFIG.social.whatsapp, external: true },
      { label: "Request Quote Form", href: "/request-a-quote" },
    ],
    options: [
      { num: "1", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  faq_node: {
    reply:
      "Get instant answers about file formats, revision policies, bulk agency pricing, and commercial NDA confidentiality:",
    links: [
      { label: "Open Client FAQ", href: "/faq" },
      { label: "Contact Studio", href: "/contact" },
    ],
    options: [
      { num: "1", label: "Start a Project Quote", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  process_node: {
    reply:
      "See how our 6-stage workflow (Discover → Plan → Create → Review → Deliver → Support) guarantees flawless output:",
    links: [
      { label: "Explore Our Process", href: "/our-process" },
    ],
    options: [
      { num: "1", label: "Start a Project Quote", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  portfolio_node: {
    reply:
      "Explore our verified work across 3D Logos, Vector Before/After redraws, Embroidery sew-outs, and live Next.js websites:",
    links: [
      { label: "Open Full Portfolio", href: "/portfolio" },
    ],
    options: [
      { num: "1", label: "Start a Project Quote", nextNode: "quote" },
      { num: "2", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
  quote: {
    reply:
      "🚀 Let's Launch Your Project\nSubmit your project specifications on our Quote page, chat directly on WhatsApp, or send a message via Contact — we respond promptly!",
    links: [
      { label: "Chat on WhatsApp", href: SITE_CONFIG.social.whatsapp, external: true },
      { label: "Request a Free Quote", href: "/request-a-quote" },
      { label: "Send Direct Message (/contact)", href: "/contact" },
      { label: "Instagram @creativezefa", href: SITE_CONFIG.social.instagram, external: true },
      { label: "Facebook", href: SITE_CONFIG.social.facebook, external: true },
    ],
    options: [
      { num: "1", label: "Back to Main Menu", nextNode: "welcome" },
    ],
  },
};

export const StudioAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "bot",
      text: CHAT_FLOW.welcome.reply,
      options: CHAT_FLOW.welcome.options,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Show welcome greeting bubble automatically when visitor opens website
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowWelcomePopup(true);
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const pushBotNode = (nodeKey: string) => {
    const node = CHAT_FLOW[nodeKey] || CHAT_FLOW.welcome;
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: node.reply,
          options: node.options,
          links: node.links,
        },
      ]);
      setIsTyping(false);
    }, 280);
  };

  const handleOptionSelect = (option: ChatOption) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: `${option.num}. ${option.label}`,
      },
    ]);
    pushBotNode(option.nextNode);
  };

  const handleReset = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: "bot",
        text: CHAT_FLOW.welcome.reply,
        options: CHAT_FLOW.welcome.options,
      },
    ]);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    setInputValue("");

    const lastBotMsg = [...messages].reverse().find((m) => m.sender === "bot");
    const matchedOption = lastBotMsg?.options?.find(
      (opt) => opt.num === trimmed || opt.label.toLowerCase() === trimmed.toLowerCase()
    );

    if (matchedOption) {
      handleOptionSelect(matchedOption);
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: trimmed,
      },
    ]);

    const lower = trimmed.toLowerCase();
    if (lower === "0" || lower.includes("menu") || lower === "hi" || lower === "hello") {
      pushBotNode("welcome");
    } else if (lower.includes("vector") || lower.includes("trace") || lower.includes("print") || lower.includes("dtf")) {
      pushBotNode("vector");
    } else if (lower.includes("embroid") || lower.includes("dst") || lower.includes("patch")) {
      pushBotNode("embroidery");
    } else if (lower.includes("logo") || lower.includes("brand") || lower.includes("3d") || lower.includes("apparel")) {
      pushBotNode("branding");
    } else if (lower.includes("video") || lower.includes("edit") || lower.includes("motion") || lower.includes("anim") || lower.includes("reel")) {
      pushBotNode("video");
    } else if (lower.includes("web") || lower.includes("shopify") || lower.includes("wordpress") || lower.includes("site")) {
      pushBotNode("web");
    } else if (lower.includes("whatsapp") || lower.includes("number") || lower.includes("phone") || lower.includes("call") || lower === "wa") {
      pushBotNode("whatsapp");
    } else if (lower.includes("inquir") || lower.includes("quote") || lower.includes("price") || lower.includes("contact") || lower.includes("rush")) {
      pushBotNode("inquiries");
    } else {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text: "Please select an option (1–6) below so I can connect you with the right specialist:",
            options: MAIN_MENU_OPTIONS,
          },
        ]);
        setIsTyping(false);
      }, 280);
    }
  };

  const openChat = () => {
    setIsOpen(true);
    setShowWelcomePopup(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Auto Welcome Greeting Bubble */}
      <AnimatePresence>
        {showWelcomePopup && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="max-w-[285px] sm:max-w-[310px] p-4 rounded-2xl bg-[#191C1F]/95 backdrop-blur-xl border border-[#3C9E61]/50 shadow-[0_12px_35px_rgba(0,0,0,0.5)] relative cursor-pointer group"
            onClick={openChat}
          >
            <button
              type="button"
              aria-label="Dismiss greeting"
              onClick={(e) => {
                e.stopPropagation();
                setShowWelcomePopup(false);
              }}
              className="absolute top-2.5 right-2.5 p-1 rounded-full text-secondary-muted hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-start gap-3 pr-4">
              <div className="w-9 h-9 rounded-xl bg-[#3C9E61]/20 border border-[#3C9E61]/40 flex items-center justify-center shrink-0 text-[#3C9E61]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span>Welcome to CreativeZefa! 👋</span>
                </p>
                <p className="text-[11px] text-secondary-text leading-relaxed">
                  Looking for Vector Tracing, Embroidery, Video Editing, Web Dev, or a Quote? Tap to select options 1–6.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="w-[calc(100vw-2.5rem)] sm:w-[390px] h-[540px] max-h-[80vh] rounded-2xl bg-[#14171A] border border-border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[#191C1F] border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative w-9 h-9 rounded-xl bg-[#3C9E61]/15 border border-[#3C9E61]/40 flex items-center justify-center text-[#3C9E61]">
                  <Sparkles className="w-4 h-4" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#3C9E61] border-2 border-[#191C1F]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight flex items-center gap-1.5">
                    <span>
                      <span className="text-[#3C9E61]">Creative</span>Zefa Concierge
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider bg-[#3C9E61]/20 text-[#3C9E61] border border-[#3C9E61]/30">
                      VIP
                    </span>
                  </h3>
                  <p className="text-[11px] text-secondary-muted">
                    Online • Select an option (1–6)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Restart Chat"
                  aria-label="Restart chat"
                  className="p-2 rounded-lg text-secondary-muted hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="p-2 rounded-lg text-secondary-muted hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-[#3C9E61] text-white font-semibold rounded-br-sm"
                        : "bg-[#1D2124] border border-border text-secondary-text rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Action Links */}
                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[94%]">
                      {msg.links.map((lnk) =>
                        lnk.external ? (
                          <a
                            key={lnk.href}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#3C9E61]/15 border border-[#3C9E61]/30 text-[11px] font-bold text-[#3C9E61] hover:bg-[#3C9E61] hover:text-white transition-colors"
                          >
                            <span>{lnk.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </a>
                        ) : (
                          <Link
                            key={lnk.href}
                            href={lnk.href}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#3C9E61]/15 border border-[#3C9E61]/30 text-[11px] font-bold text-[#3C9E61] hover:bg-[#3C9E61] hover:text-white transition-colors"
                          >
                            <span>{lnk.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        )
                      )}
                    </div>
                  )}

                  {/* Clickable Numbered Quick-Reply Options */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="mt-2.5 w-full space-y-1.5">
                      {msg.options.map((opt) => (
                        <button
                          key={`${msg.id}-${opt.num}-${opt.label}`}
                          type="button"
                          onClick={() => handleOptionSelect(opt)}
                          className="w-full text-left px-3 py-2 rounded-xl bg-background-secondary border border-border hover:border-[#3C9E61] hover:bg-[#3C9E61]/10 text-xs text-white transition-all flex items-center gap-2.5 group cursor-pointer"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#3C9E61]/20 text-[#3C9E61] font-extrabold text-[11px] flex items-center justify-center shrink-0 group-hover:bg-[#3C9E61] group-hover:text-white transition-colors">
                            {opt.num}
                          </span>
                          <span className="font-medium flex-1">{opt.label}</span>
                          <ArrowRight className="w-3 h-3 text-secondary-muted group-hover:text-[#3C9E61] transition-colors" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-[#1D2124] border border-border flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3C9E61] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3C9E61] animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3C9E61] animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSendText}
              className="p-3 bg-[#191C1F] border-t border-border flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type 1–6 or ask anything..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-background border border-border text-xs text-white placeholder:text-secondary-muted focus:outline-none focus:border-[#3C9E61] transition-colors"
              />
              <button
                type="submit"
                aria-label="Send reply"
                className="p-2.5 rounded-xl bg-[#3C9E61] hover:bg-[#348A54] text-white transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        aria-label={isOpen ? "Close studio concierge" : "Open studio concierge"}
        className="relative w-14 h-14 rounded-2xl bg-[#3C9E61] hover:bg-[#348A54] text-white shadow-[0_8px_30px_rgba(60,158,97,0.45)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#111315] animate-pulse" />
          </>
        )}
      </button>
    </div>
  );
};
