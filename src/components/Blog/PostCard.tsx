import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Share2 } from 'lucide-react';
import { BlogPost } from '../../types/blog';
import { formatDate } from '../../utils/slugify';
import { LikeButton } from './LikeButton';

interface PostCardProps {
  post: BlogPost;
  priority?: boolean; // For image loading priority
}

export const PostCard: React.FC<PostCardProps> = ({ post, priority = false }) => {
  // Debug logging to check post data
  console.log('PostCard post data:', { id: post.id, slug: post.slug, title: post.title });

  const handleReadMore = () => {
    // Scroll to top when navigating to blog post
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const currentDomain = window.location.origin;
    const url = `${currentDomain}/blog/${post.slug}`;
    const shareText = `Check out this amazing article: "${post.title}"\n\n${post.excerpt}\n\nRead more: ${url}`;
    
    // Try Web Share API first (better for mobile)
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: `${post.excerpt}\n\nRead more:`,
          url: url,
        });
        return;
      } catch (err) {
        console.log('Web Share API failed or cancelled:', err);
      }
    }

    // Try clipboard with prefilled message
    try {
      await navigator.clipboard.writeText(shareText);
      // Show success message
      const button = e.currentTarget as HTMLButtonElement;
      const originalText = button.innerHTML;
      button.innerHTML = '<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>';
      setTimeout(() => {
        button.innerHTML = originalText;
      }, 2000);
      return;
    } catch (err) {
      console.log('Clipboard API failed:', err);
    }

    // Show share options modal
    showShareOptions(post.title, shareText, url);
  };

  const showShareOptions = (title: string, text: string, url: string) => {
    const encodedText = encodeURIComponent(text);
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    const shareOptions = [
      {
        name: 'WhatsApp',
        url: `https://wa.me/?text=${encodedText}`,
        color: 'bg-green-500 hover:bg-green-600'
      },
      {
        name: 'Twitter',
        url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title + ' - ' + post.excerpt.substring(0, 100) + '...')}&url=${encodedUrl}`,
        color: 'bg-blue-400 hover:bg-blue-500'
      },
      {
        name: 'Facebook',
        url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodeURIComponent(title + ' - ' + post.excerpt)}`,
        color: 'bg-blue-600 hover:bg-blue-700'
      },
      {
        name: 'LinkedIn',
        url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&title=${encodedTitle}&summary=${encodeURIComponent(post.excerpt.substring(0, 200))}`,
        color: 'bg-blue-700 hover:bg-blue-800'
      },
      {
        name: 'Telegram',
        url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
        color: 'bg-blue-500 hover:bg-blue-600'
      },
      {
        name: 'Email',
        url: `mailto:?subject=${encodedTitle}&body=${encodeURIComponent('Check out this article: ' + title + '\n\n' + post.excerpt + '\n\nRead more: ' + url)}`,
        color: 'bg-gray-600 hover:bg-gray-700'
      }
    ];

    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'bg-white rounded-xl p-6 max-w-sm w-full';
    
    // Title
    const title_elem = document.createElement('h3');
    title_elem.className = 'text-lg font-semibold text-gray-900 mb-4';
    title_elem.textContent = 'Share this article';
    modalContent.appendChild(title_elem);
    
    // Share options container
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'space-y-3';
    
    // Add share option buttons
    shareOptions.forEach(option => {
      const link = document.createElement('a');
      link.href = option.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = `flex items-center justify-center space-x-2 ${option.color} text-white px-4 py-3 rounded-lg font-medium transition-colors w-full`;
      link.innerHTML = `<span>Share on ${option.name}</span>`;
      optionsContainer.appendChild(link);
    });
    
    // Copy to clipboard button
    const copyButton = document.createElement('button');
    copyButton.className = 'flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-lg font-medium transition-colors w-full';
    copyButton.innerHTML = '<span>Copy to Clipboard</span>';
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text);
        copyButton.innerHTML = '<span>Copied!</span>';
        setTimeout(() => {
          modal.remove();
        }, 1000);
      } catch (err) {
        alert('Failed to copy to clipboard');
      }
    });
    optionsContainer.appendChild(copyButton);
    
    modalContent.appendChild(optionsContainer);
    
    // Cancel button
    const cancelButton = document.createElement('button');
    cancelButton.className = 'mt-4 w-full text-gray-500 hover:text-gray-700 py-2';
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', () => modal.remove());
    modalContent.appendChild(cancelButton);
    
    modal.appendChild(modalContent);
    
    document.body.appendChild(modal);
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  };

  // Check if post has valid slug
  if (!post.slug) {
    console.error('Post missing slug:', post);
    return null;
  }
  return (
    <article className="bg-white rounded-lg sm:rounded-xl lg:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200 transform hover:scale-105 w-full">
      {post.featured_image && (
        <div className="aspect-[4/3] sm:aspect-[16/10] md:aspect-video lg:aspect-[4/3] xl:aspect-video overflow-hidden">
          <img 
            src={post.featured_image} 
            alt={post.title}
            className="w-full h-full object-cover hover:scale-105 sm:hover:scale-110 transition-transform duration-500"
            loading={priority ? "eager" : "lazy"}
            decoding="async"
          />
        </div>
      )}
      
      <div className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-7">
        {post.topic && (
          <div className="mb-2 sm:mb-3 md:mb-4">
            <span className="inline-flex items-center px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200 shadow-sm max-w-full truncate">
              {post.topic}
            </span>
          </div>
        )}

        <div className="flex items-start justify-between mb-2 sm:mb-3 md:mb-4 gap-2 sm:gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 md:space-x-4 text-xs sm:text-sm text-gray-500 space-y-1 sm:space-y-0 min-w-0 flex-1">
          <div className="flex items-center space-x-1.5">
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span>{formatDate(post.published_at || post.created_at)}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Clock className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span>5 min read</span>
          </div>
        </div>
          <div className="flex items-center space-x-2">
            <LikeButton 
              postId={post.id} 
              size="sm"
              className="shadow-sm"
            />
            <button
            onClick={handleShare}
            className="p-1.5 sm:p-2 md:p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors z-10 relative flex-shrink-0 touch-manipulation min-h-[40px] min-w-[40px] flex items-center justify-center"
            title="Share this post"
          >
            <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl font-semibold text-gray-800 mb-2 sm:mb-3 md:mb-4 hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
          <Link to={`/blog/${post.slug}`} className="block" onClick={handleReadMore}>
            {post.title}
          </Link>
        </h3>

        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-3 sm:mb-4 md:mb-5 lg:mb-6 line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>

        <Link 
          to={`/blog/${post.slug}`}
          onClick={handleReadMore}
          className="inline-flex items-center text-sm sm:text-base md:text-lg text-blue-600 hover:text-blue-700 font-semibold transition-colors touch-manipulation p-2 -ml-2 rounded-lg hover:bg-blue-50 min-h-[44px]"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
};