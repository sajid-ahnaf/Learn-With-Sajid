import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Plus, Eye, Edit, TrendingUp, Heart } from 'lucide-react';
import { useBlogPosts } from '../../hooks/useBlogPosts';
import { formatDate } from '../../utils/slugify';
import { LoadingSpinner } from '../../components/UI/LoadingSpinner';
import { supabase } from '../../lib/supabase';
import { MostLikedLeaderboard } from '../../components/Blog/MostLikedLeaderboard';

export const Dashboard: React.FC = () => {
  const { posts, loading } = useBlogPosts(true);
  const [totalLikes, setTotalLikes] = React.useState(0);

  const publishedPosts = posts.filter(post => post.status === 'published');
  const draftPosts = posts.filter(post => post.status === 'draft');
  const recentPosts = posts.slice(0, 5);

  // Fetch total likes count
  React.useEffect(() => {
    const fetchTotalLikes = async () => {
      try {
        const { count, error } = await supabase
          .from('blog_likes')
          .select('*', { count: 'exact', head: true });

        if (error) throw error;
        setTotalLikes(count || 0);
      } catch (error) {
        console.error('Error fetching total likes:', error);
      }
    };

    fetchTotalLikes();
  }, []);

  const stats = [
    { label: 'Total Posts', value: posts.length, icon: FileText, color: 'blue' },
    { label: 'Published', value: publishedPosts.length, icon: Eye, color: 'green' },
    { label: 'Drafts', value: draftPosts.length, icon: Edit, color: 'yellow' },
    { label: 'Total Likes', value: totalLikes, icon: Heart, color: 'red' },
    { label: 'This Month', value: posts.filter(post => {
      const postDate = new Date(post.created_at);
      const now = new Date();
      return postDate.getMonth() === now.getMonth() && postDate.getFullYear() === now.getFullYear();
    }).length, icon: TrendingUp, color: 'purple' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm sm:text-base text-gray-600">Welcome back! Here's an overview of your blog.</p>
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

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600 border-blue-200',
            green: 'bg-green-50 text-green-600 border-green-200',
            yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
            purple: 'bg-purple-50 text-purple-600 border-purple-200',
            red: 'bg-red-50 text-red-600 border-red-200',
          };

          return (
            <div key={stat.label} className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg border ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="ml-4 min-w-0">
                  <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm sm:text-base text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Posts */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Recent Posts</h2>
            <Link to="/admin/posts" className="text-sm sm:text-base text-blue-600 hover:text-blue-700 font-medium">
              View All
            </Link>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {recentPosts.length > 0 ? (
            recentPosts.map((post) => (
              <div key={post.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1">
                      <Link to={`/admin/posts/${post.id}/edit`} className="hover:text-blue-600 transition-colors">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-2 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>{formatDate(post.created_at)}</span>
                      <span className={`px-2 py-1 rounded-full ${
                        post.status === 'published' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {post.status}
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/admin/posts/${post.id}/edit`}
                    className="ml-2 sm:ml-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6">Get started by creating your first blog post.</p>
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

      {/* Most Liked Posts Leaderboard */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Most Loved Posts</h2>
          <p className="text-sm text-gray-600">Top performing posts by community engagement</p>
        </div>
        <div className="p-0">
          <MostLikedLeaderboard limit={10} showRankings={true} className="border-0 shadow-none rounded-none" />
        </div>
      </div>
    </div>
  );
};