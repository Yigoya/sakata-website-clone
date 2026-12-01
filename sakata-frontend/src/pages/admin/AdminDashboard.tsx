import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, Image, Info, Award, Users, 
  Sprout, Flower, BookOpen, MapPin, Newspaper, LogOut 
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  
  const sections = [
    { name: 'Hero Slides', icon: Image, link: '/admin/hero-slides', color: 'from-blue-500 to-blue-600', count: '4 slides' },
    { name: 'About Section', icon: Info, link: '/admin/about', color: 'from-green-500 to-green-600', count: '1 section' },
    { name: 'Features', icon: Award, link: '/admin/features', color: 'from-purple-500 to-purple-600', count: 'Coming soon' },
    { name: 'Partners', icon: Users, link: '/admin/partners', color: 'from-orange-500 to-orange-600', count: 'Coming soon' },
    { name: 'Vegetable Seeds', icon: Sprout, link: '/admin/vegetable-seeds', color: 'from-emerald-500 to-emerald-600', count: 'Manage catalog' },
    { name: 'Flower Seeds', icon: Flower, link: '/admin/flower-seeds', color: 'from-pink-500 to-pink-600', count: 'Manage catalog' },
    { name: 'Growing Guides', icon: BookOpen, link: '/admin/growing-guides', color: 'from-cyan-500 to-cyan-600', count: 'Manage guides' },
    { name: 'Distributors', icon: MapPin, link: '/admin/distributors', color: 'from-red-500 to-red-600', count: 'Coming soon' },
    { name: 'News Articles', icon: Newspaper, link: '/admin/news', color: 'from-indigo-500 to-indigo-600', count: 'Manage news' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
                <LayoutDashboard className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome back, {user?.first_name}!</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
              >
                View Site
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-6 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors font-medium"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Content Management</h2>
          <p className="text-gray-600">Manage all website content from here</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Link
              key={section.name}
              to={section.link}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-1"
            >
              <div className={`h-2 bg-gradient-to-r ${section.color}`}></div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 bg-gradient-to-br ${section.color} rounded-xl shadow-md group-hover:scale-110 transition-transform`}>
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {section.count}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {section.name}
                </h3>
                <p className="text-sm text-gray-600">
                  Manage {section.name.toLowerCase()}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Content</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">24</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <LayoutDashboard className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Active Items</p>
                <p className="text-3xl font-bold text-green-600 mt-2">18</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">News Articles</p>
                <p className="text-3xl font-bold text-indigo-600 mt-2">6</p>
              </div>
              <div className="p-3 bg-indigo-100 rounded-xl">
                <Newspaper className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Seed Varieties</p>
                <p className="text-3xl font-bold text-emerald-600 mt-2">50+</p>
              </div>
              <div className="p-3 bg-emerald-100 rounded-xl">
                <Sprout className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
