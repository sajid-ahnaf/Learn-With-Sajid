import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { useBlogPosts } from '../hooks/useBlogPosts';
import { FeaturedPost } from '../components/Blog/FeaturedPost';
import { PostCard } from '../components/Blog/PostCard';
import { LoadingSpinner } from '../components/UI/LoadingSpinner';
import { MostLikedLeaderboard } from '../components/Blog/MostLikedLeaderboard';
import { MetaTags } from '../components/SEO/MetaTags';
import { AdContainer } from '../components/AdSense/AdContainer';

export const Home: React.FC = () => {
  const { posts, loading } = useBlogPosts(false); // Only published posts
  const [featuredPost, setFeaturedPost] = useState(posts[0]);
  const [recentPosts, setRecentPosts] = useState(posts.slice(1, 4)); // Limit to 3 recent posts

  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    setFeaturedPost(posts[0]);
    setRecentPosts(posts.slice(1, 4));
  }, [posts]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Meta Tags for Home Page */}
      <MetaTags
        title="BlogForge - Modern Blogging Platform"
        description="Discover amazing stories, insights, and ideas from passionate writers around the world. Join our community of content creators."
        image="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=630&fit=crop"
        url={window.location.origin}
        type="website"
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 2xl:py-28 safe-area-inset">
        {/* Header Ad */}
        <AdContainer position="header" className="mb-6" />
        
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold mb-4 sm:mb-6 md:mb-8 lg:mb-10 xl:mb-12 leading-tight px-2">
              Welcome to <span className="text-yellow-300">BlogForge</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-blue-100 mb-6 sm:mb-8 md:mb-10 lg:mb-12 xl:mb-16 px-3 sm:px-4 leading-relaxed max-w-5xl mx-auto">
              Discover amazing stories, insights, and ideas from passionate writers around the world.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center space-x-2 sm:space-x-3 bg-white text-blue-600 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-3 sm:py-4 md:py-5 lg:py-6 rounded-lg sm:rounded-xl font-bold hover:bg-blue-50 transition-all transform hover:scale-105 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl touch-manipulation shadow-lg hover:shadow-xl min-h-[48px]"
            >
              <span>Explore All Posts</span>
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 2xl:py-24">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
            <div className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6 md:mb-8 lg:mb-10 xl:mb-12">
              <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 text-blue-600" />
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900">Featured Article</h2>
            </div>
            <FeaturedPost post={featuredPost} />
          </div>
        </section>
      )}

      {/* Most Liked Posts Leaderboard */}
      <section className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 2xl:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Content Ad */}
          <AdContainer position="content" className="mb-8" />
          
          <MostLikedLeaderboard limit={5} className="max-w-4xl mx-auto" />
        </div>
      </section>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 2xl:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6 sm:mb-8 md:mb-10 lg:mb-12 xl:mb-16">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900">Latest Articles</h2>
              <Link
                to="/blog"
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center space-x-1.5 sm:space-x-2 text-sm sm:text-base md:text-lg lg:text-xl touch-manipulation p-2 sm:p-3 -m-2 sm:-m-3 rounded-lg hover:bg-blue-50 transition-colors min-h-[44px]"
              >
                <span>View All</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {posts.length === 0 && (
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 2xl:py-28">
          <div className="max-w-2xl mx-auto text-center px-3 sm:px-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6 lg:mb-8">No Posts Yet</h2>
            <p className="text-gray-600 mb-4 sm:mb-6 md:mb-8 lg:mb-10 xl:mb-12 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
              Get started by creating your first blog post in the admin dashboard.
            </p>
            <Link
              to="/admin"
              className="inline-flex items-center space-x-2 sm:space-x-3 bg-blue-600 text-white px-4 sm:px-6 md:px-8 lg:px-10 py-3 sm:py-4 md:py-5 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base md:text-lg lg:text-xl font-semibold touch-manipulation shadow-lg hover:shadow-xl min-h-[48px]"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </Link>
          </div>
        </section>
      )}
      
      {/* Footer Ad */}
      <AdContainer position="footer" className="py-8" />
    </div>
  );
};