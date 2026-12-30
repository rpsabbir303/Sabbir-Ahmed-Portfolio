export type ProjectCategory =
  | "Mobile App"
  | "Web App"
  | "SaaS"
  | "Dashboard"
  | "UX/UI"
  | "Healthcare Platform"
  | "Automotive Platform"
  | "Ride Sharing"
  | "Electric Vehicle"
  | "SaaS CRM"
  | "SaaS Accounting"
  | "Point of Sale"
  | "SaaS Website"
  | "Marketplace"
  | "HRM SaaS"
  | "Streaming";

export type Project = {
  id: string;
  slug: string;
  dribbbleUrl?: string;
  title: string;
  description: string;
  summary?: string;
  category: ProjectCategory;
  featured?: boolean;
  thumbnail: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  accent: string;
  accentGlow: string;
  mockupType:
    | "phones"
    | "phone-pedestal"
    | "laptop-red"
    | "laptop-light"
    | "phone-blue"
    | "website-collage";
  caseStudy: {
    overview: string;
    problem: string;
    solution: string;
    features: string[];
    techStack: string[];
    screenshots: string[];
  };
  reversed?: boolean;
};

export type LiveProductGroup = "b2b" | "websites" | "mobile";

export type LiveProduct = {
  id: string;
  name: string;
  category: string;
  platform: string;
  group: LiveProductGroup;
  description: string;
  thumbnail: string;
  accent: string;
  href?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
};
