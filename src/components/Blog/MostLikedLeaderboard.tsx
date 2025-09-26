import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Heart, Calendar, TrendingUp, Medal, Award } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { BlogPost } from '../../types/blog';
import { formatDate } from '../../utils/slugify';
import { LoadingSpinner } from '../UI/LoadingSpinner';

interface PostWithLikes extends BlogPost {
  like_count: number;
}

interface MostLikedLeaderboardProps {
  limit?: number;
  showRankings?: boolean;
  className?: string;
}

// Global cache for leaderboard data
const leaderboardCache = new Map<string, { data: PostWithLikes[]; timestamp: number }>();
const CACHE_DURATION = 2 * 60 * 1000; // 2 minutes cache

const isCacheValid = (timestamp: number) => {
  return Date.now() - timestamp < CACHE_DURATION;
};

export const MostLikedLeaderboard: React.FC<MostLikedLeaderboardProps> = ({ 
  limit = 10, 
  showRankings = true,
  className = '' 
}) => {
  const [posts, setPosts] = useState<PostWithLikes[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMostLikedPosts = async () => {
      const cacheKey = `leaderboard_${limit}`;
      const cached = leaderboardCache.get(cacheKey);
      
      // Return cached data if valid
      if (cached && isCacheValid(cached.timestamp)) {
        setPosts(cached.data);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Optimized query: Get posts and likes in parallel
        const [postsResult, likesResult] = await Promise.all([
          supabase
            .from('blog_posts')
            .select(`
              id,
              title,
              excerpt,
              slug,
              featured_image,
              topic,
              created_at,
              published_at,
              status
            `)
            .eq('status', 'published')
            .order('created_at', { ascending: false }),
          
          supabase
            .from('blog_likes')
            .select('post_id')
        ]);

        if (postsResult.error) throw postsResult.error;
        if (likesResult.error) throw likesResult.error;

        // Count likes for each post efficiently
        const likeCounts: Record<string, number> = {};
        (likesResult.data || []).forEach(like => {
          likeCounts[like.post_id] = (likeCounts[like.post_id] || 0) + 1;
        });

        // Combine posts with their like counts
        const postsWithLikes: PostWithLikes[] = (postsResult.data || []).map(post => ({
          ...post,
          like_count: likeCounts[post.id] || 0
        }));

        // Sort by like count (descending) and take the top posts
        const sortedPosts = postsWithLikes
          .sort((a, b) => b.like_count - a.like_count)
          .slice(0, limit);

        // Cache the results
        leaderboardCache.set(cacheKey, {
          data: sortedPosts,
          timestamp: Date.now()
        });

        setPosts(sortedPosts);
      } catch (err) {
        console.error('Error fetching most liked posts:', err);
        setError(err instanceof Error ? err.message : 'Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    };

    fetchMostLikedPosts();
  }, [limit]);

  // Clear cache when component unmounts or limit changes
  useEffect(() => {
    return () => {
      // Optional: Clear cache on unmount to free memory
      // leaderboardCache.clear();
    };
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-yellow-500" />;
      case 2:
        return <Medal className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-gray-400" />;
      case 3:
        return <Award className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-amber-600" />;
      default:
        return <span className="text-sm xs:text-base sm:text-lg md:text-xl font-bold text-gray-500">#{rank}</span>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-lg';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white shadow-lg';
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600 text-white shadow-lg';
      default:
        return 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border border-blue-200';
    }
  };

  if (loading) {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${className}`}>
        <div className="flex items-center justify-center min-h-32">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${className}`}>
        <div className="text-center text-red-600">
          <p className="font-medium">Failed to load leaderboard</p>
          <p className="text-sm text-gray-500 mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${className}`}>
        <div className="text-center">
          <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Posts Yet</h3>
          <p className="text-gray-600">Start creating content to see the leaderboard!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-3 xs:px-4 sm:px-6 py-3 xs:py-4 sm:py-6">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 xs:p-2.5 sm:p-3 rounded-full">
            <TrendingUp className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 text-white" />
          </div>
          <div>
            <h2 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-white">Most Loved Posts</h2>
            <p className="text-purple-100 text-xs xs:text-sm">Top {posts.length} posts by community love</p>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="divide-y divide-gray-200">
        {posts.map((post, index) => {
          const rank = index + 1;
          return (
            <div key={post.id} className="p-3 xs:p-4 sm:p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start space-x-2 xs:space-x-3 sm:space-x-4">
                {/* Rank */}
                {showRankings && (
                  <div className={`
                    flex items-center justify-center w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-full flex-shrink-0
                    ${getRankBadgeColor(rank)}
                  `}>
                    {rank <= 3 ? (
                      getRankIcon(rank)
                    ) : (
                      <span className="text-xs xs:text-sm sm:text-base font-bold">#{rank}</span>
                    )}
                  </div>
                )}

                {/* Post Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 xs:gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm xs:text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 xs:mb-2 hover:text-blue-600 transition-colors">
                        <Link to={`/blog/${post.slug}`} className="line-clamp-2">
                          {post.title}
                        </Link>
                      </h3>
                      
                      {post.excerpt && (
                        <p className="text-xs xs:text-sm text-gray-600 mb-2 xs:mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2 xs:gap-3 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3 xs:h-4 xs:w-4" />
                          <span>{formatDate(post.published_at || post.created_at)}</span>
                        </div>
                        
                        {post.topic && (
                          <span className="bg-blue-50 text-blue-700 px-1.5 xs:px-2 py-0.5 xs:py-1 rounded-full text-xs font-medium truncate max-w-20 xs:max-w-none">
                            {post.topic}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Like Count */}
                    <div className="flex flex-col items-center space-y-1 flex-shrink-0">
                      <div className="flex items-center space-x-1 bg-gradient-to-r from-red-50 to-pink-50 px-2 xs:px-3 py-1.5 xs:py-2 rounded-full border border-red-200">
                        <Heart className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-red-500 fill-red-500" />
                        <span className="text-xs xs:text-sm sm:text-base font-bold text-red-600">
                          {post.like_count}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {post.like_count === 1 ? 'love' : 'loves'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Featured Image (for top 3) */}
              {rank <= 3 && post.featured_image && showRankings && (
                <div className="mt-3 xs:mt-4 ml-10 xs:ml-14 sm:ml-16">
                  <div className="aspect-video xs:aspect-[2/1] sm:aspect-[2/1] rounded-lg overflow-hidden">
                    <img 
                      src={post.featured_image} 
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-3 xs:px-4 sm:px-6 py-2 xs:py-3 sm:py-4 text-center">
        <p className="text-xs text-gray-500">
          🏆 Rankings based on total community love received
        </p>
      </div>
    </div>
  );
};