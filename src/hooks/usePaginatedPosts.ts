import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { BlogPost } from '../types/blog';

interface UsePaginatedPostsOptions {
  pageSize?: number;
  includeUnpublished?: boolean;
  searchTerm?: string;
  topic?: string;
}

export const usePaginatedPosts = ({
  pageSize = 6,
  includeUnpublished = false,
  searchTerm = '',
  topic = ''
}: UsePaginatedPostsOptions = {}) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const fetchPosts = async (page: number = 0, reset: boolean = true) => {
    try {
      if (reset) {
        setLoading(true);
        setError(null);
      }

      let query = supabase
        .from('blog_posts')
        .select('id, title, excerpt, slug, status, featured_image, topic, created_at, published_at', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(page * pageSize, (page + 1) * pageSize - 1);

      if (!includeUnpublished) {
        query = query.eq('status', 'published');
      }

      if (searchTerm) {
        query = query.or(`title.ilike.%${searchTerm}%,excerpt.ilike.%${searchTerm}%`);
      }

      if (topic) {
        query = query.eq('topic', topic);
      }

      const { data, error, count } = await query;

      if (error) throw error;

      const newPosts = data || [];
      
      if (reset) {
        setPosts(newPosts);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
      }

      setTotalCount(count || 0);
      setHasMore(newPosts.length === pageSize);
      setCurrentPage(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchPosts(currentPage + 1, false);
    }
  };

  const refresh = () => {
    setCurrentPage(0);
    fetchPosts(0, true);
  };

  useEffect(() => {
    refresh();
  }, [pageSize, includeUnpublished, searchTerm, topic]);

  return {
    posts,
    loading,
    error,
    hasMore,
    totalCount,
    loadMore,
    refresh,
  };
};