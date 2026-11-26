export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  thumbnail: string;
  slides?: string[]; // Multiple preview slides (e.g. Slide 1: Before & After, Slide 2: Vector Conversion)
  tags: string[];
  client?: string;
  year?: string;
  liveUrl?: string;
  featured?: boolean;
}
