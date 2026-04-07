import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, MapPin, Star, Activity, PackageCheck, PackageX, PackageMinus, Map as MapIcon, ChevronRight, Phone, ExternalLink, Loader2, Navigation } from 'lucide-react';
import { useAuth } from '../utils/auth';
import { PharmacyMap } from '../components/PharmacyMap';

export const PharmacySearch = () => {
  const { token } = useAuth();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialMedicine = queryParams.get('medicine') || '';
  
  const [search, setSearch] = useState(initialMedicine);
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [activePharmacy, setActivePharmacy] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState({ latitude: 19.0760, longitude: 72.8777, address: 'Current Location' });

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation(prev => ({
            ...prev,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }));
        },
        (error) => console.error('Geolocation error:', error)
      );
    }
  }, []);

  // Auto search if initialized with a medicine
  useEffect(() => {
    if (initialMedicine) {
      handleSearch();
    }
  }, [initialMedicine, userLocation.latitude]);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!search.trim()) return;
    
    setIsLoading(true);
    setHasSearched(true);
    
    try {
      const response = await fetch(`http://localhost:5000/api/pharmacy/search?medicine=${encodeURIComponent(search)}&lat=${userLocation.latitude}&lng=${userLocation.longitude}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (result.success) {
        setResults(result.data);
        setActivePharmacy(null);
      } else {
        setResults([]);
      }
    } catch (err) {
      console.error('Search error:', err);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status, quantity) => {
    const baseClass = "flex items-center px-4 py-2 rounded-xl border font-bold text-sm shadow-sm transition-all";
    switch(status?.toLowerCase()) {
      case 'available':
        return (
          <div className={`${baseClass} text-green-700 bg-green-50 border-green-100`}>
            <PackageCheck className="w-4 h-4 mr-2" />
            <span>Available ({quantity})</span>
          </div>
        );
      case 'limited':
        return (
          <div className={`${baseClass} text-orange-700 bg-orange-50 border-orange-100`}>
            <PackageMinus className="w-4 h-4 mr-2" />
            <span>Limited ({quantity})</span>
          </div>
        );
      case 'out_of_stock':
      case 'out of stock':
        return (
          <div className={`${baseClass} text-red-700 bg-red-50 border-red-100`}>
            <PackageX className="w-4 h-4 mr-2" />
            <span>Out of Stock</span>
          </div>
        );
      default:
        return (
          <div className={`${baseClass} text-slate-700 bg-slate-50 border-slate-100`}>
            <Activity className="w-4 h-4 mr-2" />
            <span>Unknown Status</span>
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 animate-fade-in pb-12 pt-6">
      {/* Search Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-primary-900 rounded-[3rem] p-8 md:p-12 shadow-2xl text-white">
        <Activity className="absolute -top-10 -right-10 w-64 h-64 text-white/5 pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
             <div className="bg-primary-500/20 backdrop-blur-md p-2 rounded-xl">
                <Navigation className="w-5 h-5 text-primary-400" />
             </div>
             <span className="text-primary-400 font-black text-xs uppercase tracking-[0.2em]">Real-time Pharmacy Locator</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-4">
            Find medicines <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">instantly</span> nearby.
          </h1>
          <p className="text-slate-300 font-medium text-lg mb-10 max-w-2xl leading-relaxed">
            Directly connected to local pharmacy stock databases. Get current availability, pricing, and directions in one click.
          </p>
          
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
             <div className="relative flex-grow group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-400 transition-colors">
                  <Search className="h-6 w-6" />
                </div>
                <input 
                  type="text" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="What medicine are you looking for?" 
                  className="w-full pl-14 pr-6 py-5 rounded-[2rem] border-0 bg-white/10 backdrop-blur-xl focus:bg-white focus:ring-4 focus:ring-primary-500/30 transition-all text-white focus:text-slate-900 font-bold placeholder:text-slate-400 text-lg"
                />
             </div>
             <button 
               type="submit" 
               disabled={isLoading}
               className="bg-primary-500 hover:bg-primary-400 text-white font-black py-5 px-10 rounded-[2rem] shadow-xl shadow-primary-500/30 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-70 flex items-center justify-center whitespace-nowrap text-lg"
             >
               {isLoading ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Search className="w-6 h-6 mr-2" />}
               Find Now
             </button>
          </form>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
        {/* Left: Interactive Map Sidebar */}
        <div className="w-full lg:w-[60%] sticky top-28 h-fit self-start">
          <div className="bg-white p-3 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 relative group overflow-hidden">
            {isLoading && (
               <div className="absolute inset-0 z-20 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-[3rem]">
                  <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-4" />
                  <p className="font-black text-slate-900 uppercase tracking-widest text-xs">Locating Stocks...</p>
               </div>
            )}
            
            <div className="h-[500px] lg:h-[650px] rounded-[2.5rem] overflow-hidden border-4 border-slate-50">
               <PharmacyMap 
                 pharmacies={results} 
                 customerLocation={userLocation} 
                 activePharmacy={activePharmacy}
               />
            </div>

            <div className="p-4 flex justify-between items-center bg-slate-50/50">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Verified Partner Network</span>
               </div>
            </div>
          </div>
        </div>

        {/* Right: Results List */}
        <div className="w-full lg:w-[40%] space-y-6">
          <div className="flex items-center justify-between px-2">
             <h3 className="font-black text-slate-900 text-xl flex items-center">
                <MapIcon className="w-6 h-6 mr-3 text-primary-500" /> 
                {hasSearched ? `Nearest Matches (${results.length})` : 'Nearby Stores'}
             </h3>
             {hasSearched && results.length > 0 && (
                <div className="flex items-center bg-primary-50 text-primary-700 px-3 py-1.5 rounded-xl border border-primary-100 text-xs font-black uppercase tracking-tighter">
                   Best Offers Found
                </div>
             )}
          </div>

          {!hasSearched ? (
            <div className="bg-white p-16 rounded-[3rem] text-center border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col items-center justify-center space-y-4">
               <div className="bg-slate-50 p-6 rounded-full">
                  <Search className="w-12 h-12 text-slate-200" />
               </div>
               <h3 className="text-2xl font-black text-slate-900">Waiting for Search</h3>
               <p className="text-slate-500 font-medium max-w-[240px] leading-relaxed">Search your medicine to see real-time availability on the map.</p>
            </div>
          ) : results.length === 0 ? (
            <div className="bg-white p-16 rounded-[3rem] text-center border border-slate-100 shadow-xl shadow-slate-200/50 animate-slide-up flex flex-col items-center justify-center space-y-4">
              <div className="bg-red-50 p-8 rounded-full">
                 <PackageX className="h-16 w-16 text-red-200" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">No Stock Found</h3>
              <p className="text-slate-500 font-medium max-w-[280px] leading-relaxed">Unfortunately, "{search}" is currently unavailable in your immediate area. Try searching for a generic name.</p>
            </div>
          ) : (
            <div className="space-y-5 max-h-[800px] overflow-y-auto pr-3 custom-scrollbar">
              {results.map((pharmacy, index) => (
                <div 
                  key={pharmacy._id} 
                  onClick={() => setActivePharmacy(pharmacy)}
                  className={`bg-white rounded-[2rem] p-6 shadow-sm border-2 transition-all cursor-pointer group relative overflow-hidden transform hover:-translate-y-1 ${activePharmacy?._id === pharmacy._id ? 'border-primary-500 shadow-xl shadow-primary-500/10' : 'border-slate-100 hover:border-primary-200 hover:shadow-lg'}`}
                >
                  {/* Smart Badges */}
                  <div className="absolute top-0 right-0 flex">
                     {index === 0 && (
                        <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-bl-xl font-black text-[10px] uppercase tracking-wider border-l border-b border-amber-200">Top Rated</div>
                     )}
                     {pharmacy.distanceKm < 2 && (
                        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-bl-xl font-black text-[10px] uppercase tracking-wider border-l border-b border-blue-200">Nearest</div>
                     )}
                  </div>

                  <div className="flex flex-col gap-5">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                           <h3 className={`text-xl font-black transition-colors ${activePharmacy?._id === pharmacy._id ? 'text-primary-600' : 'text-slate-900 group-hover:text-primary-600'}`}>
                             {pharmacy.pharmacyName}
                           </h3>
                           {pharmacy.isVerified && <ShieldCheck className="w-5 h-5 text-blue-500 fill-current" />}
                        </div>
                        <p className="text-slate-500 text-sm flex items-center font-bold">
                          <MapPin className="w-4 h-4 mr-1.5 text-slate-300 group-hover:text-primary-500" /> {pharmacy.address}
                        </p>
                      </div>
                      <div className="flex flex-col items-end">
                         <div className="flex items-center text-amber-500 text-sm font-black bg-amber-50 px-2 py-1 rounded-lg border border-amber-100">
                           <Star className="w-4 h-4 fill-current mr-1" /> {pharmacy.rating}
                         </div>
                         <span className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">{pharmacy.distanceKm.toFixed(1)} km away</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-50">
                       <div className="space-y-2">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Live Inventory</span>
                          {getStatusBadge(pharmacy.stockStatus, pharmacy.quantity)}
                       </div>
                       
                       <div className="flex items-center gap-2">
                          <a 
                            href={`tel:${pharmacy.phone}`}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-3 rounded-2xl transition-colors shadow-inner"
                          >
                            <Phone className="w-5 h-5" />
                          </a>
                          <a 
                            href={`https://www.google.com/maps/dir/?api=1&destination=${pharmacy.latitude},${pharmacy.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="bg-primary-50 hover:bg-primary-100 text-primary-600 p-3 rounded-2xl transition-colors border border-primary-100"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </a>
                       </div>
                    </div>
                    
                    <div className={`flex items-center justify-center py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activePharmacy?._id === pharmacy._id ? 'bg-primary-600 text-white shadow-lg' : 'bg-slate-50 text-slate-500 group-hover:bg-primary-50 group-hover:text-primary-600'}`}>
                      {activePharmacy?._id === pharmacy._id ? <><MapIcon className="w-4 h-4 mr-2" /> Center On Map</> : <><ChevronRight className="w-4 h-4 mr-2" /> View Detailed Stock</>}
                    </div>
                    
                    {pharmacy.lastUpdated && (
                      <p className="text-[9px] text-slate-400 font-bold text-center italic">Stock last confirmed: {new Date(pharmacy.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};;
