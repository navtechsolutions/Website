export interface IndustryStat {
  value: string;
  label: string;
}

export interface IndustryOverview {
  text: string;
  stats: IndustryStat[];
  bulletPoints: string[];
}

export interface IndustryFeature {
  title: string;
  description: string;
}

export interface IndustryDashboard {
  title: string;
  subtitle: string;
  description: string;
  image: string; // Dashboard preview image path (with comments indicating replacement)
  features: string[];
}

export interface IndustryMobileAppFeature {
  title: string;
  description: string;
  iconName: string; // lucide icon name representation
}

export interface IndustryMobileApp {
  title: string;
  subtitle: string;
  description: string;
  features: IndustryMobileAppFeature[];
}

export interface IndustryAddon {
  title: string;
  description: string;
  iconName: string; // lucide icon name representation
  image: string; // replaceable image path
}

export interface IndustryFAQItem {
  question: string;
  answer: string;
}

export interface IndustrySEOConfig {
  title: string;
  description: string;
  keywords: string[];
}

export interface IndustryCTAConfig {
  title: string;
  subtitle: string;
}

export interface HeroPoint {
  id: number;
  title: string;
  x: string;
  y: string;
  icon?: string;
  color?: string;
  description?: string;
  connectorLineLength?: number;
}

export interface Industry {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  heroImage: string; // replaceable image path
  heroPoints: HeroPoint[];
  overview: IndustryOverview;
  features: IndustryFeature[];
  dashboard: IndustryDashboard;
  mobileApp: IndustryMobileApp;
  addons: IndustryAddon[];
  faq: IndustryFAQItem[];
  seo: IndustrySEOConfig;
  cta: IndustryCTAConfig;
}
