import React from 'react';
import { PenTool, Heart, GraduationCap, Users, BookOpen } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10 lg:py-12">
        {/* Educational CTA Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 md:mb-10 lg:mb-12 text-center relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-16 sm:w-24 md:w-32 h-16 sm:h-24 md:h-32 bg-white rounded-full -translate-x-8 sm:-translate-x-12 md:-translate-x-16 -translate-y-8 sm:-translate-y-12 md:-translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-12 sm:w-18 md:w-24 h-12 sm:h-18 md:h-24 bg-white rounded-full translate-x-6 sm:translate-x-9 md:translate-x-12 translate-y-6 sm:translate-y-9 md:translate-y-12"></div>
          </div>
          
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="bg-white/20 p-3 sm:p-4 rounded-full backdrop-blur-sm border border-white/30">
              <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" />
            </div>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 relative z-10 px-2">Transform Your Future with Quality Education</h3>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-emerald-100 mb-3 sm:mb-4 md:mb-6 max-w-2xl mx-auto relative z-10 px-3 sm:px-4">
            Discover personalized learning experiences designed for students and supported by guardians. 
            Professional tutoring that makes a difference.
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm relative z-10">
            <div className="flex items-center space-x-2 text-emerald-100">
              <Users className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Expert Tutors</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-100">
              <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Personalized Learning</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-100">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Proven Results</span>
            </div>
          </div>
          <a
            href="https://sajidhasan.me"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-white text-emerald-700 px-3 sm:px-4 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-4 rounded-lg sm:rounded-xl font-bold hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-xs sm:text-sm md:text-base relative z-10 border-2 border-emerald-200 min-h-[44px]"
          >
            <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Visit sajidhasan.me</span>
            <span className="sm:hidden">sajidhasan.me</span>
            <div className="bg-yellow-400 text-yellow-900 text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full ml-1 sm:ml-2 font-bold shadow-sm">
              Free Consultation
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <PenTool className="h-5 w-5 sm:h-6 sm:w-6 text-blue-400" />
              <span className="text-base sm:text-lg md:text-xl font-bold">BlogForge</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-md leading-relaxed">
              A modern blogging platform designed for content creators who value beautiful design and powerful functionality.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm sm:text-base md:text-lg font-semibold mb-2 sm:mb-3 md:mb-4">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/blog" className="text-gray-300 hover:text-white transition-colors">All Posts</a></li>
              <li><a href="/rankings" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-1">
                <span>Rankings</span>
                <span className="text-yellow-400">🏆</span>
              </a></li>
              <li><a href="/admin" className="text-gray-300 hover:text-white transition-colors">Admin</a></li>
              <li><a href="https://sajidhasan.me" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">Quality Education ✨</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm sm:text-base md:text-lg font-semibold mb-2 sm:mb-3 md:mb-4">About</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base">
              <li><a href="https://sajidhasan.me" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="https://wa.me/8801575342467" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400 transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-4 sm:mt-6 md:mt-8 pt-4 sm:pt-6 md:pt-8 border-t border-gray-800 text-center">
          <p className="text-xs sm:text-sm md:text-base text-gray-300 flex items-center justify-center space-x-2">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-400" />
            <span>by BlogForge Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
};