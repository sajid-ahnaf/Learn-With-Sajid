import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, Search, Filter, FileText, Heart } from 'lucide-react';
import { useBlogPosts } from '../../hooks/useBlogPosts';
import { useBlogLikes } from '../../hooks/useBlogLikes';
import { formatDate } from '../../utils/slugify';
import { LoadingSpinner } from '../../components/UI/LoadingSpinner';
import { supabase } from '../../lib/supabase';

export const PostsList: React.FC = () => {
  const { posts, loading, deletePost } = useBlogPosts(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [editingLikes, setEditingLikes] = useState<string | null>(null);
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Fetch like counts for all posts
  React.useEffect(() => {
    const fetchLikeCounts = async () => {
      if (posts.length === 0) return;
      
      try {
        const { data, error } = await supabase
          .from('blog_likes')
          .select('post_id')
          .in('post_id', posts.map(p => p.id));

        if (error) throw error;

        const counts: Record<string, number> = {};
        posts.forEach(post => {
          counts[post.id] = data?.filter(like => like.post_id === post.id).length || 0;
        });
        
        setLikeCounts(counts);
      } catch (error) {
        console.error('Error fetching like counts:', error);
      }
    };

    fetchLikeCounts();
  }, [posts]);

  const handleUpdateLikes = async (postId: string, newCount: number) => {
    try {
      // First, delete all existing likes for this post
      await supabase
        .from('blog_likes')
        .delete()
        .eq('post_id', postId);

      // Then insert the new number of likes with dummy data
      if (newCount > 0) {
        const likesToInsert = Array.from({ length: newCount }, (_, i) => ({
          post_id: postId,
          user_ip: `admin_${i}_${Date.now()}`,
          user_agent: 'Admin Dashboard'
        }));

        await supabase
          .from('blog_likes')
          .insert(likesToInsert);
      }

      // Update local state
      setLikeCounts(prev => ({ ...prev, [postId]: newCount }));
      setEditingLikes(null);
    } catch (error) {
      console.error('Error updating likes:', error);
      alert('Failed to update likes. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    setDeleteLoading(id);
    try {
      await deletePost(id);
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">All Posts</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your blog content</p>
        </div>
        <Link
          to="/admin/posts/new"
          className="flex items-center space-x-1 sm:space-x-2 bg-blue-600 text-white px-3 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Post</span>
          <span className="sm:hidden">New</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search posts..."
              className="w-full pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
              className="pl-10 pr-8 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden min-w-0">
        {filteredPosts.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                    <th className="text-left py-4 px-6 font-medium text-gray-900">Title</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Topic</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Likes</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Status</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Created</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-900">Actions</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div>
                        <h3 className="font-medium text-gray-900">{post.title}</h3>
                          <p className="text-sm text-gray-500 mt-1 truncate max-w-xs">{post.excerpt}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {post.topic ? (
                        <span className="inline-flex px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200">
                          {post.topic}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">No topic</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      {editingLikes === post.id ? (
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            min="0"
                            defaultValue={likeCounts[post.id] || 0}
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                const newCount = parseInt((e.target as HTMLInputElement).value) || 0;
                                handleUpdateLikes(post.id, newCount);
                              } else if (e.key === 'Escape') {
                                setEditingLikes(null);
                              }
                            }}
                            autoFocus
                          />
                        </div>
                      ) : (
                        <button
                          onClick={() => setEditingLikes(post.id)}
                          className="flex items-center space-x-1 text-red-600 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                        >
                          <Heart className="h-4 w-4" />
                          <span>{likeCounts[post.id] || 0}</span>
                        </button>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        post.status === 'published' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-500">
                      {formatDate(post.created_at)}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end space-x-2">
                        {post.status === 'published' && (
                          <Link
                              to={`/blog/${post.slug}`}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Post"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        )}
                        <Link
                          to={`/admin/posts/${post.id}/edit`}
                            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Edit Post"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          disabled={deleteLoading === post.id}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Delete Post"
                        >
                          {deleteLoading === post.id ? (
                            <LoadingSpinner size="sm" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden divide-y divide-gray-200">
              {filteredPosts.map((post) => (
                <div key={post.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0 pr-3">
                        <h3 className="font-medium text-gray-900 text-sm sm:text-base leading-tight mb-1">
                          {post.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500 line-clamp-2 mb-2">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center space-x-1 flex-shrink-0">
                        {editingLikes === post.id ? (
                          <div className="flex items-center space-x-1">
                            <input
                              type="number"
                              min="0"
                              defaultValue={likeCounts[post.id] || 0}
                              className="w-16 px-2 py-1 border border-gray-300 rounded text-xs"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  const newCount = parseInt((e.target as HTMLInputElement).value) || 0;
                                  handleUpdateLikes(post.id, newCount);
                                } else if (e.key === 'Escape') {
                                  setEditingLikes(null);
                                }
                              }}
                              autoFocus
                            />
                          </div>
                        ) : (
                          <button
                            onClick={() => setEditingLikes(post.id)}
                            className="flex items-center space-x-1 text-red-600 hover:text-red-700 hover:bg-red-50 px-1.5 py-1 rounded transition-colors text-xs"
                          >
                            <Heart className="h-3 w-3" />
                            <span>{likeCounts[post.id] || 0}</span>
                          </button>
                        )}
                        {post.status === 'published' && (
                          <Link
                            to={`/blog/${post.slug}`}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Post"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        )}
                        <Link
                          to={`/admin/posts/${post.id}/edit`}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Edit Post"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          disabled={deleteLoading === post.id}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Delete Post"
                        >
                          {deleteLoading === post.id ? (
                            <LoadingSpinner size="sm" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          {editingLikes === post.id ? (
                            <input
                              type="number"
                              min="0"
                              defaultValue={likeCounts[post.id] || 0}
                              className="w-12 px-1 py-0.5 border border-gray-300 rounded text-xs"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  const newCount = parseInt((e.target as HTMLInputElement).value) || 0;
                                  handleUpdateLikes(post.id, newCount);
                                } else if (e.key === 'Escape') {
                                  setEditingLikes(null);
                                }
                              }}
                              autoFocus
                            />
                          ) : (
                            <button
                              onClick={() => setEditingLikes(post.id)}
                              className="flex items-center space-x-1 text-red-600 hover:text-red-700"
                            >
                              <Heart className="h-3 w-3" />
                              <span>{likeCounts[post.id] || 0}</span>
                            </button>
                          )}
                        </div>
                        <span>{formatDate(post.created_at)}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          post.status === 'published' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {post.status}
                        </span>
                      </div>
                      {post.topic && (
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200 max-w-24 truncate">
                          {post.topic}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="p-12 text-center">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No posts found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by creating your first blog post.'
              }
            </p>
            <Link
              to="/admin/posts/new"
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
            >
              <Plus className="h-4 w-4" />
              <span>Create Post</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};