import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { usePaginatedPosts } from '../hooks/usePaginatedPosts';
import { PostCard } from '../components/Blog/PostCard';
import { LoadingSpinner } from '../components/UI/LoadingSpinner';
import { supabase } from '../lib/supabase';
import { MostLikedLeaderboard } from '../components/Blog/MostLikedLeaderboard';
import { MetaTags } from '../components/SEO/MetaTags';
import { AdContainer } from '../components/AdSense/AdContainer';

export const BlogList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  const { posts, loading, hasMore, loadMore, totalCount } = usePaginatedPosts({
    pageSize: 9,
    searchTerm,
    topic: selectedTopic
  });

  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Get unique topics from all posts (not just current page)
  const [allTopics, setAllTopics] = React.useState<string[]>([]);
  
  React.useEffect(() => {
    const fetchAllTopics = async () => {
      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('topic')
          .eq('status', 'published')
          .not('topic', 'is', null);
        
        if (error) throw error;
        
        const uniqueTopics = Array.from(new Set(data?.map(post => post.topic).filter(Boolean) || []));
        setAllTopics(uniqueTopics);
      } catch (err) {
        console.error('Error fetching topics:', err);
      }
    };
    
    fetchAllTopics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-3 sm:py-4 md:py-6 lg:py-8 xl:py-12">
      {/* SEO Meta Tags for Blog List */}
      <MetaTags
        title="All Articles - BlogForge"
        description="Explore our collection of articles covering technology, design, and innovation. Find insights and stories from passionate writers."
        image="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=630&fit=crop"
        url={`${window.location.origin}/blog`}
        type="website"
      />
      
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header Ad */}
        <AdContainer position="header" className="mb-6" />
        
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6 px-2">
            All Articles
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto px-3 sm:px-4 mb-3 leading-relaxed">
            Explore our collection of articles covering technology, design, and innovation.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-4 sm:mb-6 md:mb-8 lg:mb-12 space-y-3 sm:space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base min-h-[44px]"
            />
          </div>
          
          {allTopics.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 md:gap-3 px-2 sm:px-3">
              <button
                onClick={() => setSelectedTopic('')}
                className={`px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 transform hover:scale-105 touch-manipulation min-h-[36px] flex items-center ${
                  selectedTopic === '' 
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-700 border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                All Topics
              </button>
              {allTopics.map(topic => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 transform hover:scale-105 touch-manipulation min-h-[36px] flex items-center ${
                    selectedTopic === topic 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                      : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-700 border border-gray-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Most Liked Posts Leaderboard */}
        <div className="mb-4 sm:mb-6 md:mb-8 lg:mb-12">
          {/* Content Ad */}
          <AdContainer position="content" className="mb-8" />
          
          <MostLikedLeaderboard limit={3} className="max-w-2xl mx-auto" />
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8 mb-4 sm:mb-6 md:mb-8 lg:mb-12">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-6 sm:py-8 md:py-12 lg:py-20 px-3 sm:px-4">
            <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3 md:mb-4">
              {searchTerm ? 'No posts found' : 'No posts available'}
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              {searchTerm 
                ? 'Try adjusting your search terms or browse all posts.'
                : 'Check back soon for new content!'
              }
            </p>
          </div>
        )}
      </div>

      {/* Load More Button */}
      {posts.length > 0 && hasMore && (
        <div className="text-center pb-4 sm:pb-6 md:pb-8 lg:pb-12">
          <button
            onClick={loadMore}
            disabled={loading}
            className="bg-blue-600 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 font-medium text-sm sm:text-base touch-manipulation min-h-[44px] flex items-center justify-center mx-auto"
          >
            {loading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <>
                <span className="hidden sm:inline">Load More Articles</span>
                <span className="sm:hidden">Load More</span>
              </>
            )}
          </button>
        </div>
      )}
      
      {/* Footer Ad */}
      <AdContainer position="footer" className="mt-8" />
    </div>
  );
};