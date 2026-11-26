export const SITE_CONFIG = {
  name: "CreativeZefa",
  founder: "Huzaifa Naeem",
  tagline: "Creative Design. Technical Precision. Digital Innovation.",
  positioning: "Your Creative Partner for Design, Production & Digital Growth.",
  description:
    "CreativeZefa is a premier full-service creative agency specializing in machine embroidery digitizing, manual vector artwork tracing, custom logo design, DTF textile prepress, and high-performance Next.js web development for USA, UK, and worldwide businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://creativezefa.art",
  contact: {
    email: "hello@creativezefa.art", // Owner will configure active inbox
    supportEmail: "support@creativezefa.art",
    location: "Global Studio serving USA, UK & Worldwide",
    hours: "Monday – Friday: 9:00 AM – 6:00 PM EST",
  },
  social: {
    instagram: "https://instagram.com/creativezefa",
    linkedin: "https://www.linkedin.com/in/huzaifa-creativezefa-307b1638a/",
    facebook: "https://www.facebook.com/creativezefa",
    whatsapp: "https://wa.me/message/PMGOOOEGCEL2N1",
    behance: "https://behance.net/creativezefa",
    dribbble: "https://dribbble.com/creativezefa",
  },
  navigation: {
    mainCta: {
      label: "Start a Project",
      href: "/request-a-quote",
    },
  },
} as const;
