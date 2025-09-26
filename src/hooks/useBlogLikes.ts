import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

// Global state to sync like counts across components
const likeCountCache = new Map<string, number>();
const likeSubscribers = new Map<string, Set<(count: number) => void>>();

// Subscribe to like count changes for a specific post
const subscribeLikeCount = (postId: string, callback: (count: number) => void) => {
  if (!likeSubscribers.has(postId)) {
    likeSubscribers.set(postId, new Set());
  }
  likeSubscribers.get(postId)!.add(callback);
  
  // Return unsubscribe function
  return () => {
    const subscribers = likeSubscribers.get(postId);
    if (subscribers) {
      subscribers.delete(callback);
      if (subscribers.size === 0) {
        likeSubscribers.delete(postId);
      }
    }
  };
};

// Notify all subscribers of a like count change
const notifyLikeCountChange = (postId: string, newCount: number) => {
  likeCountCache.set(postId, newCount);
  const subscribers = likeSubscribers.get(postId);
  if (subscribers) {
    subscribers.forEach(callback => callback(newCount));
  }
};

interface BlogLikesData {
  likeCount: number;
  loading: boolean;
}

// Get user's IP address (simplified approach)
const getUserIP = async (): Promise<string> => {
  try {
    // Use a combination of factors for uniqueness
    const userAgent = navigator.userAgent;
    const language = navigator.language;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const screen = `${screen.width}x${screen.height}`;
    
    // Create a simple hash from these factors
    const fingerprint = `${userAgent}-${language}-${timezone}-${screen}`;
    
    // Simple hash function
    let hash = 0;
    for (let i = 0; i < fingerprint.length; i++) {
      const char = fingerprint.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    
    return `user_${Math.abs(hash)}`;
  } catch (error) {
    // Fallback to random ID stored in localStorage
    let userId = localStorage.getItem('blog_user_id');
    if (!userId) {
      userId = `user_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('blog_user_id', userId);
    }
    return userId;
  }
};

export const useBlogLikes = (postId: string): BlogLikesData & {
  addLike: () => Promise<void>;
} => {
  const [likeCount, setLikeCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [userIP, setUserIP] = useState<string>('');

  // Subscribe to like count changes for this post
  useEffect(() => {
    if (!postId) return;
    
    // Check if we have cached data
    const cachedCount = likeCountCache.get(postId);
    if (cachedCount !== undefined) {
      setLikeCount(cachedCount);
    }
    
    // Subscribe to changes
    const unsubscribe = subscribeLikeCount(postId, (newCount) => {
      setLikeCount(newCount);
    });
    
    return unsubscribe;
  }, [postId]);

  // Get user IP on mount
  useEffect(() => {
    getUserIP().then(setUserIP);
  }, []);

  // Fetch like data when postId or userIP changes
  useEffect(() => {
    if (!postId || !userIP) return;

    const fetchLikeData = async () => {
      try {
        setLoading(true);

        // Get like count only
        const { count, error } = await supabase
          .from('blog_likes')
          .select('*', { count: 'exact', head: true })
          .eq('post_id', postId);

        if (error) throw error;
        setLikeCount(count || 0);
        
        // Update global cache and notify other components
        notifyLikeCountChange(postId, count || 0);
      } catch (error) {
        console.error('Error fetching like count:', error);
        setLikeCount(0);
        notifyLikeCountChange(postId, 0);
      } finally {
        setLoading(false);
      }
    };

    fetchLikeData();
  }, [postId, userIP]);

  // Create a stable fetchLikeData function for use in toggleLike
  const refetchLikeData = useCallback(async () => {
    if (!postId || !userIP) return;

    try {
      // Get like count only
      const { count, error } = await supabase
        .from('blog_likes')
        .select('*', { count: 'exact', head: true })
        .eq('post_id', postId);

      if (error) throw error;
      setLikeCount(count || 0);
      
      // Update global cache and notify other components
      notifyLikeCountChange(postId, count || 0);
    } catch (error) {
      console.error('Error fetching like count:', error);
      setLikeCount(0);
      notifyLikeCountChange(postId, 0);
    }
  }, [postId, userIP]);

  const addLike = async () => {
    if (!postId || !userIP || loading) return;

    try {
      // Always add a new like (no uniqueness constraint)
      const { error } = await supabase
        .from('blog_likes')
        .insert({
          post_id: postId,
          user_ip: `${userIP}_${Date.now()}_${Math.random()}`, // Make each like unique
          user_agent: navigator.userAgent.substring(0, 255)
        });

      if (error) throw error;

      // Optimistically update the count
      const newCount = likeCount + 1;
      setLikeCount(newCount);
      
      // Update global cache and notify other components
      notifyLikeCountChange(postId, newCount);
    } catch (error) {
      console.error('Error adding like:', error);
      // Re-sync with database on any error to ensure correct state
      await refetchLikeData();
    }
  };

  return {
    likeCount,
    loading,
    addLike
  };
};