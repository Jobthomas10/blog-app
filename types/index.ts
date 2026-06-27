export interface Post {
  id: string;
  title: string;
  description: string;
  content: string;
  coverImage: string;
  author: string;
  authorAvatar: string;
  category: string;
  publishedAt: string;
  readingTime: number; // in minutes
  tags: string[];
  featured: boolean;
  views: number;
}

export type Category = "All" | "Design" | "Technology" | "Code" | "Startup" | "Productivity";
