import type { FAQItem } from "@/types";

export const faqsData: FAQItem[] = [
  // 1. General Questions
  {
    id: "faq-gen-1",
    category: "General Questions",
    question: "What is CreativeZefa and how does your agency operate?",
    answer:
      "CreativeZefa is a full-service international creative agency led by founder Huzaifa Naeem. We serve businesses, apparel brands, and commercial printers across the USA, UK, and worldwide. We unite graphic design, vector production, embroidery digitizing, and modern web development under one roof.",
  },
  {
    id: "faq-gen-2",
    category: "General Questions",
    question: "How do we begin a project with CreativeZefa?",
    answer:
      "You can start by submitting your project parameters through our 'Start a Project' quote form or contacting our studio directly. Our team reviews your files and requirements, provides a structured proposal, and begins production immediately upon confirmation.",
  },

  // 2. Graphic Design
  {
    id: "faq-gd-1",
    category: "Graphic Design",
    question: "Can CreativeZefa design according to our brand guidelines?",
    answer:
      "Yes. We strictly respect your brand guidelines, color formulas (Pantone, CMYK, RGB), typography scales, and visual rules to ensure brand consistency across all print and digital assets.",
  },
  {
    id: "faq-gd-2",
    category: "Graphic Design",
    question: "What master files are supplied for branding and collateral?",
    answer:
      "Deliverables include layered Adobe Illustrator (AI), Photoshop (PSD), or InDesign (INDD) source files, along with high-resolution print-ready PDFs and web PNGs.",
  },

  // 3. Vector Artwork
  {
    id: "faq-va-1",
    category: "Vector Artwork",
    question: "Why should we choose manual vector redraw over automated software tracing?",
    answer:
      "Automated auto-tracing tools generate thousands of jagged nodes, open paths, and inconsistent curve weights that cause cutter blades to jam and print registration errors. Our specialists redraw artwork 100% manually, guaranteeing clean bezier curves and minimal anchor points.",
  },
  {
    id: "faq-va-2",
    category: "Vector Artwork",
    question: "Can you vectorize low-resolution photos and hand sketches?",
    answer:
      "Yes. We specialize in transforming blurry JPEGs, cell phone photos, and hand-drawn concepts into crisp, infinitely scalable vector artwork.",
  },

  // 4. Printing & Gang Sheets
  {
    id: "faq-pr-1",
    category: "Printing & Gang Sheets",
    question: "What is white underbase choke and why is it important for DTF?",
    answer:
      "White underbase choke pulls the white ink layer slightly inward underneath the color layer. This prevents a visible white halo or outline around graphics when heat-pressed onto garments.",
  },
  {
    id: "faq-pr-2",
    category: "Printing & Gang Sheets",
    question: "How are gang sheets nested for roll printers?",
    answer:
      "We mathematically pack multiple designs onto your roll width (e.g. 22-inch or 24-inch) with precise cutting gaps and visual headers, maximizing film efficiency and reducing media waste by up to 35%.",
  },

  // 5. Embroidery Digitizing
  {
    id: "faq-emb-1",
    category: "Embroidery Digitizing",
    question: "Which machine file formats do you deliver for embroidery?",
    answer:
      "We provide Tajima (.DST), Brother (.PES), Melco (.EXP), Janome (.JEF), and Wilcom (.EMB) files, complete with visual thread color run sheets.",
  },
  {
    id: "faq-emb-2",
    category: "Embroidery Digitizing",
    question: "How do you prevent thread breaks and fabric puckering?",
    answer:
      "We program custom underlay structures and adjust push/pull compensation tailored specifically to the garment fabric—whether it is pique knit, twill, fleece, or structured cap buckram.",
  },

  // 6. Custom Patches
  {
    id: "faq-pat-1",
    category: "Custom Patches",
    question: "What border styles and backings do you support for custom patches?",
    answer:
      "We design for merrowed borders, laser-cut satin edges, and heat-cut borders, configured with iron-on, velcro (hook & loop), peel-and-stick, or sew-on backing options.",
  },
  {
    id: "faq-pat-2",
    category: "Custom Patches",
    question: "Do you supply the vector die-lines for laser cutting?",
    answer:
      "Yes. Every custom patch project includes 1:1 scale vector die-line cut paths configured for factory laser cutting machinery.",
  },

  // 7. Web Development
  {
    id: "faq-web-1",
    category: "Web Development",
    question: "What technologies do you use for custom web development?",
    answer:
      "We engineer modern web platforms using Next.js (App Router), React, TypeScript, and Tailwind CSS. For e-commerce, we specialize in custom Shopify Liquid themes and headless storefronts.",
  },
  {
    id: "faq-web-2",
    category: "Web Development",
    question: "Will our website be optimized for mobile devices and search engines?",
    answer:
      "Yes. All our web developments are mobile-first, achieve 90+ Core Web Vitals scores, feature semantic HTML, and include pre-configured OpenGraph metadata and schema markup.",
  },

  // 8. Video & Animation
  {
    id: "faq-vid-1",
    category: "Video & Animation",
    question: "How are AI cinematic videos produced for commercial brands?",
    answer:
      "We generate high-resolution visual sequences with consistent aesthetic prompting, followed by professional color grading in DaVinci Resolve, 4K upscaling, and custom sound design integration.",
  },
  {
    id: "faq-vid-2",
    category: "Video & Animation",
    question: "Can you provide animations for our website as code?",
    answer:
      "Yes. We export lightweight Lottie JSON animations that render natively in web browsers without slowing down page load speeds.",
  },

  // 9. Social Media Management
  {
    id: "faq-smm-1",
    category: "Social Media Management",
    question: "What is included in CreativeZefa's social media creative packages?",
    answer:
      "Packages include monthly visual content calendars, bespoke graphic carousels, short-form edited reels (9:16), feed aesthetic harmonization, and performance reporting.",
  },
  {
    id: "faq-smm-2",
    category: "Social Media Management",
    question: "Which platforms do you support?",
    answer:
      "We specialize in Instagram, TikTok, LinkedIn, YouTube Shorts, and Facebook.",
  },

  // 10. Pricing & Orders
  {
    id: "faq-ord-1",
    category: "Pricing & Orders",
    question: "How does CreativeZefa structure pricing for creative projects?",
    answer:
      "We provide transparent, flat-rate project estimates based on technical scope, file complexity, and turnaround requirements. We do not have hidden fees.",
  },
  {
    id: "faq-ord-2",
    category: "Pricing & Orders",
    question: "Do you offer rush turnaround for time-sensitive jobs?",
    answer:
      "Yes. Urgent vector redraws and embroidery digitizing can be queued for 24-hour turnaround upon request.",
  },
];
