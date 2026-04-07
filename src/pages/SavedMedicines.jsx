import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, Pill, SearchX } from 'lucide-react';
import { savedMedicines as initialSaved } from '../data/mockData';

export const SavedMedicines = () => {
  const [medicines, setMedicines] = useState(initialSaved);

  const removeMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <h1 className="text-3xl font-extrabold text-gray-900 font-sans tracking-tight flex items-center">
          <Heart className="h-8 w-8 text-red-500 mr-3 fill-current" /> My Saved Medicines
        </h1>
        <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full font-bold text-sm shadow-inner">
          {medicines.length} saved
        </span>
      </div>

      {medicines.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm flex flex-col items-center">
          <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
            <Heart className="h-12 w-12 text-red-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">No saved medicines yet</h2>
          <p className="text-gray-500 max-w-sm mb-8 font-medium">
            You haven't saved any medicines. Search for medicines and click the save button to keep track of them here.
          </p>
          <Link 
            to="/medicine/search"
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-8 rounded-full shadow-lg hover:shadow-xl transition-all font-sans"
          >
            Search Medicines
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {medicines.map(med => (
            <div key={med.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center">
                    <div className="bg-primary-50 p-2.5 rounded-xl mr-4 text-primary-600 shadow-inner">
                      <Pill className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-primary-600 transition-colors">{med.name}</h3>
                      <p className="text-sm text-gray-500 font-medium">Saved: {new Date(med.savedDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeMedicine(med.id)}
                    className="text-gray-300 hover:text-red-500 bg-white hover:bg-red-50 p-2 rounded-full transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="mb-6 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <p className="text-sm font-medium text-gray-700 bg-white p-2 rounded-lg border border-gray-100 shadow-sm inline-block w-full truncate">
                    <strong>Source:</strong> {med.verifiedInfo.replace('Source: ', '')}
                  </p>
                </div>
              </div>
              <Link 
                to={`/medicine/search?q=${med.name}`} 
                className="w-full text-center bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold py-3 px-4 rounded-xl border border-gray-200 transition-colors shadow-sm"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
