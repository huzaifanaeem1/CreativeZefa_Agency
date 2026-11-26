import type { FounderData } from "@/types";

/**
 * CreativeZefa Founder Profile Data
 * 
 * Single source of truth for Huzaifa Naeem, Founder of CreativeZefa.
 * Only verified brand information is included.
 * 
 * Image location: public/images/founder/
 * Replace the placeholder SVG with official high-res photography when available.
 */
export const founderData: FounderData = {
  name: "Huzaifa Naeem",
  designation: "Founder, CreativeZefa",
  professionalIntro:
    "Huzaifa Naeem is the founder of CreativeZefa, a creative agency offering graphic design, vector artwork, embroidery digitizing, printing solutions, web development, animation, and digital creative services.",
  biography:
    "Huzaifa Naeem established CreativeZefa with a clear mandate: to serve as an international creative partner for brands, apparel decorators, and businesses requiring both high-level design vision and uncompromising technical precision. By bridging the gap between artistic ingenuity and industrial manufacturing requirements—such as machine embroidery digitizing, color-separated print prepress, and modern web applications—Huzaifa directs the agency's multidisciplinary team to deliver assets that perform flawlessly in production and drive commercial growth.",
  photograph: {
    src: "/images/founder/huzaifa-naeem-creativezefa-founder.svg",
    alt: "Huzaifa Naeem, Founder of CreativeZefa",
    width: 600,
    height: 750,
  },
  areasOfExpertise: [
    "Creative Direction & Brand Identity",
    "Vector Artwork & Raster Conversion",
    "Production-Ready Prepress & Color Separation",
    "Machine Embroidery Digitizing Oversight",
    "Apparel Graphic Systems & Merchandising",
    "Modern Web Development & Digital Strategy",
  ],
  socialLinks: [
    {
      platform: "Instagram",
      url: "https://instagram.com/creativezefa",
      label: "@creativezefa",
    },
    {
      platform: "Website",
      url: "https://creativezefa.art",
      label: "creativezefa.art",
    },
  ],
};
