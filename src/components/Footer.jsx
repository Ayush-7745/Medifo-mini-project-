import React from 'react';
import { Activity } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 text-center mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center">
        <div className="flex items-center text-primary-600 mb-4">
          <Activity className="h-6 w-6 mr-2" />
          <span className="text-xl font-bold font-sans">Medinfo</span>
        </div>
        <p className="text-gray-500 mb-2">Verified Medicine Information & Nearby Pharmacy Availability</p>
        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Medinfo Platform. All rights reserved.</p>
      </div>
    </footer>
  );
};
