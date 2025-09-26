import React from 'react';
import { Heart } from 'lucide-react';
import { useBlogLikes } from '../../hooks/useBlogLikes';

interface LikeButtonProps {
  postId: string;
  className?: string;
  showCount?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const LikeButton: React.FC<LikeButtonProps> = ({ 
  postId, 
  className = '', 
  showCount = true,
  size = 'md'
}) => {
  const { likeCount, loading, addLike } = useBlogLikes(postId);
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [showFloatingHeart, setShowFloatingHeart] = React.useState(false);

  const sizeClasses = {
    sm: 'h-4 w-4 xs:h-5 xs:w-5 sm:h-5 sm:w-5',
    md: 'h-5 w-5 xs:h-6 xs:w-6 sm:h-6 sm:w-6 md:h-7 md:w-7',
    lg: 'h-6 w-6 xs:h-7 xs:w-7 sm:h-8 sm:w-8 md:h-9 md:w-9'
  };

  const buttonSizeClasses = {
    sm: 'px-2 xs:px-3 sm:px-3 md:px-4 py-1.5 xs:py-2 sm:py-2 text-xs xs:text-sm sm:text-sm',
    md: 'px-3 xs:px-4 sm:px-4 md:px-5 lg:px-6 py-2 xs:py-2.5 sm:py-2.5 md:py-3 text-sm xs:text-base sm:text-base md:text-lg',
    lg: 'px-4 xs:px-5 sm:px-6 md:px-7 lg:px-8 py-2.5 xs:py-3 sm:py-3 md:py-3.5 lg:py-4 text-base xs:text-lg sm:text-lg md:text-xl lg:text-2xl'
  };

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!loading) {
      // Trigger animations
      setIsAnimating(true);
      setShowFloatingHeart(true);
      
      // Reset animations after delay
      setTimeout(() => setIsAnimating(false), 600);
      setTimeout(() => setShowFloatingHeart(false), 1000);
      
      await addLike();
    }
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={handleClick}
        disabled={loading}
        className={`
          group relative inline-flex items-center space-x-2 rounded-full font-bold transition-all duration-300 
          transform hover:scale-105 xs:hover:scale-110 active:scale-95 touch-manipulation overflow-hidden
          bg-gradient-to-r from-pink-50 to-red-50 text-gray-700 border-2 border-pink-200 
          hover:from-red-100 hover:to-pink-100 hover:text-red-600 hover:border-red-300
          focus:outline-none focus:ring-4 focus:ring-red-200 focus:border-red-400
          ${buttonSizeClasses[size]}
          ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg xs:hover:shadow-xl hover:shadow-red-200/30 xs:hover:shadow-red-200/50'}
          ${isAnimating ? 'animate-bounce' : ''}
          min-h-[40px] xs:min-h-[44px] sm:min-h-[48px] min-w-[40px] xs:min-w-[44px] sm:min-w-[48px]
          ${className}
        `}
        title="Show some love! ❤️ Tap to add more hearts"
      >
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-400/15 xs:from-red-400/20 to-pink-400/15 xs:to-pink-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
        
        {/* Animated background pulse */}
        <div className={`absolute inset-0 bg-red-400/30 rounded-full transition-all duration-300 ${isAnimating ? 'animate-ping' : 'scale-0'}`}></div>
        
        <Heart 
          className={`
            ${sizeClasses[size]} relative z-10 transition-all duration-300 
            group-hover:text-red-500 group-hover:fill-red-500 group-hover:drop-shadow-sm
            ${isAnimating ? 'animate-pulse text-red-500 fill-red-500' : ''}
          `}
        />
        {showCount && (
          <span className={`
            relative z-10 font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent
            group-hover:from-red-700 group-hover:to-pink-700 transition-all duration-300 whitespace-nowrap
            ${loading ? 'animate-pulse' : ''}
            ${isAnimating ? 'animate-bounce' : ''}
          `}>
            {loading ? '...' : likeCount}
          </span>
        )}
        
        {/* Sparkle effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className={`absolute top-1 xs:top-1.5 right-1 xs:right-1.5 w-1 xs:w-1.5 h-1 xs:h-1.5 bg-yellow-400 rounded-full transition-all duration-300 ${isAnimating ? 'animate-ping' : 'opacity-0'}`}></div>
          <div className={`absolute bottom-1 xs:bottom-1.5 left-1 xs:left-1.5 w-1 xs:w-1.5 h-1 xs:h-1.5 bg-pink-400 rounded-full transition-all duration-500 ${isAnimating ? 'animate-ping' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}></div>
          <div className={`absolute top-1/2 left-0 xs:left-0.5 w-0.5 xs:w-1 h-0.5 xs:h-1 bg-red-400 rounded-full transition-all duration-700 ${isAnimating ? 'animate-ping' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}></div>
        </div>
      </button>
      
      {/* Floating heart animation */}
      {showFloatingHeart && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 pointer-events-none">
          <Heart 
            className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 text-red-500 fill-red-500 animate-bounce opacity-80"
            style={{
              animation: 'float-up 1s ease-out forwards',
            }}
          />
        </div>
      )}
      
      {/* Custom CSS for floating animation */}
      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateX(-50%) translateY(0) scale(1);
            opacity: 0.8;
          }
          50% {
            transform: translateX(-50%) translateY(-20px) scale(1.2);
            opacity: 1;
          }
          100% {
            transform: translateX(-50%) translateY(-40px) scale(0.8);
            opacity: 0;
          }
        }
        
        /* Enhanced mobile touch feedback */
        @media (max-width: 640px) {
          .group:active {
            transform: scale(0.95);
          }
        }
        
        /* Tablet optimizations */
        @media (min-width: 641px) and (max-width: 1024px) {
          .group:hover {
            transform: scale(1.08);
          }
        }
        
        /* Large screen enhancements */
        @media (min-width: 1025px) {
          .group:hover {
            transform: scale(1.12);
          }
        }
        
        /* Ultra-wide screen support */
        @media (min-width: 1920px) {
          .group {
            font-size: 1.1em;
          }
        }
      `}</style>
    </div>
  );
};