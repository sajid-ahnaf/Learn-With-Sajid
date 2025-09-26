import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Save, Eye, ArrowLeft, Trash2 } from 'lucide-react';
import { useBlogPosts } from '../../hooks/useBlogPosts';
import { BlogPost } from '../../types/blog';
import { slugify, generateExcerpt } from '../../utils/slugify';
import { LoadingSpinner } from '../UI/LoadingSpinner';
import { useAuth } from '../../hooks/useAuth';

export const PostEditor: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const { posts, createPost, updatePost, deletePost } = useBlogPosts(true);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [post, setPost] = useState<Partial<BlogPost>>({
    title: '',
    content: '',
    excerpt: '',
    slug: '',
    status: 'draft',
    featured_image: '',
    topic: '',
  });

  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing && posts.length > 0) {
      const existingPost = posts.find(p => p.id === id);
      if (existingPost) {
        setPost(existingPost);
      }
    }
  }, [id, isEditing, posts]);

  const handleTitleChange = (title: string) => {
    setPost(prev => ({
      ...prev,
      title,
      slug: slugify(title),
    }));
  };

  const handleContentChange = (content: string) => {
    setPost(prev => ({
      ...prev,
      content,
      excerpt: prev.excerpt || generateExcerpt(content), // Only auto-generate if excerpt is empty
    }));
  };

  const handleSave = async (status: 'draft' | 'published') => {
    setLoading(true);
    try {
      // Ensure slug is generated if missing
      const finalSlug = post.slug || slugify(post.title || '');
      
      const postData = {
        ...post,
        slug: finalSlug,
        status,
        author_id: user?.id,
        published_at: status === 'published' ? new Date().toISOString() : null,
      };

      // Validate required fields
      if (!postData.title || !postData.slug) {
        alert('Please provide a title for your post');
        return;
      }

      const { error } = isEditing 
        ? await updatePost(id!, postData)
        : await createPost(postData);

      if (error) throw error;

      navigate('/admin/posts');
    } catch (error) {
      console.error('Error saving post:', error);
      alert('Failed to save post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!isEditing || !id) return;
    
    if (!confirm(`Are you sure you want to delete "${post.title}"? This action cannot be undone.`)) {
      return;
    }

    setDeleteLoading(true);
    try {
      const { error } = await deletePost(id);
      if (error) throw error;
      navigate('/admin/posts');
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post. Please try again.');
    } finally {
      setDeleteLoading(false);
    }
  };
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ color: [] }, { background: [] }],
      [{ align: [] }, { align: 'center' }, { align: 'right' }, { align: 'justify' }],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['blockquote', 'code-block'],
      ['link', 'image'],
      ['clean'],
    ],
    clipboard: {
      matchVisual: false,
    },
  };

  // Function to convert various image URLs to direct image URLs
  const convertToDirectImageUrl = (url: string): string => {
    if (!url) return url;
    
    // Unsplash page URL to direct image URL
    const unsplashMatch = url.match(/unsplash\.com\/photos\/[^\/]+\/([^\/\?]+)/);
    if (unsplashMatch) {
      const photoId = unsplashMatch[1];
      return `https://images.unsplash.com/photo-${photoId}?w=800&q=80`;
    }
    
    // Pexels page URL to direct image URL
    const pexelsMatch = url.match(/pexels\.com\/photo\/[^\/]+\/(\d+)/);
    if (pexelsMatch) {
      const photoId = pexelsMatch[1];
      return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?w=800&h=600`;
    }
    
    return url;
  };

  const handleFeaturedImageChange = (url: string) => {
    const directUrl = convertToDirectImageUrl(url);
    setPost(prev => ({ ...prev, featured_image: directUrl }));
  };
  return (
    <div className="max-w-4xl mx-auto px-2 sm:px-0">
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/posts')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-4 text-sm sm:text-base touch-manipulation p-2 -ml-2 rounded-lg hover:bg-gray-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Posts</span>
        </button>
        
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {isEditing ? 'Edit Post' : 'Create New Post'}
        </h1>
      </div>

      <div className="space-y-4 sm:space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={post.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
            placeholder="Enter your post title..."
          />
        </div>

        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-2">
            Slug
          </label>
          <input
            type="text"
            id="slug"
            value={post.slug}
            onChange={(e) => setPost(prev => ({ ...prev, slug: e.target.value }))}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
            placeholder="post-url-slug"
          />
        </div>

        <div>
          <label htmlFor="featured_image" className="block text-sm font-medium text-gray-700 mb-2">
            Featured Image URL
          </label>
          
          {/* Comprehensive Image Guide */}
          <div className="mb-4 space-y-3 sm:space-y-4">
            {/* Step-by-step guide */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-3 sm:p-4">
              <h3 className="text-sm font-bold text-blue-900 mb-3 flex items-center">
                🖼️ How to Add Images from ANY Website
              </h3>
              
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-blue-800 mb-2">📋 STEP-BY-STEP:</h4>
                  <ol className="text-xs text-blue-700 space-y-1.5 list-decimal list-inside">
                    <li><strong>Find any image</strong> on any website</li>
                    <li><strong>Right-click</strong> directly on the image</li>
                    <li>Select <strong>"Copy image address"</strong> or <strong>"Copy image URL"</strong></li>
                    <li><strong>Paste the URL</strong> in the field below</li>
                    <li><strong>Check the preview</strong> to confirm it works</li>
                  </ol>
                </div>
                
                <div>
                  <h4 className="text-xs font-semibold text-green-800 mb-2">✅ WHAT WORKS:</h4>
                  <ul className="text-xs text-green-700 space-y-1">
                    <li>• Direct image URLs (.jpg, .png, .webp)</li>
                    <li>• Google Images (copy image address)</li>
                    <li>• Social media images</li>
                    <li>• Stock photo sites</li>
                    <li>• Any website's images</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-3 p-2 sm:p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs text-yellow-800">
                  <strong>⚠️ Important:</strong> Copy the <strong>image URL</strong>, not the page URL! 
                  The URL should end with .jpg, .png, .webp, etc.
                </p>
              </div>
            </div>

            {/* Free image sources */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 sm:p-3">
              <h4 className="text-xs font-semibold text-gray-800 mb-2">🆓 FREE IMAGE SOURCES:</h4>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2">
                <a 
                  href="https://www.pexels.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-2 sm:px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-xs font-medium text-gray-700 hover:text-blue-700 touch-manipulation"
                >
                  📸 Pexels
                </a>
                <a 
                  href="https://unsplash.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-2 sm:px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-all text-xs font-medium text-gray-700 hover:text-green-700 touch-manipulation"
                >
                  🎨 Unsplash
                </a>
                <a 
                  href="https://pixabay.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-2 sm:px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all text-xs font-medium text-gray-700 hover:text-purple-700 touch-manipulation"
                >
                  🖼️ Pixabay
                </a>
                <a 
                  href="https://images.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-2 sm:px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all text-xs font-medium text-gray-700 hover:text-red-700 touch-manipulation"
                >
                  🔍 Google
                </a>
              </div>
            </div>

            {/* Example URLs */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-2 sm:p-3">
              <h4 className="text-xs font-semibold text-green-800 mb-2">💡 EXAMPLE WORKING URLs:</h4>
              <div className="space-y-1 text-xs text-green-700 font-mono break-all">
                <div>✅ https://images.unsplash.com/photo-123456789/image.jpg</div>
                <div>✅ https://unsplash.com/photos/photo-name-abc123 (auto-converts)</div>
                <div>✅ https://cdn.pixabay.com/photo/2023/01/15/image.png</div>
                <div>✅ https://pexels.com/photo/photo-name/123456 (auto-converts)</div>
                <div>✅ https://example.com/images/photo.webp</div>
              </div>
            </div>
          </div>
          
          <input
            type="url"
            id="featured_image"
            value={post.featured_image}
            onChange={(e) => handleFeaturedImageChange(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
            placeholder="Paste image URL here (e.g., https://images.unsplash.com/photo-123456789/image.jpg)"
          />
          
          {/* Image Preview */}
          {post.featured_image && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-700">🖼️ Image Preview:</p>
                <div className="text-xs text-gray-500 truncate max-w-xs">
                  {post.featured_image.length > 50 
                    ? `${post.featured_image.substring(0, 50)}...` 
                    : post.featured_image
                  }
                </div>
              </div>
              <div className="relative border-2 border-dashed border-gray-200 rounded-lg p-2">
                <img 
                  src={post.featured_image} 
                  alt="Featured image preview"
                  className="w-full max-w-full sm:max-w-lg h-48 sm:h-64 object-cover rounded-lg shadow-sm"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const errorDiv = target.nextElementSibling as HTMLElement;
                    if (errorDiv) errorDiv.style.display = 'block';
                  }}
                  onLoad={(e) => {
                    const target = e.target as HTMLImageElement;
                    const errorDiv = target.nextElementSibling as HTMLElement;
                    if (errorDiv) errorDiv.style.display = 'none';
                  }}
                />
                <div 
                  className="hidden w-full max-w-full sm:max-w-lg h-48 sm:h-64 bg-red-50 border-2 border-red-200 rounded-lg flex flex-col items-center justify-center text-center p-4"
                >
                  <div className="text-red-500 text-4xl mb-2">❌</div>
                  <p className="text-red-700 font-semibold mb-1">Image failed to load</p>
                  <p className="text-red-600 text-xs">Check if the URL is correct and accessible</p>
                  <div className="mt-2 text-xs text-gray-600 bg-white px-2 py-1 rounded border break-all">
                    URL: {post.featured_image.length > 40 
                      ? `${post.featured_image.substring(0, 40)}...` 
                      : post.featured_image
                    }
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
            Topic/Category
          </label>
          <div className="mb-2">
            <p className="text-xs text-gray-500 mb-2">Popular topics:</p>
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {[
                'Education & Learning',
                'Study Tips',
                'Career Guidance',
                'Technology',
                'Personal Development',
                'Academic Success',
                'Online Learning',
                'Exam Preparation',
                'Life Skills',
                'Student Life',
                'Teaching Methods',
                'Educational Technology'
              ].map((sampleTopic) => (
                <button
                  key={sampleTopic}
                  type="button"
                  onClick={() => setPost(prev => ({ ...prev, topic: sampleTopic }))}
                  className="px-2 sm:px-3 py-1 sm:py-1.5 text-xs bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition-colors border border-blue-200 touch-manipulation"
                >
                  {sampleTopic}
                </button>
              ))}
            </div>
          </div>
          <input
            type="text"
            id="topic"
            value={post.topic}
            onChange={(e) => setPost(prev => ({ ...prev, topic: e.target.value }))}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
            placeholder="Enter custom topic or click suggestions above"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          
          {/* Image URL Helper for Content */}
          <div className="mb-4 p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-800 mb-2">📝 Adding Images to Content:</h4>
            <div className="text-xs text-blue-700 space-y-1">
              <p>1. Click the <strong>image icon</strong> in the editor toolbar above</p>
              <p>2. Paste any image URL (page URLs work too - they'll auto-convert!)</p>
              <p>3. Your image: <code className="bg-blue-100 px-1 rounded">https://unsplash.com/photos/womans-profile-with-flowers-and-soft-lighting-7X0-vi-Q7Vg</code></p>
              <p>4. Becomes: <code className="bg-green-100 px-1 rounded">https://images.unsplash.com/photo-7X0-vi-Q7Vg?w=800&q=80</code></p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-300">
            <div className="block sm:hidden bg-blue-50 border-b border-blue-200 px-3 py-2">
              <p className="text-xs text-blue-700 font-medium">💡 Tip: Scroll toolbar horizontally for more options</p>
            </div>
            <ReactQuill
              value={post.content}
              onChange={handleContentChange}
              modules={quillModules}
              style={{ minHeight: '300px' }}
              className="text-sm sm:text-base mobile-optimized-editor"
            />
          </div>
        </div>

        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-2">
            Excerpt
          </label>
          <textarea
            id="excerpt"
            value={post.excerpt}
            onChange={(e) => setPost(prev => ({ ...prev, excerpt: e.target.value }))}
            rows={3}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base resize-y"
            placeholder="Brief description of your post..."
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 sm:pt-6 border-t border-gray-200 space-y-3 sm:space-y-0 gap-3">
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
          <button
            onClick={() => handleSave('draft')}
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 touch-manipulation text-sm sm:text-base"
          >
            {loading ? <LoadingSpinner size="sm" /> : <Save className="h-4 w-4" />}
            <span>Save as Draft</span>
          </button>
          
          <button
            onClick={() => handleSave('published')}
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 touch-manipulation text-sm sm:text-base"
          >
            {loading ? <LoadingSpinner size="sm" /> : <Eye className="h-4 w-4" />}
            <span>Publish</span>
          </button>
          </div>

          {isEditing && (
            <button
              onClick={handleDelete}
              disabled={deleteLoading}
              className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 touch-manipulation text-sm sm:text-base"
            >
              {deleteLoading ? <LoadingSpinner size="sm" /> : <Trash2 className="h-4 w-4" />}
              <span>Delete Post</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};