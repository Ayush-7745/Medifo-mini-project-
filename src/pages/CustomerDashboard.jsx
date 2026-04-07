import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import { Search, Heart, History, MapPin, ChevronRight, Activity } from 'lucide-react';

export const CustomerDashboard = () => {
  const { user } = useAuth();
  
  const firstName = user?.name?.split(' ')[0] || 'Customer';

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-8 md:p-12 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Good morning, {firstName}!</h1>
          <p className="text-primary-100 text-lg max-w-2xl">
            Find reliable medicine information and locate pharmacies near you quickly and securely.
          </p>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10">
          <Activity className="w-64 h-64" />
        </div>
      </section>

      {/* Quick Search Card */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 transform -translate-y-6 mx-4 md:mx-10 shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Search className="w-5 h-5 mr-2 text-primary-500" /> What medicine are you looking for?
        </h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <input 
            type="text" 
            placeholder="Search by medicine name, uses, or symptoms..." 
            className="flex-grow p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all font-medium text-gray-700"
          />
          <Link 
            to="/medicine/search" 
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-xl flex justify-center items-center shadow-lg shadow-primary-500/30 transition-all hover:-translate-y-0.5"
          >
            Search Now
          </Link>
        </div>
      </section>

      {/* Quick Links / Shortcuts Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ShortcutCard 
          to="/medicine/search"
          icon={<Search className="w-6 h-6 text-blue-500" />}
          title="Search Medicine"
          desc="Find details & uses"
          bg="bg-blue-50"
          hoverBg="hover:bg-blue-100"
        />
        <ShortcutCard 
          to="/medicines/saved"
          icon={<Heart className="w-6 h-6 text-red-500" />}
          title="My Medicines"
          desc="View saved items"
          bg="bg-red-50"
          hoverBg="hover:bg-red-100"
        />
        <ShortcutCard 
          to="/pharmacy/search"
          icon={<MapPin className="w-6 h-6 text-green-500" />}
          title="Nearby Pharmacies"
          desc="Check stock locally"
          bg="bg-green-50"
          hoverBg="hover:bg-green-100"
        />
        <ShortcutCard 
          to="/medicines/history"
          icon={<History className="w-6 h-6 text-purple-500" />}
          title="History"
          desc="Recent searches"
          bg="bg-purple-50"
          hoverBg="hover:bg-purple-100"
        />
      </section>

      {/* Stats and Info Area */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900 text-lg flex items-center">
              <Heart className="w-5 h-5 text-red-500 mr-2" /> Recently Saved
            </h3>
            <Link to="/medicines/saved" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <p className="text-gray-500 text-sm">You have 2 saved medicines.</p>
          <div className="mt-4 flex gap-2">
             <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Paracetamol 500mg</span>
             <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Cetirizine 10mg</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900 text-lg flex items-center">
              <History className="w-5 h-5 text-purple-500 mr-2" /> Recent Searches
            </h3>
            <Link to="/medicines/history" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center">
              View History <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <ul className="space-y-3">
            <li className="flex justify-between items-center border-b border-gray-50 pb-2">
              <span className="text-sm font-medium text-gray-700">Paracetamol</span>
              <span className="text-xs text-gray-400">2 days ago</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Cough syrup</span>
              <span className="text-xs text-gray-400">5 days ago</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

// Helper Component
const ShortcutCard = ({ to, icon, title, desc, bg, hoverBg }) => (
  <Link to={to} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-start transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 group">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${bg} ${hoverBg}`}>
      {icon}
    </div>
    <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{title}</h3>
    <p className="text-sm text-gray-500">{desc}</p>
  </Link>
);
