export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface FounderData {
  name: string;
  designation: string;
  biography: string;
  photograph: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  professionalIntro: string;
  areasOfExpertise: string[];
  socialLinks?: SocialLink[];
}
