import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/auth';
import { Store, MapPin, Phone, Star, Save, ShieldCheck, Map as MapIcon, Loader2, Activity } from 'lucide-react';
import { PharmacyMap } from '../components/PharmacyMap';

export const PharmacyProfile = () => {
  const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [exists, setExists] = useState(false);
  
  const [profile, setProfile] = useState({
    pharmacyName: '',
    address: '',
    latitude: 19.0760,
    longitude: 72.8777,
    phone: '',
    rating: 4.0,
    isVerified: false
  });

  useEffect(() => {
    fetchProfile();
  }, [token]);

  const fetchProfile = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/pharmacy/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (result.success) {
        setProfile(result.data);
        setExists(true);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const url = exists 
        ? 'http://localhost:5000/api/pharmacy/update' 
        : 'http://localhost:5000/api/pharmacy/create';
      const method = exists ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profile)
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setExists(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(result.message || 'Operation failed');
      }
    } catch (err) {
      setError('Connection error occurred');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (name === 'latitude' || name === 'longitude' || name === 'rating' ? parseFloat(value) || 0 : value)
    }));
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-4" />
        <p className="text-slate-500 font-bold">Loading Profile Details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 flex items-center tracking-tight">
            <Store className="h-10 w-10 text-primary-600 mr-3" /> 
            Pharmacy Profile
          </h1>
          <p className="text-slate-500 font-medium mt-1">Manage your store details and location settings.</p>
        </div>
        {profile.isVerified && (
          <div className="flex items-center bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-100 self-start">
            <ShieldCheck className="w-5 h-5 mr-2" />
            <span className="font-bold text-sm">Verified Store</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10">
            <form onSubmit={handleSave} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Pharmacy Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Pharmacy Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                      <Store className="h-5 w-5" />
                    </div>
                    <input 
                      type="text" 
                      name="pharmacyName"
                      value={profile.pharmacyName}
                      onChange={handleChange}
                      placeholder="e.g., City Medical Hub"
                      className="pl-12 w-full p-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-semibold" 
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Contact Number</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                      <Phone className="h-5 w-5" />
                    </div>
                    <input 
                      type="text" 
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="pl-12 w-full p-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-semibold" 
                      required
                    />
                  </div>
                </div>

                {/* Rating Display */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Current Rating</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-yellow-400">
                      <Star className="h-5 w-5 fill-current" />
                    </div>
                    <input 
                      type="number" 
                      step="0.1"
                      min="0"
                      max="5"
                      name="rating"
                      value={profile.rating}
                      onChange={handleChange}
                      className="pl-12 w-full p-4 border border-slate-200 rounded-2xl bg-slate-100 text-slate-500 transition-all font-bold cursor-not-allowed" 
                      readOnly
                    />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Full Store Address</label>
                <div className="relative group">
                  <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <textarea 
                    name="address"
                    rows="3"
                    value={profile.address}
                    onChange={handleChange}
                    placeholder="Enter full street, city, and pincode..."
                    className="pl-12 w-full p-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-semibold resize-none" 
                    required
                  />
                </div>
              </div>

              {/* Coordinates Section */}
              <div className="bg-slate-50/80 p-6 rounded-[2rem] border border-slate-100 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center">
                    <MapIcon className="w-4 h-4 mr-2 text-primary-500" /> Map Coordinates
                  </h3>
                  <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-bold">Manual Entry</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Latitude</label>
                    <input 
                      type="number" 
                      step="any"
                      name="latitude"
                      value={profile.latitude}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-mono text-xs font-bold text-slate-900" 
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Longitude</label>
                    <input 
                      type="number" 
                      step="any"
                      name="longitude"
                      value={profile.longitude}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-mono text-xs font-bold text-slate-900" 
                    />
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 font-medium leading-relaxed bg-white/50 p-3 rounded-xl border border-white/40">
                  <span className="font-bold text-primary-600 underline">Tip:</span> Find your coordinates on Google Maps by right-clicking any point and selecting the coordinates.
                </p>
              </div>

              {/* Status Messages */}
              <div className="flex flex-col gap-3">
                {error && (
                  <div className="p-4 bg-red-50 border border-red-100 text-red-700 rounded-2xl flex items-center text-sm font-bold animate-fade-in">
                    <Activity className="w-4 h-4 mr-2" /> {error}
                  </div>
                )}
                {success && (
                  <div className="p-4 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex items-center text-sm font-bold animate-fade-in">
                    <ShieldCheck className="w-4 h-4 mr-2" /> Profile Updated Successfully
                  </div>
                )}
              </div>

              <div className="pt-6 flex flex-col sm:flex-row items-center justify-between border-t border-slate-100 gap-4">
                <p className="text-xs text-slate-400 font-medium italic">Make sure all details are accurate for verification purposes.</p>
                <button 
                  type="submit" 
                  disabled={saving}
                  className="w-full sm:w-auto bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600 text-white font-black py-4 px-10 rounded-2xl flex items-center justify-center shadow-xl shadow-primary-600/20 hover:shadow-2xl hover:shadow-primary-600/30 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-70"
                >
                  {saving ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Saving...</>
                  ) : (
                    <><Save className="w-5 h-5 mr-2" /> {exists ? 'Update Profile' : 'Complete Profile'}</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Map Preview Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="sticky top-24">
             <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                   <h3 className="text-white font-bold text-sm tracking-wide">LOCATION PREVIEW</h3>
                   <MapIcon className="w-4 h-4 text-primary-400" />
                </div>
                
                <div className="p-2">
                   <div className="rounded-[1.8rem] overflow-hidden border-4 border-slate-50 shadow-inner">
                      <PharmacyMap 
                        pharmacies={[{
                          id: 'preview',
                          name: profile.pharmacyName || 'Store Location',
                          address: profile.address || 'Address Preview',
                          latitude: profile.latitude,
                          longitude: profile.longitude,
                          stockStatus: 'Available',
                          quantity: '--'
                        }]}
                        centerOverride={[profile.latitude, profile.longitude]}
                        zoomOverride={16}
                      />
                   </div>
                </div>

                <div className="p-6 bg-slate-50/50">
                   <div className="flex items-start gap-4">
                      <div className="bg-primary-100 p-2 rounded-lg">
                        <MapPin className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <h4 className="font-black text-slate-800 text-xs uppercase tracking-widest mb-1">Your Marker</h4>
                        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                          This is how your store will appear to customers in search results.
                        </p>
                      </div>
                   </div>
                </div>
             </div>

             <div className="mt-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group">
                <Activity className="absolute -bottom-10 -right-10 w-40 h-40 text-white/5 group-hover:text-white/10 transition-colors duration-500" />
                <h3 className="text-xl font-black mb-2 flex items-center">
                  <ShieldCheck className="w-5 h-5 mr-2 text-primary-400" /> Professional Status
                </h3>
                <p className="text-slate-400 text-sm font-medium mb-6">Verified stores get priority ranking in medicine searches and higher trust badges.</p>
                <div className="space-y-3">
                   <div className="flex items-center text-xs font-bold bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div> Stock Connectivity Active
                   </div>
                   <div className="flex items-center text-xs font-bold bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div> Map Visibility Enabled
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
