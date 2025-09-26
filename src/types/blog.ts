export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  status: 'draft' | 'published';
  featured_image?: string;
  topic?: string;
  author_id: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
}

export interface Author {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
}