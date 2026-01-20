// Temporary mock data - Gradually replace with API calls to Payload CMS
// Use the api service from '@/services/api' to fetch real data

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  subcategory?: string;
  colors?: string[];
  sizes?: string[];
  details?: string[];
  rating?: number;
  reviews?: number;
  stock?: number;
  isNew?: boolean;
  isSale?: boolean;
  isTrending?: boolean;
  isLimited?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  category: string;
  tags: string[];
  readTime: string;
  readingTime: number;
  featured?: boolean;
}

// All mock data removed - data now comes from MongoDB via Payload CMS backend
export const products: Product[] = [];

export const categories = [];

export const blogPosts: BlogPost[] = [];

export const blogCategories = [
  "All",
  "Fashion",
  "Lifestyle",
  "Design",
  "Sustainability",
  "Culture",
];
