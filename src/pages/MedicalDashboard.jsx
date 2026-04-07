import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import { Store, Package, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { stock } from '../data/mockData';

export const MedicalDashboard = () => {
  const { user } = useAuth();
  
  const pharmacyName = user?.name || 'City Pharmacy';
  
  // Calculate mock stats
  const totalItems = stock.length;
  const outOfStock = stock.filter(s => s.status === 'Out of Stock').length;
  const lowStock = stock.filter(s => s.status === 'Limited').length;
  const inStock = totalItems - outOfStock - lowStock;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Section */}
      <section className="bg-gradient-to-r from-secondary-600 to-secondary-700 rounded-3xl p-8 md:p-12 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Welcome, {pharmacyName}</h1>
            <p className="text-secondary-100 text-lg max-w-2xl font-medium">
              Manage your pharmacy profile, update stock levels, and reach more customers locally.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
            <Link 
              to="/medical/stock" 
              className="bg-white text-secondary-700 font-bold py-3 px-6 rounded-xl shadow-lg hover:bg-secondary-50 transition-colors flex items-center transform hover:-translate-y-0.5"
            >
              <Package className="w-5 h-5 mr-2" /> Update Stock
            </Link>
          </div>
        </div>
        <Store className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 text-secondary-500 opacity-20 pointer-events-none" />
      </section>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between border-l-4 border-l-secondary-500">
          <div>
            <p className="text-gray-500 font-bold uppercase text-xs mb-1">Total Items</p>
            <h2 className="text-3xl font-extrabold text-gray-900">{totalItems}</h2>
          </div>
          <div className="w-12 h-12 bg-secondary-50 rounded-xl flex items-center justify-center text-secondary-600">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between border-l-4 border-l-green-500">
          <div>
            <p className="text-gray-500 font-bold uppercase text-xs mb-1">Available Stack</p>
            <h2 className="text-3xl font-extrabold text-gray-900">{inStock}</h2>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between border-l-4 border-l-orange-500">
          <div>
            <p className="text-gray-500 font-bold uppercase text-xs mb-1">Low Stock</p>
            <h2 className="text-3xl font-extrabold text-gray-900">{lowStock}</h2>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between border-l-4 border-l-red-500">
          <div>
            <p className="text-gray-500 font-bold uppercase text-xs mb-1">Out of Stock</p>
            <h2 className="text-3xl font-extrabold text-gray-900">{outOfStock}</h2>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Quick Actions & Info */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {/* Profile Action */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
              <Store className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Pharmacy Profile</h3>
            <p className="text-gray-500 mb-8 font-medium">
              Keep your pharmacy address, contact details, and opening hours up to date so customers can easily find you.
            </p>
          </div>
          <Link 
            to="/medical/profile"
            className="w-full text-center bg-gray-50 hover:bg-gray-100 text-gray-800 font-bold py-4 px-6 rounded-xl border border-gray-200 transition-colors shadow-sm"
          >
            Manage Profile
          </Link>
        </div>

        {/* Stock Action */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div className="w-14 h-14 bg-secondary-50 rounded-2xl flex items-center justify-center text-secondary-600 mb-6">
              <TrendingUp className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Stock Management</h3>
            <p className="text-gray-500 mb-8 font-medium">
              Update your inventory in real-time. Let nearby customers know which medicines are currently available.
            </p>
          </div>
          <Link 
            to="/medical/stock"
            className="w-full text-center bg-secondary-600 hover:bg-secondary-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md transform hover:-translate-y-0.5"
          >
            Manage Inventory
          </Link>
        </div>
      </section>
    </div>
  );
};
