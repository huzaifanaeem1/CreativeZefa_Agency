export type ServiceCategory =
  | "Design & Branding"
  | "Vector & Production"
  | "Embroidery"
  | "Digital & Marketing";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  category: ServiceCategory;
  heroHeading: string;
  seoTitle: string;
  seoDescription: string;
  features: string[];
  benefits: string[];
  deliverables: string[];
  industriesServed: string[];
  howItWorks: ServiceProcessStep[];
  relatedServices: string[];
  faqs: ServiceFAQ[];
}
