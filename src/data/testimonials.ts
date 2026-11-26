export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  rating: number;
  date: string;
  review: string;
  service: string;
  verified: boolean;
  avatar?: string;
}

export const googleReviewsData: Testimonial[] = [
  {
    id: "rev-1",
    name: "Lisa Campbell",
    role: "Small Business Owner",
    company: "Campbell Apparel Co.",
    rating: 5,
    date: "2 weeks ago",
    review:
      "I had a blurry old logo that I thought was unusable. CreativeZefa transformed it into a crisp, razor-sharp professional vector that looks amazing on our merchandise, packaging, and website. Flawless turnaround and communication!",
    service: "Vector Artwork & Redraw",
    verified: true,
  },
  {
    id: "rev-2",
    name: "James Wilson",
    role: "Production Director",
    company: "Apex Print & Garment",
    rating: 5,
    date: "1 month ago",
    review:
      "From simple logos to complex jacket back designs, CreativeZefa handles everything with surgical precision. Our production team loves how clean their files are — no overlapping lines or bad curves, zero adjustments needed on our end.",
    service: "Print-Ready Vector Art",
    verified: true,
  },
  {
    id: "rev-3",
    name: "Sarah Jenkins",
    role: "Owner & Lead Operator",
    company: "StitchCraft Embroidery Studio",
    rating: 5,
    date: "3 weeks ago",
    review:
      "The embroidery digitizing stitch quality is consistently world-class. Every DST file runs smoothly on our Tajima and Barudan multi-head machines with zero thread breaks or puckering. Fast, dependable, and accurate.",
    service: "Embroidery Digitizing",
    verified: true,
  },
  {
    id: "rev-4",
    name: "Jennifer Miller",
    role: "Managing Partner",
    company: "NextLevel DTF Transfers",
    rating: 5,
    date: "1 month ago",
    review:
      "The vector files we receive are 100% dialled in for DTF printing. Choke compensation, transparent background, and vibrant spot colors are spot-on. Our customers love the print sharpness and our reorders have skyrocketed.",
    service: "DTF Printing Artwork",
    verified: true,
  },
  {
    id: "rev-5",
    name: "Marcus Taylor",
    role: "Creative Director",
    company: "Vanguard Brand Collective",
    rating: 5,
    date: "2 months ago",
    review:
      "CreativeZefa always delivers on time, often ahead of schedule, and revisions are lightning-fast. They understand typography, vector bezier curves, and production constraints better than any other agency we have hired.",
    service: "Brand Identity & Vector Design",
    verified: true,
  },
  {
    id: "rev-6",
    name: "Priya Sharma",
    role: "Senior Graphic Designer",
    company: "Studio Nova NY",
    rating: 5,
    date: "2 months ago",
    review:
      "As a designer myself, I have very high standards for vector paths. Complex artwork with gradients and thousands of nodes was traced beautifully by hand. They understand technical requirements down to the millimeter.",
    service: "Manual Vector Tracing",
    verified: true,
  },
  {
    id: "rev-7",
    name: "David Ross",
    role: "Head of Manufacturing",
    company: "Custom Thread Works",
    rating: 5,
    date: "3 months ago",
    review:
      "Fast turnaround and very accurate sew-outs. 3D puff embroidery files had the right density and pull compensation built in. CreativeZefa has become an essential part of our daily factory production workflow.",
    service: "3D Puff Digitizing",
    verified: true,
  },
  {
    id: "rev-8",
    name: "Alex Martinez",
    role: "E-Commerce Founder",
    company: "RezuPro Web Platform",
    rating: 5,
    date: "3 months ago",
    review:
      "Huzaifa and his team rebuilt our web platform with Next.js and Tailwind CSS. The website is blazing fast, conversions jumped by nearly 30% in the first 30 days, and our mobile user experience is completely seamless.",
    service: "Next.js Web Development",
    verified: true,
  },
];
