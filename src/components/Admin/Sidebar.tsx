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

export const Sidebar: React.FC = () => {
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
    <div className="bg-white shadow-sm border-r border-gray-200 w-64 xl:w-72 min-h-screen flex flex-col">
      <div className="p-4 lg:p-6">
        <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-gray-900">
          <PenTool className="h-6 w-6 text-blue-600" />
          <span>BlogForge</span>
        </Link>
        <p className="text-xs lg:text-sm text-gray-500 mt-1">Admin Dashboard</p>
      </div>

      {/* Professional Education Button */}
      <div className="px-3 xl:px-4 mb-4">
        <a
          href="https://sajidhasan.me"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 xl:px-4 py-3 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2 font-medium w-full overflow-hidden z-30"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-16 h-16 bg-white rounded-full -translate-y-8 translate-x-8"></div>
          </div>
          
          <GraduationCap className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-xs xl:text-sm font-semibold flex-1 relative z-10">sajidhasan.me</span>
          <ExternalLink className="h-4 w-4 opacity-75" />
          
          {/* Subtle animation effect */}
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
          
          {/* Professional badge */}
          <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-bold shadow-sm border-2 border-white z-40">
            Free Consultation
          </div>
        </a>
      </div>
      <nav className="px-3 xl:px-4 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-3 py-3 rounded-lg mb-2 transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <span className="font-medium text-sm xl:text-base">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 xl:p-4 mt-auto border-t border-gray-100">
        <button
          onClick={signOut}
          className="flex items-center space-x-3 px-3 py-3 rounded-lg w-full text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors text-sm xl:text-base"
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};