import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { BlogPost } from '../types/blog';

// Cache for individual posts
const postCache = new Map<string, { data: BlogPost; timestamp: number }>();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes for individual posts

const isCacheValid = (timestamp: number) => {
  return Date.now() - timestamp < CACHE_DURATION;
};

export const useSinglePost = (slug: string) => {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return;

      console.log('useSinglePost - fetching slug:', slug);
      // Check cache first
      const cached = postCache.get(slug);
      if (cached && isCacheValid(cached.timestamp)) {
        console.log('useSinglePost - using cached data for:', slug);
        setPost(cached.data);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        console.log('useSinglePost - querying database for slug:', slug);
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('slug', slug)
          .in('status', ['published', 'draft']) // Allow both published and draft for debugging
          .single();

        console.log('useSinglePost - query result:', { data, error });
        if (error) throw error;

        // Cache the result
        postCache.set(slug, {
          data: data,
          timestamp: Date.now()
        });

        console.log('useSinglePost - setting post data:', data);
        setPost(data);
      } catch (err) {
        console.error('useSinglePost - error:', err);
        setError(err instanceof Error ? err.message : 'Post not found');
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  return { post, loading, error };
};