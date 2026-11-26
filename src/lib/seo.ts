import type { Metadata } from "next";
import { SITE_CONFIG } from "./constants";
import type { ServiceItem } from "@/types";
import type { BlogPost } from "@/data/blogs";

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: "website" | "article";
}

export function getCanonicalUrl(path: string = ""): string {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function constructMetadata({
  title,
  description,
  path = "",
  image,
  noIndex = false,
  keywords,
  type = "website",
}: MetadataProps = {}): Metadata {
  // Prevent duplicate title suffixes if already formatted
  let pageTitle: string;
  if (!title) {
    pageTitle =
      "CreativeZefa | Manual Vector Tracing, Embroidery Digitizing & Web Agency";
  } else if (title.includes(SITE_CONFIG.name)) {
    pageTitle = title;
  } else {
    pageTitle = `${title} | ${SITE_CONFIG.name}`;
  }

  const pageDescription =
    description ||
    "CreativeZefa is a global creative & production agency specializing in 100% manual bezier vector tracing, commercial embroidery digitizing (DST/PES), DTF prepress, custom 3D logo design, video editing, and high-speed Next.js web development.";
  const defaultKeywords = [
    "CreativeZefa",
    "manual vector tracing",
    "raster to vector conversion",
    "embroidery digitizing DST PES",
    "DTF printing artwork",
    "custom 3D logo design",
    "Next.js web development agency",
    "video editing and AI cinematics",
  ];
  const canonicalUrl = getCanonicalUrl(path);
  const ogImage = image || `${SITE_CONFIG.url}/images/og-image.svg`;

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: pageTitle,
    description: pageDescription,
    keywords: keywords && keywords.length > 0 ? keywords : defaultKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [{ url: "/favicon.ico", sizes: "any" }],
      shortcut: "/favicon.ico",
      apple: "/Main-craetivezefa-logo/creativezefa.png",
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    legalName: "CreativeZefa",
    url: SITE_CONFIG.url,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_CONFIG.url}/#logo`,
      url: `${SITE_CONFIG.url}/images/icons/logo.svg`,
      caption: "CreativeZefa Logo",
    },
    description:
      "CreativeZefa is a full-service creative agency providing graphic design, vector artwork, embroidery digitizing, printing solutions, website development, animation, and digital marketing services.",
    email: SITE_CONFIG.contact.email,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_CONFIG.contact.email,
      contactType: "customer service",
      areaServed: ["US", "GB", "CA", "AU", "PK"],
      availableLanguage: ["English", "Urdu"],
    },
    founder: {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/#huzaifa-naeem`,
      name: SITE_CONFIG.founder,
      jobTitle: "Founder",
      url: `${SITE_CONFIG.url}/founder/huzaifa-naeem`,
      sameAs: [
        SITE_CONFIG.social.instagram,
        SITE_CONFIG.social.linkedin,
        SITE_CONFIG.social.facebook,
        SITE_CONFIG.social.behance,
        SITE_CONFIG.social.dribbble,
      ],
    },
    knowsAbout: [
      "Graphic Design",
      "Vector Artwork",
      "Raster to Vector Conversion",
      "Embroidery Digitizing",
      "Custom Embroidery Patches",
      "DTF Printing",
      "Screen Printing",
      "Gang Sheet Design",
      "Website Development",
      "Shopify Development",
      "WordPress Development",
      "AI Cinematic Videos",
      "Animation & Motion Graphics",
      "Social Media Management",
    ],
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.behance,
      SITE_CONFIG.social.dribbble,
    ],
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description:
      "Official website of CreativeZefa: Creative Design, Technical Precision, and Digital Innovation.",
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    inLanguage: "en-US",
  };
}

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_CONFIG.url}/#huzaifa-naeem`,
    name: "Huzaifa Naeem",
    jobTitle: "Founder",
    worksFor: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    description:
      "Huzaifa Naeem is the founder of CreativeZefa, a creative agency offering graphic design, vector artwork, embroidery digitizing, printing solutions, web development, animation, and digital creative services.",
    image: `${SITE_CONFIG.url}/images/founder/huzaifa-naeem-creativezefa-founder.svg`,
    url: `${SITE_CONFIG.url}/founder/huzaifa-naeem`,
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.behance,
      SITE_CONFIG.social.dribbble,
    ],
  };
}

export function generateBlogPostSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_CONFIG.url}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.seoDescription,
    image: `${SITE_CONFIG.url}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/#huzaifa-naeem`,
      name: post.author.name,
      url: `${SITE_CONFIG.url}${post.author.url}`,
    },
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": getCanonicalUrl(`/blog/${post.slug}`),
    },
    inLanguage: "en-US",
  };
}

export function generateServiceSchema(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/services/${service.slug}#service`,
    name: service.title,
    description: service.shortDescription,
    serviceType: service.title,
    provider: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    url: getCanonicalUrl(`/services/${service.slug}`),
    category: service.category,
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : getCanonicalUrl(item.url),
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
