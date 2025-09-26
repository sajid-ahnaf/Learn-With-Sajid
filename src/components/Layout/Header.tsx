import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PenTool, User, GraduationCap, ExternalLink } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Header: React.FC = () => {
  const { user, signOut } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Close mobile menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMobileMenuOpen && !target.closest('.mobile-menu-container') && !target.closest('.mobile-menu-button')) {
        setIsMobileMenuOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 safe-area-inset">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18 md:h-20 lg:h-24">
          <Link to="/" className="flex items-center space-x-2 text-lg sm:text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
            <PenTool className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8" />
            <span className="hidden sm:block text-xl md:text-2xl font-semibold">BlogForge</span>
            <span className="sm:hidden text-lg font-semibold">BF</span>
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mobile-menu-button lg:hidden p-2 sm:p-3 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 touch-manipulation active:bg-gray-200 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center space-x-3 xl:space-x-6">
            {/* Professional Education Button */}
            <a
              href="https://sajidhasan.me"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 lg:px-4 xl:px-5 py-2.5 lg:py-3 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2 font-medium text-sm lg:text-base whitespace-nowrap z-40"
            >
              <GraduationCap className="h-4 w-4 lg:h-5 lg:w-5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-semibold">sajidhasan.me</span>
              <ExternalLink className="h-4 w-4 opacity-75" />
              
              {/* Subtle animation effect */}
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
              
              {/* Professional badge */}
              <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-bold shadow-sm border-2 border-white z-50">
                Free Consultation
              </div>
            </a>

            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium lg:text-base xl:text-lg px-3 py-2 rounded-lg hover:bg-blue-50">
              Home
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors font-medium lg:text-base xl:text-lg px-3 py-2 rounded-lg hover:bg-blue-50">
              Blog
            </Link>
            <Link to="/rankings" className="text-gray-700 hover:text-blue-600 transition-colors font-medium lg:text-base xl:text-lg px-3 py-2 rounded-lg hover:bg-blue-50 flex items-center space-x-1">
              <span>Rankings</span>
              <span className="text-yellow-500">🏆</span>
            </Link>
            {user ? (
              <div className="flex items-center space-x-3 xl:space-x-4">
                <Link 
                  to="/admin" 
                  className="bg-blue-600 text-white px-4 xl:px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 lg:text-base font-medium"
                >
                  <User className="h-4 w-4 lg:h-5 lg:w-5" />
                  <span className="hidden lg:inline">Dashboard</span>
                  <span className="lg:hidden">Admin</span>
                </Link>
                <button
                  onClick={signOut}
                  className="text-gray-700 hover:text-red-600 transition-colors font-medium lg:text-base px-3 py-2 rounded-lg hover:bg-red-50"
                >
                  <span className="hidden lg:inline">Sign Out</span>
                  <span className="lg:hidden">Out</span>
                </button>
              </div>
            ) : (
              <Link 
                to="/admin/login" 
                className="bg-blue-600 text-white px-4 xl:px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors lg:text-base font-medium"
              >
                <span className="hidden lg:inline">Admin Login</span>
                <span className="lg:hidden">Login</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Mobile navigation menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-container lg:hidden border-t border-gray-200 py-2 xs:py-3 sm:py-4 md:py-6 bg-white absolute top-full left-0 right-0 z-50 shadow-lg max-w-full overflow-hidden safe-area-inset">
            <div className="flex flex-col space-y-2 xs:space-y-3 sm:space-y-4 px-3 xs:px-4 sm:px-6">
              {/* Professional Education Button - Mobile */}
              <a
                href="https://sajidhasan.me"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 xs:px-4 sm:px-6 py-3 xs:py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 flex items-center justify-center space-x-2 font-medium text-sm xs:text-base sm:text-lg touch-manipulation overflow-hidden min-h-[48px]"
              >
                {/* Background decoration */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 right-0 w-12 xs:w-16 h-12 xs:h-16 bg-white rounded-full -translate-y-6 xs:-translate-y-8 translate-x-6 xs:translate-x-8"></div>
                </div>
                
                <GraduationCap className="h-4 w-4 xs:h-5 xs:w-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-semibold relative z-10 text-center">sajidhasan.me - Education</span>
                <ExternalLink className="h-3 w-3 xs:h-4 xs:w-4 opacity-75" />
                
                {/* Professional badge */}
                <div className="absolute -top-1 -right-1 xs:-top-2 xs:-right-2 bg-yellow-400 text-yellow-900 text-xs px-1.5 xs:px-2 py-0.5 xs:py-1 rounded-full font-bold shadow-sm border-2 border-white z-20">
                  Free Consultation
                </div>
              </a>

              <Link 
                to="/" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-3 xs:py-4 px-3 xs:px-4 rounded-lg hover:bg-gray-50 text-center text-sm xs:text-base sm:text-lg touch-manipulation min-h-[48px] flex items-center justify-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/blog" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-3 xs:py-4 px-3 xs:px-4 rounded-lg hover:bg-gray-50 text-center text-sm xs:text-base sm:text-lg touch-manipulation min-h-[48px] flex items-center justify-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link 
                to="/rankings" 
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-3 xs:py-4 px-3 xs:px-4 rounded-lg hover:bg-gray-50 text-center text-sm xs:text-base sm:text-lg touch-manipulation min-h-[48px] flex items-center justify-center space-x-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>Rankings</span>
                <span className="text-yellow-500">🏆</span>
              </Link>
              {user ? (
                <div className="flex flex-col space-y-2 xs:space-y-3 sm:space-y-4">
                  <Link 
                    to="/admin" 
                    className="bg-blue-600 text-white px-3 xs:px-4 sm:px-6 py-3 xs:py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 touch-manipulation text-sm xs:text-base sm:text-lg font-medium min-h-[48px]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User className="h-4 w-4 xs:h-5 xs:w-5" />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-red-600 hover:text-red-700 transition-colors font-medium py-3 xs:py-4 px-3 xs:px-4 rounded-lg hover:bg-red-50 text-center touch-manipulation text-sm xs:text-base sm:text-lg min-h-[48px] flex items-center justify-center"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link 
                  to="/admin/login" 
                  className="bg-blue-600 text-white px-3 xs:px-4 sm:px-6 py-3 xs:py-4 rounded-lg hover:bg-blue-700 transition-colors text-center touch-manipulation text-sm xs:text-base sm:text-lg font-medium min-h-[48px] flex items-center justify-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Admin Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};