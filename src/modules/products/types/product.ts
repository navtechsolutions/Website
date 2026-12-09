export interface ProductHighlight {
  title: string;
  description: string;
}

export interface FeatureCoordinates {
  x: number; // percentage from left, e.g., 30
  y: number; // percentage from top, e.g., 45
  labelPosition: 'left' | 'right' | 'top' | 'bottom';
}

export interface ProductFeature {
  title: string;
  description: string;
  iconName: string; // represent Lucide icon name
  coordinates?: FeatureCoordinates; // For animated connection lines in the diagram
}

export interface ProductSpecification {
  parameter: string;
  value: string;
}

export interface ProductApplication {
  title: string;
  description: string;
  iconName: string; // represent Lucide icon name
}

export interface ProductDownload {
  title: string;
  description: string;
  fileUrl: string;
  fileSize: string;
}

export interface ProductFAQItem {
  question: string;
  answer: string;
}

export interface ProductSEOConfig {
  title: string;
  description: string;
  keywords: string[];
}

export interface ProductCTAConfig {
  title: string;
  subtitle: string;
  primaryBtnText: string;
  secondaryBtnText: string;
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

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  heroImage: string; // Location: public/images/products/<slug>.webp
  gallery: string[]; // Locations: public/images/products/<slug>-gallery-<index>.webp
  highlights: ProductHighlight[];
  features: ProductFeature[];
  technicalSpecifications: ProductSpecification[];
  applications: ProductApplication[];
  downloads: ProductDownload[];
  faq: ProductFAQItem[];
  cta: ProductCTAConfig;
  seo: ProductSEOConfig;
  heroPoints?: HeroPoint[];
}
