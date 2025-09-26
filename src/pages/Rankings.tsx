import React from 'react';
import { Trophy, Heart, Calendar, Medal, Award, Crown } from 'lucide-react';
import { MostLikedLeaderboard } from '../components/Blog/MostLikedLeaderboard';
import { MetaTags } from '../components/SEO/MetaTags';

export const Rankings: React.FC = () => {
  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-2 xs:py-3 sm:py-4 md:py-6 lg:py-8 xl:py-12 safe-area-inset">
      {/* SEO Meta Tags for Rankings */}
      <MetaTags
        title="Blog Rankings - Most Loved Posts | BlogForge"
        description="Discover the most loved blog posts ranked by community engagement. See which articles are getting the most hearts and appreciation from readers."
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=630&fit=crop"
        url={`${window.location.origin}/rankings`}
        type="website"
      />
      
      <div className="max-w-6xl mx-auto px-3 xs:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Hero Header */}
        <div className="text-center mb-4 xs:mb-6 sm:mb-8 md:mb-10 lg:mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg xs:rounded-xl sm:rounded-2xl p-4 xs:p-6 sm:p-8 md:p-10 lg:p-12 mb-4 xs:mb-6 sm:mb-8 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-16 xs:w-20 sm:w-24 h-16 xs:h-20 sm:h-24 bg-white rounded-full -translate-x-8 xs:-translate-x-10 sm:-translate-x-12 -translate-y-8 xs:-translate-y-10 sm:-translate-y-12"></div>
              <div className="absolute top-1/2 right-0 w-12 xs:w-14 sm:w-16 h-12 xs:h-14 sm:h-16 bg-white rounded-full translate-x-6 xs:translate-x-7 sm:translate-x-8"></div>
              <div className="absolute bottom-0 left-1/3 w-14 xs:w-16 sm:w-20 h-14 xs:h-16 sm:h-20 bg-white rounded-full translate-y-7 xs:translate-y-8 sm:translate-y-10"></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex justify-center mb-3 xs:mb-4 sm:mb-6">
                <div className="bg-white/20 p-3 xs:p-4 sm:p-5 rounded-full backdrop-blur-sm border border-white/30">
                  <Crown className="h-6 w-6 xs:h-8 xs:w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-yellow-300" />
                </div>
              </div>
              
              <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 xs:mb-3 sm:mb-4 md:mb-6 px-2">
                🏆 Blog Rankings
              </h1>
              
              <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed px-3 xs:px-4">
                Discover the most loved posts ranked by community appreciation. 
                Every heart counts in our leaderboard of amazing content!
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 xs:gap-3 sm:gap-4 md:gap-6 mt-4 xs:mt-6 sm:mt-8 text-xs xs:text-sm sm:text-base px-2">
                <div className="flex items-center space-x-1.5 xs:space-x-2 bg-white/20 px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-full backdrop-blur-sm">
                  <Trophy className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-yellow-300" />
                  <span>Top Performers</span>
                </div>
                <div className="flex items-center space-x-1.5 xs:space-x-2 bg-white/20 px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-full backdrop-blur-sm">
                  <Heart className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-red-300" />
                  <span>Community Love</span>
                </div>
                <div className="flex items-center space-x-1.5 xs:space-x-2 bg-white/20 px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-full backdrop-blur-sm">
                  <Medal className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-gray-300" />
                  <span>Real-time Rankings</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rankings Description */}
        <div className="bg-white rounded-lg xs:rounded-xl shadow-sm border border-gray-200 p-3 xs:p-4 sm:p-6 md:p-8 mb-4 xs:mb-6 sm:mb-8">
          <div className="text-center">
            <h2 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
              How Rankings Work
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 xs:gap-4 sm:gap-6 text-xs xs:text-sm sm:text-base">
              <div className="flex flex-col items-center space-y-1.5 xs:space-y-2">
                <div className="bg-red-50 p-2.5 xs:p-3 rounded-full">
                  <Heart className="h-5 w-5 xs:h-6 xs:w-6 text-red-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm xs:text-base">Community Love</h3>
                <p className="text-gray-600 text-center">Posts ranked by total hearts received from readers</p>
              </div>
              <div className="flex flex-col items-center space-y-1.5 xs:space-y-2">
                <div className="bg-blue-50 p-2.5 xs:p-3 rounded-full">
                  <Trophy className="h-5 w-5 xs:h-6 xs:w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm xs:text-base">Fair Competition</h3>
                <p className="text-gray-600 text-center">Every click counts - readers can show unlimited love</p>
              </div>
              <div className="flex flex-col items-center space-y-1.5 xs:space-y-2">
                <div className="bg-green-50 p-2.5 xs:p-3 rounded-full">
                  <Award className="h-5 w-5 xs:h-6 xs:w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm xs:text-base">Live Updates</h3>
                <p className="text-gray-600 text-center">Rankings update in real-time as hearts are given</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full Leaderboard */}
        <MostLikedLeaderboard 
          limit={50} 
          showRankings={true} 
          className="shadow-lg"
        />

        {/* Call to Action */}
        <div className="text-center mt-6 xs:mt-8 sm:mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg xs:rounded-xl p-4 xs:p-6 sm:p-8 border border-blue-200">
          <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
            Want to see your post here?
          </h3>
          <p className="text-xs xs:text-sm sm:text-base text-gray-600 mb-3 xs:mb-4 sm:mb-6 max-w-2xl mx-auto px-2">
            Create amazing content that resonates with readers. The more hearts you receive, 
            the higher you'll climb in our community rankings!
          </p>
          <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4 justify-center px-2">
            <a
              href="/blog"
              className="inline-flex items-center justify-center space-x-2 bg-blue-600 text-white px-3 xs:px-4 sm:px-6 py-2.5 xs:py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-xs xs:text-sm sm:text-base touch-manipulation min-h-[44px]"
            >
              <span>Read Top Posts</span>
              <Trophy className="h-3 w-3 xs:h-4 xs:w-4" />
            </a>
            <a
              href="/admin"
              className="inline-flex items-center justify-center space-x-2 bg-purple-600 text-white px-3 xs:px-4 sm:px-6 py-2.5 xs:py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium text-xs xs:text-sm sm:text-base touch-manipulation min-h-[44px]"
            >
              <span>Create Content</span>
              <Heart className="h-3 w-3 xs:h-4 xs:w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};