import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShieldAlert, BadgeCheck, AlertTriangle, Pill, Heart, MapPin, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../utils/auth';

export const MedicineSearch = () => {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState('');
  
  const { token } = useAuth();
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await axios.get(`http://localhost:5000/api/medicine/search?name=${encodeURIComponent(query)}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.data.success && response.data.data) {
        setResult(response.data.data);
      } else {
        setResult(null);
      }
    } catch (err) {
      console.error('Search error:', err);
      setResult(null);
      
      const errorType = err.response?.data?.type;
      
      if (errorType === 'NO_RESULTS') {
        setError('No verified FDA data found for this medicine. Try a generic medicine name.');
      } else if (errorType === 'NETWORK_ERROR') {
        setError('Unable to connect to the medicine database. Please try again later.');
      } else if (errorType === 'SERVER_ERROR') {
        setError('Something went wrong while searching.');
      } else {
        // Fallback for complete server offline state
        setError('Unable to connect to the medicine database. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMedicine = async () => {
    try {
      const response = await axios.post(`http://localhost:5000/api/medicine/save`, {
        medicineName: result.medicineName,
        sourceTag: result.verificationLabel
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.data.success) {
        setIsSaved(true);
      }
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fade-in pb-20">
      {/* Search Header */}
      <div className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-12 md:p-16 text-center text-white shadow-2xl">
         <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-secondary-500/10 pointer-events-none"></div>
         <h1 className="relative z-10 text-4xl md:text-5xl font-black mb-4 tracking-tight">Global Drug Database</h1>
         <p className="relative z-10 text-slate-400 font-medium text-lg max-w-2xl mx-auto mb-10">Access verified FDA label information, dosage guidelines, side effects, and critical safety warnings.</p>
         
         <form onSubmit={handleSearch} className="relative z-10 max-w-3xl mx-auto flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow group">
               <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                 <Search className="h-6 w-6" />
               </div>
               <input 
                 type="text" 
                 value={query}
                 onChange={(e) => setQuery(e.target.value)}
                 placeholder="Search medical database (e.g. Amlodipine)" 
                 className="w-full pl-16 pr-8 py-6 rounded-[2rem] border-0 bg-white/10 backdrop-blur-md text-white placeholder-slate-500 transition-all focus:bg-white/20 focus:ring-4 focus:ring-primary-500/20 text-xl font-bold shadow-inner"
               />
               <p className="absolute -bottom-7 left-6 text-slate-400 text-sm font-medium">Try generic names like paracetamol, ibuprofen, amlodipine, aspirin</p>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white font-black py-6 px-12 rounded-[2rem] shadow-xl hover:shadow-primary-600/30 transition-all flex items-center justify-center transform hover:-translate-y-1 active:scale-95 min-w-[180px]"
            >
               {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Explore Meta'}
            </button>
         </form>
      </div>

      {hasSearched && (
        <div className="animate-slide-up">
          {loading ? (
             <div className="flex flex-col items-center justify-center p-20 space-y-4">
                <Loader2 className="w-16 h-16 text-primary-500 animate-spin" />
                <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Querying Global Servers...</p>
             </div>
          ) : result ? (
            <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
               {/* Hero Detail Section */}
               <div className="p-10 md:p-14 border-b border-slate-50 bg-slate-50/50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
                 <div className="flex items-center gap-8">
                    <div className="w-24 h-24 bg-primary-600 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-primary-600/30">
                       <Pill className="h-12 w-12" />
                    </div>
                    <div>
                       <h2 className="text-5xl font-black text-slate-900 mb-2 capitalize tracking-tight">{result.medicineName}</h2>
                       <div className="flex items-center gap-3">
                          <span className={`${isSaved ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'} px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-current/10`}>
                            {result.verificationLabel}
                          </span>
                       </div>
                    </div>
                 </div>
                 
                 <div className="flex gap-4 w-full md:w-auto">
                    <button 
                      onClick={handleSaveMedicine}
                      disabled={isSaved}
                      className={`flex-1 md:flex-none flex items-center justify-center px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs transition-all shadow-xl ${isSaved ? 'bg-green-600 text-white cursor-default' : 'bg-white border border-slate-100 text-slate-900 hover:bg-slate-50 hover:-translate-y-1'}`}
                    >
                      <Heart className={`h-5 w-5 mr-3 ${isSaved ? 'fill-current' : ''}`} />
                      {isSaved ? 'In Vault' : 'Save Capsule'}
                    </button>
                    <button 
                      onClick={() => navigate(`/pharmacy/search?medicine=${encodeURIComponent(result.medicineName)}`)}
                      className="flex-1 md:flex-none flex items-center justify-center px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-xl hover:-translate-y-1 transform active:scale-95"
                    >
                      <MapPin className="h-5 w-5 mr-3 text-secondary-400" />
                      Find Nearby
                    </button>
                 </div>
               </div>

               <div className="p-10 md:p-14 space-y-16">
                  {/* Grid layout for major details */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                     <div className="space-y-4">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-black text-slate-400 ml-1">Usage</h4>
                        <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-slate-700 font-semibold leading-relaxed relative group">
                           <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Pill className="w-20 h-20" /></div>
                           {result.uses}
                        </div>
                     </div>
                     <div className="space-y-4">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-black text-slate-400 ml-1">Dosage</h4>
                        <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-slate-700 font-semibold leading-relaxed">
                           {result.dosage}
                        </div>
                     </div>
                     <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-black text-slate-400 ml-1">Side Effects</h4>
                        <div className="bg-red-50/50 p-8 rounded-[2.5rem] border border-red-100 text-red-900/80 font-bold leading-relaxed">
                           {result.sideEffects}
                        </div>
                     </div>
                  </div>

                  {/* Safety Panel */}
                  <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group">
                     <AlertTriangle className="absolute -bottom-10 -right-10 w-64 h-64 text-white/10 group-hover:rotate-12 transition-transform duration-1000" />
                     <h4 className="relative z-10 font-black text-white text-2xl mb-8 flex items-center">
                       <ShieldAlert className="h-8 w-8 mr-4" /> Comprehensive Warnings
                     </h4>
                     <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                        <ul className="space-y-4">
                           {result.warnings.slice(0, 4).map((warning, i) => (
                             <li key={i} className="flex items-start text-white/90 font-bold leading-tight">
                                <div className="p-1 bg-white/20 rounded-full mr-4 mt-1"><BadgeCheck className="w-3 h-3 text-white" /></div>
                                {warning}
                             </li>
                           ))}
                        </ul>
                        <div className="bg-white/10 backdrop-blur-lg rounded-[2rem] p-8 border border-white/10 flex flex-col justify-center">
                           <h5 className="font-black text-white/50 uppercase tracking-widest text-xs mb-4">Doctor's Consultation</h5>
                           <p className="text-white text-lg font-black italic">"{result.safetyWarnings.doctor_consultation_note}"</p>
                        </div>
                     </div>
                  </div>

                  {/* Trust Footer */}
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-50">
                     <div className="flex items-center gap-4 text-slate-400">
                        <ShieldAlert className="w-6 h-6 text-primary-500" />
                        <span className="text-xs font-black uppercase tracking-[0.2em]">{result.verifiedSource}</span>
                     </div>
                     <p className="text-xs text-slate-400 font-bold italic opacity-60 text-center md:text-right max-w-sm">
                       {result.disclaimer}
                     </p>
                  </div>
               </div>
            </div>
          ) : (
            <div className="bg-white rounded-[3rem] p-24 text-center border border-slate-100 shadow-2xl shadow-slate-200/50 flex flex-col items-center space-y-8">
              <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center">
                <Search className="h-16 w-16 text-slate-200" />
              </div>
              <div className="space-y-4">
                 <h3 className="text-4xl font-black text-slate-900 tracking-tight">Search Failed</h3>
                 <p className="text-slate-500 font-medium text-lg max-w-sm mx-auto leading-relaxed">{error || 'No verified FDA data found for this medicine. Try a generic medicine name.'}</p>
              </div>
              <button 
                onClick={() => setHasSearched(false)}
                className="text-primary-600 font-black text-xs uppercase tracking-widest bg-primary-50 px-8 py-4 rounded-full hover:bg-primary-100 transition-all"
              >
                 Reset Database Search
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
