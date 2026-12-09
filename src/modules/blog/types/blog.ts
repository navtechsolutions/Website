export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogSEOInfo {
  title: string;
  description: string;
  keywords: string[];
}

export interface BlogContentBlock {
  type: 'paragraph' | 'heading' | 'list' | 'table' | 'image' | 'callout' | 'quote' | 'code';
  level?: 2 | 3 | 4;
  text?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  imageUrl?: string;
  caption?: string;
  code?: string;
  language?: string;
  calloutType?: 'info' | 'warning' | 'success' | 'danger';
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  category: string;
  author: Author;
  publishedDate: string;
  updatedDate?: string;
  readingTime: string;
  coverImage: string;
  thumbnail: string;
  content: BlogContentBlock[];
  faq: BlogFAQ[];
  tags: string[];
  relatedPosts: string[]; // slugs
  featured: boolean;
  seo: BlogSEOInfo;
}
