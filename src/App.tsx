import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Layout/Header';
import { Footer } from './components/Layout/Footer';
import { Home } from './pages/Home';
import { BlogList } from './pages/BlogList';
import { BlogPost } from './pages/BlogPost';
import { Rankings } from './pages/Rankings';
import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';
import { PostsList } from './pages/admin/PostsList';
import { PostEditor } from './components/Admin/PostEditor';
import { AdminLayout } from './components/Admin/AdminLayout';
import { ProtectedRoute } from './components/Admin/ProtectedRoute';
import { AdSenseScript } from './components/AdSense/AdSenseScript';
import { AdSenseManager } from './components/AdSense/AdSenseManager';

function App() {
  return (
    <Router>
      <AdSenseScript />
      <div className="min-h-screen bg-white">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Header />
              <Home />
              <Footer />
            </>
          } />
          <Route path="/blog" element={
            <>
              <Header />
              <BlogList />
              <Footer />
            </>
          } />
          <Route path="/blog/:slug" element={
            <>
              <Header />
              <BlogPost />
              <Footer />
            </>
          } />
          <Route path="/rankings" element={
            <>
              <Header />
              <Rankings />
              <Footer />
            </>
          } />
          
          {/* Admin Login */}
          <Route path="/admin/login" element={<Login />} />
          
          {/* Protected Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="posts" element={<PostsList />} />
            <Route path="posts/new" element={<PostEditor />} />
            <Route path="posts/:id/edit" element={<PostEditor />} />
            <Route path="adsense" element={<AdSenseManager />} />
            <Route path="settings" element={
              <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
                <p className="text-gray-600">Settings panel coming soon...</p>
              </div>
            } />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;