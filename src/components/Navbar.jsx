import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import { Activity, Menu, X, LogOut, Home as HomeIcon, Search, Bookmark, History, LayoutDashboard, Store, Package } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = (isMobile = false) => {
    const linkClass = isMobile 
      ? "flex items-center text-gray-700 hover:text-primary-600 px-4 py-3 rounded-xl font-semibold transition-all w-full"
      : "flex items-center text-gray-600 hover:text-primary-600 px-3 py-2 rounded-lg font-semibold transition-all hover:bg-primary-50/50";

    if (!user) {
      return (
        <>
          <Link to="/" className={linkClass}><HomeIcon className="w-4 h-4 mr-2" /> Home</Link>
          <Link to="/login" className={linkClass}>Login</Link>
          <Link to="/signup" className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-6 py-2 rounded-xl font-bold hover:shadow-lg hover:shadow-primary-600/20 transition-all transform hover:-translate-y-0.5 active:scale-95 ml-2">Sign Up</Link>
        </>
      );
    }

    if (user.role === 'customer') {
      return (
        <>
          <Link to="/customer/dashboard" className={linkClass}><LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard</Link>
          <Link to="/medicine/search" className={linkClass}><Search className="w-4 h-4 mr-2" /> Search</Link>
          <Link to="/medicines/saved" className={linkClass}><Bookmark className="w-4 h-4 mr-2" /> Saved</Link>
          <Link to="/medicines/history" className={linkClass}><History className="w-4 h-4 mr-2" /> History</Link>
          <button onClick={handleLogout} className="flex items-center text-red-600 hover:text-red-700 px-3 py-2 rounded-lg font-semibold transition-all hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-1" /> Logout
          </button>
        </>
      );
    }

    if (user.role === 'medical') {
      return (
        <>
          <Link to="/medical/dashboard" className={linkClass}><LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard</Link>
          <Link to="/medical/profile" className={linkClass}><Store className="w-4 h-4 mr-2" /> Profile</Link>
          <Link to="/medical/stock" className={linkClass}><Package className="w-4 h-4 mr-2" /> Stock</Link>
          <button onClick={handleLogout} className="flex items-center text-red-600 hover:text-red-700 px-3 py-2 rounded-lg font-semibold transition-all hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </button>
        </>
      );
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-[100]">
      {/* Top Gradient Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-primary-600 via-secondary-500 to-primary-500"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to={user ? (user.role === 'customer' ? '/customer/dashboard' : '/medical/dashboard') : '/'} className="flex items-center group">
              <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-2 rounded-xl shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-2xl font-black tracking-tight text-gray-900">
                Medinfo<span className="text-primary-500">.</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks()}
          </div>
          
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top-4 duration-300">
           {navLinks(true)}
        </div>
      )}
    </nav>
  );
};
