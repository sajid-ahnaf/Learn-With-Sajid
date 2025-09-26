import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { BlogPost } from '../../types/blog';
import { formatDate } from '../../utils/slugify';
import { LikeButton } from './LikeButton';

interface FeaturedPostProps {
  post: BlogPost;
}

export const FeaturedPost: React.FC<FeaturedPostProps> = ({ post }) => {
  const handleReadMore = () => {
    // Scroll to top when navigating to blog post
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      {post.featured_image && (
        <div className="absolute inset-0">
          <img 
            src={post.featured_image} 
            alt={post.title}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-purple-900/70"></div>
        </div>
      )}
      
      <div className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 2xl:p-16">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 text-blue-100 mb-4 sm:mb-6 lg:mb-8">
            {post.topic && (
              <span className="bg-white/90 text-blue-800 px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-bold shadow-lg backdrop-blur-sm border border-white/30">
                {post.topic}
              </span>
            )}
            <span className="bg-yellow-400/90 text-yellow-900 px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-bold shadow-lg backdrop-blur-sm">
              Featured
            </span>
            <div className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm md:text-base opacity-90">
              <Calendar className="h-5 w-5" />
              <span>{formatDate(post.published_at || post.created_at)}</span>
            </div>
            <LikeButton 
              postId={post.id} 
              size="md"
              className="bg-white/90 text-red-600 hover:bg-white shadow-lg backdrop-blur-sm border border-white/30"
            />
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-3 sm:mb-4 md:mb-6 lg:mb-8 leading-tight">
            <Link to={`/blog/${post.slug}`} className="hover:text-blue-200 transition-colors" onClick={handleReadMore}>
              {post.title}
            </Link>
          </h2>

          <p className="text-blue-100 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-4 sm:mb-6 md:mb-8 lg:mb-10 line-clamp-3 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          <Link 
            to={`/blog/${post.slug}`}
            onClick={handleReadMore}
            className="inline-flex items-center space-x-2 sm:space-x-3 bg-white text-blue-600 px-4 sm:px-6 md:px-8 lg:px-10 py-3 sm:py-4 md:py-5 rounded-lg sm:rounded-xl font-bold hover:bg-blue-50 transition-all transform hover:scale-105 text-sm sm:text-base md:text-lg lg:text-xl touch-manipulation shadow-lg hover:shadow-xl min-h-[48px]"
          >
            <span>Read Full Article</span>
            <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </Link>
        </div>
      </div>
    </div>
  );
};