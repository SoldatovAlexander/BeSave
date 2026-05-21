export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  date?: string;
  imageUrl?: string;
  svgImage?: string;
  originalUrl?: string;
  isAiTranslated?: boolean;
  isVerified?: boolean;
  verificationNote?: string;
  sourceLinks?: string[];
  createdAt?: any;
  verificationStatus?: 'FAKE' | 'CHECKING' | 'VERIFIED';
}


export interface Category {
  name: string;
  count: number;
}
