import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';
import { useSinglePost } from '../hooks/useSinglePost';
import { formatDate } from '../utils/slugify';
import { LoadingSpinner } from '../components/UI/LoadingSpinner';
import { MetaTags } from '../components/SEO/MetaTags';
import { LikeButton } from '../components/Blog/LikeButton';
import { AdContainer } from '../components/AdSense/AdContainer';

export const BlogPost: React.FC = () => {
  const { slug } = useParams();
  const { post, loading, error } = useSinglePost(slug || '');
  const [shareSuccess, setShareSuccess] = React.useState(false);

  // Debug logging
  console.log('BlogPost - slug:', slug);
  console.log('BlogPost - post:', post);
  console.log('BlogPost - loading:', loading);
  console.log('BlogPost - error:', error);
  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const handleShare = async () => {
    if (!post) return;
    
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
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 2000);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h2>
          <p className="text-gray-600 mb-6">
            The article you're looking for doesn't exist.
            {slug && <><br />Slug: "{slug}"</>}
            {error && <><br />Error: {error}</>}
          </p>
          <Link 
            to="/blog"
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Meta Tags for Social Sharing */}
      <MetaTags
        title={post.title}
        description={post.excerpt}
        image={post.featured_image || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=630&fit=crop&fm=jpg'}
        url={`${window.location.origin}/blog/${post.slug}`}
        type="article"
        author="BlogForge Team"
        publishedTime={post.published_at || post.created_at}
        modifiedTime={post.updated_at}
        section={post.topic}
        tags={post.topic ? [post.topic] : []}
      />
      
      <article className="max-w-4xl mx-auto py-3 sm:py-4 md:py-6 lg:py-8 xl:py-12 px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header Ad */}
        <AdContainer position="header" className="mb-6" />
        
        <Link
          to="/blog"
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors mb-3 sm:mb-4 md:mb-6 lg:mb-8 text-sm sm:text-base touch-manipulation p-2 -ml-2 rounded-lg hover:bg-blue-50 min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Blog</span>
        </Link>

        <header className="mb-3 sm:mb-4 md:mb-6 lg:mb-8">
          {post.topic && (
            <div className="mb-2 sm:mb-3 md:mb-4">
              <span className="inline-flex items-center px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                {post.topic}
              </span>
            </div>
          )}

          {post.featured_image && (
            <div className="aspect-video sm:aspect-[16/10] lg:aspect-video mb-3 sm:mb-4 md:mb-6 lg:mb-8 rounded-lg sm:rounded-xl overflow-hidden">
              <img 
                src={post.featured_image} 
                alt={post.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 sm:mb-3 md:mb-4 lg:mb-6 gap-2 sm:gap-3 md:gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 md:space-x-4 lg:space-x-6 text-xs sm:text-sm text-gray-500 space-y-1 sm:space-y-0">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(post.published_at || post.created_at)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>5 min read</span>
            </div>
          </div>
            <div className="flex items-center space-x-3">
              <LikeButton 
                postId={post.id} 
                size="md"
                className="shadow-sm"
              />
              <button
              onClick={handleShare}
              className="flex items-center space-x-2 px-2 sm:px-3 md:px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-xs sm:text-sm self-start sm:self-auto touch-manipulation min-h-[40px]"
              title="Share this post"
            >
              <Share2 className="h-4 w-4" />
              <span className="text-sm font-medium">
                {shareSuccess ? 'Copied!' : 'Share'}
              </span>
            </button>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6 lg:mb-8 leading-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </header>

        <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-3 sm:p-4 md:p-6 lg:p-8 xl:p-10 2xl:p-12">
          <div className="max-w-4xl mx-auto">
          {/* Content Ad */}
          <AdContainer position="content" className="my-8" />
          
          <div 
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          {/* Another Content Ad */}
          <AdContainer position="content" className="my-8" />
          
          {/* Like section at the end of the post */}
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200 text-center">
            <div className="flex flex-col items-center space-y-3">
              <p className="text-gray-600 text-sm sm:text-base">Did you enjoy this article?</p>
              <LikeButton 
                postId={post.id} 
                size="lg"
                className="shadow-lg hover:shadow-xl"
              />
              <p className="text-xs text-gray-500">Show your appreciation with a ❤️</p>
            </div>
          </div>
          </div>
        </div>
        
        {/* Footer Ad */}
        <AdContainer position="footer" className="mt-6" />
      </article>
    </div>
  );
};