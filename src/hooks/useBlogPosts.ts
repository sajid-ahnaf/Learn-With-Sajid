import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { BlogPost } from '../types/blog';

// Cache for blog posts
const postsCache = new Map<string, { data: BlogPost[]; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Check if cache is valid
const isCacheValid = (timestamp: number) => {
  return Date.now() - timestamp < CACHE_DURATION;
};

export const useBlogPosts = (includeUnpublished = false) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    const cacheKey = includeUnpublished ? 'all' : 'published';
    const cached = postsCache.get(cacheKey);
    
    // Return cached data if valid
    if (cached && isCacheValid(cached.timestamp)) {
      setPosts(cached.data);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      let query = supabase
        .from('blog_posts')
        .select('id, title, content, excerpt, slug, status, featured_image, topic, author_id, created_at, updated_at, published_at')
        .order('created_at', { ascending: false });

      if (!includeUnpublished) {
        query = query.eq('status', 'published');
      }

      const { data, error } = await query;

      if (error) throw error;
      const postsData = data || [];
      
      // Cache the results
      postsCache.set(cacheKey, {
        data: postsData,
        timestamp: Date.now()
      });
      
      setPosts(postsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [includeUnpublished]);

  const createPost = async (post: Partial<BlogPost>) => {
    const { data, error } = await supabase
      .from('blog_posts')
      .insert(post)
      .select()
      .single();

    if (!error) {
      // Clear cache when creating new post
      postsCache.clear();
      fetchPosts();
    }

    return { data, error };
  };

  const updatePost = async (id: string, updates: Partial<BlogPost>) => {
    const { data, error } = await supabase
      .from('blog_posts')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (!error) {
      // Clear cache when updating post
      postsCache.clear();
      fetchPosts();
    }

    return { data, error };
  };

  const deletePost = async (id: string) => {
    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id);

    if (!error) {
      // Clear cache when deleting post
      postsCache.clear();
      fetchPosts();
    }

    return { error };
  };

  return {
    posts,
    loading,
    error,
    createPost,
    updatePost,
    deletePost,
    refetch: fetchPosts,
  };
};