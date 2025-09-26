import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Plus, 
  Settings,
  LogOut,
  PenTool,
  GraduationCap,
  ExternalLink,
  DollarSign
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const MobileSidebar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const { signOut } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: FileText, label: 'All Posts', path: '/admin/posts' },
    { icon: Plus, label: 'New Post', path: '/admin/posts/new' },
    { icon: DollarSign, label: 'AdSense', path: '/admin/adsense' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  const isActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="lg:hidden">
      {/* Mobile Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-lg font-bold text-gray-900">
          <PenTool className="h-5 w-5 text-blue-600" />
          <span>BlogForge</span>
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 touch-manipulation"
          aria-label="Toggle sidebar"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsOpen(false)}
          />
      
          {/* Sidebar */}
          <div className="fixed left-0 top-0 h-full w-72 sm:w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                <PenTool className="h-6 w-6 text-blue-600" />
                <span>BlogForge</span>
              </Link>
              <p className="text-sm text-gray-500 mt-1">Admin Dashboard</p>
            </div>

            {/* Professional Education Button - Mobile */}
            <div className="px-4 py-4 border-b border-gray-200">
              <a
                href="https://sajidhasan.me"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-3 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 flex items-center justify-center space-x-2 font-medium w-full touch-manipulation overflow-hidden"
                onClick={() => setIsOpen(false)}
              >
                {/* Background decoration */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-white rounded-full -translate-y-8 translate-x-8"></div>
                </div>
                
                <GraduationCap className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-sm font-semibold relative z-10">sajidhasan.me - Education</span>
                <ExternalLink className="h-4 w-4 opacity-75" />
                
                {/* Professional badge */}
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-bold shadow-sm border-2 border-white z-20">
                  Free Consultation
                </div>
              </a>
            </div>

            <nav className="px-4 flex-1 py-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-4 rounded-lg mb-2 transition-colors touch-manipulation ${
                      isActive(item.path)
                        ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => {
                  signOut();
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 px-4 py-4 rounded-lg w-full text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors touch-manipulation"
              >
                <LogOut className="h-5 w-5 flex-shrink-0" />
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};