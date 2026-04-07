import React, { useState, useEffect } from 'react';
import { Package, Plus, Trash2, Search, PackageCheck, PackageX, PackageMinus, Loader2, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { useAuth } from '../utils/auth';

export const ManageStock = () => {
  const { token } = useAuth();
  const [stockList, setStockList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // For adding new stock
  const [medQuery, setMedQuery] = useState('');
  const [medResults, setMedResults] = useState([]);
  const [selectedMed, setSelectedMed] = useState(null);
  const [newQty, setNewQty] = useState('');

  useEffect(() => {
    fetchStock();
  }, [token]);

  const fetchStock = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/stock/my', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await response.json();
      if (result.success) {
        setStockList(result.data);
      }
    } catch (err) {
      setError('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const handleMedSearch = async (val) => {
    setMedQuery(val);
    if (val.length < 2) {
      setMedResults([]);
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:5000/api/medicine/search?query=${encodeURIComponent(val)}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await response.json();
      if (result.success) {
        setMedResults(result.data.slice(0, 5));
      }
    } catch (err) {
      console.error('Med search error:', err);
    }
  };

  const handleAddStock = async (e) => {
    e.preventDefault();
    if (!selectedMed || !newQty) return;
    
    setActionLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/stock/update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          medicineId: selectedMed.id,
          medicineName: selectedMed.name,
          quantity: parseInt(newQty)
        })
      });
      
      const result = await response.json();
      if (result.success) {
        fetchStock();
        setSelectedMed(null);
        setMedQuery('');
        setNewQty('');
      } else {
        alert(result.message);
      }
    } catch (err) {
      alert('Error updating stock');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateQty = async (itemId, qty) => {
    const item = stockList.find(s => s._id === itemId);
    if (!item) return;

    try {
      await fetch('http://localhost:5000/api/stock/update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          medicineId: item.medicineId,
          medicineName: item.medicineName,
          quantity: parseInt(qty)
        })
      });
      fetchStock();
    } catch (err) {
      console.error('Update qty error:', err);
    }
  };

  const handleDelete = async (itemId) => {
    if (!window.confirm('Remove this item from your inventory?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/stock/${itemId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await response.json();
      if (result.success) {
        fetchStock();
      }
    } catch (err) {
      alert('Delete failed');
    }
  };

  const getStatusBadge = (status) => {
    const baseClass = "flex items-center px-4 py-1.5 rounded-full border font-black text-[10px] uppercase tracking-wider w-max shadow-sm";
    switch(status?.toLowerCase()) {
      case 'available':
        return (
          <span className={`${baseClass} text-green-700 bg-green-50 border-green-100`}>
            <PackageCheck className="w-3.5 h-3.5 mr-1.5" /> Available
          </span>
        );
      case 'limited':
        return (
          <span className={`${baseClass} text-orange-700 bg-orange-50 border-orange-100`}>
            <PackageMinus className="w-3.5 h-3.5 mr-1.5" /> Limited
          </span>
        );
      case 'out_of_stock':
      case 'out of stock':
        return (
          <span className={`${baseClass} text-red-700 bg-red-50 border-red-100`}>
            <PackageX className="w-3.5 h-3.5 mr-1.5" /> Out of Stock
          </span>
        );
      default:
        return null;
    }
  };

  if (loading && stockList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-4" />
        <p className="text-slate-500 font-bold">Synchronizing Inventory...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 flex items-center tracking-tight">
            <Layers className="h-10 w-10 text-primary-600 mr-3" /> 
            Inventory Manager
          </h1>
          <p className="text-slate-500 font-medium">Real-time stock synchronization and global availability linking.</p>
        </div>
        
        <div className="flex items-center gap-4">
           <button 
             onClick={fetchStock}
             className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:text-primary-600 hover:border-primary-200 shadow-sm transition-all"
           >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
           </button>
           <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-xl shadow-slate-900/10 border border-white/5">
            {stockList.length} <span className="text-slate-400 ml-1">SKUs Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Add Stock Section */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10 sticky top-24 overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
               <Plus className="w-32 h-32 text-slate-900" />
            </div>
            
            <h3 className="font-black text-slate-900 mb-8 flex items-center text-xl tracking-tight relative z-10">
               Update Live Stock
            </h3>
            
            <form onSubmit={handleAddStock} className="space-y-6 relative z-10">
              <div className="relative">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Medicine Name</label>
                <div className="relative group/search">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within/search:text-primary-500 transition-colors">
                    <Search className="h-5 w-5" />
                  </div>
                  <input 
                    type="text" 
                    value={medQuery}
                    onChange={(e) => handleMedSearch(e.target.value)}
                    placeholder="Search medicines..."
                    className="pl-12 w-full p-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-semibold shadow-inner"
                    autoComplete="off"
                  />
                  
                  {/* Search Results Dropdown */}
                  {medResults.length > 0 && (
                    <div className="absolute z-50 w-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl shadow-slate-200 overflow-hidden animate-fade-in">
                       {medResults.map(m => (
                         <button
                           key={m.id}
                           type="button"
                           onClick={() => {
                             setSelectedMed(m);
                             setMedQuery(m.name);
                             setMedResults([]);
                           }}
                           className="w-full px-5 py-4 text-left hover:bg-primary-50 transition-colors flex items-center justify-between group"
                         >
                            <span className="font-black text-slate-900 group-hover:text-primary-600 transition-colors">{m.name}</span>
                            <Plus className="w-4 h-4 text-slate-300 group-hover:text-primary-400" />
                         </button>
                       ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Current Quantity</label>
                <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                     <Package className="h-5 w-5" />
                   </div>
                   <input 
                    type="number" 
                    min="0"
                    value={newQty}
                    onChange={(e) => setNewQty(e.target.value)}
                    placeholder="e.g. 100"
                    className="pl-12 w-full p-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-bold shadow-inner" 
                    required
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={actionLoading || !selectedMed}
                className="w-full bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600 text-white font-black py-4 px-6 rounded-2xl flex items-center justify-center shadow-xl shadow-primary-600/20 hover:shadow-2xl hover:shadow-primary-600/30 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {actionLoading ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing...</>
                ) : (
                  <><Plus className="w-5 h-5 mr-2" /> Sync Inventory</>
                )}
              </button>
              
              {!selectedMed && medQuery.length > 0 && medResults.length === 0 && (
                <p className="text-[10px] text-slate-400 text-center font-bold px-2">Select a verified medicine from the list to update stock status.</p>
              )}
            </form>
          </div>
        </div>

        {/* Right: Stock List Sections */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden min-h-[500px]">
             <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <h3 className="font-black text-slate-900 text-lg uppercase tracking-wider">Live Inventory Dashboard</h3>
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Map Database Active</span>
                </div>
             </div>
             
             <div className="divide-y divide-slate-100">
                {stockList.map(item => (
                  <div key={item._id} className="p-8 hover:bg-slate-50 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group">
                    <div className="flex items-center gap-6 w-full md:w-auto">
                       <div className={`p-4 rounded-3xl border-2 transition-all ${item.quantity > 0 ? 'bg-primary-50 border-primary-100 text-primary-600 shadow-sm' : 'bg-red-50 border-red-100 text-red-600'}`}>
                          <Package className="w-8 h-8" />
                       </div>
                       <div className="space-y-1">
                          <h4 className="font-black text-xl text-slate-900 group-hover:text-primary-600 transition-colors">
                            {item.medicineName}
                          </h4>
                          <div className="flex items-center gap-3">
                             {getStatusBadge(item.stockStatus)}
                             <span className="text-[10px] font-bold text-slate-400 italic">Last sync: {new Date(item.updatedAt).toLocaleDateString()}</span>
                          </div>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-6 w-full md:w-auto pt-6 md:pt-0 border-t md:border-0 border-slate-100">
                       <div className="flex flex-col items-center">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Quantity</span>
                          <div className="flex items-center bg-white rounded-2xl border-2 border-slate-100 shadow-inner p-1 group-focus-within:border-primary-500">
                            <input 
                              type="number" 
                              min="0"
                              className="w-20 p-2 text-center text-slate-900 font-black focus:outline-none bg-transparent" 
                              value={item.quantity}
                              onChange={(e) => handleUpdateQty(item._id, e.target.value)}
                            />
                          </div>
                       </div>

                       <div className="flex items-center gap-2 mt-4">
                          <button 
                            onClick={() => handleDelete(item._id)}
                            className="p-4 text-red-400 hover:text-red-700 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100 shadow-sm"
                            title="Remove SKU"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                       </div>
                    </div>
                  </div>
                ))}

                {stockList.length === 0 && !loading && (
                  <div className="p-20 text-center flex flex-col items-center justify-center space-y-6">
                    <div className="bg-slate-50 p-10 rounded-full">
                       <PackageX className="w-16 h-16 text-slate-200" />
                    </div>
                    <div className="space-y-2">
                       <h3 className="text-2xl font-black text-slate-900">Virtual Inventory Empty</h3>
                       <p className="text-slate-500 font-medium max-w-[280px] mx-auto leading-relaxed">Add verified medicines from the search panel to link your physical stock to the Medinfo map.</p>
                    </div>
                    <button 
                      onClick={() => document.querySelector('input')?.focus()}
                      className="text-primary-600 font-black text-xs uppercase tracking-widest bg-primary-50 px-6 py-3 rounded-full hover:bg-primary-100 transition-all"
                    >
                       Start Searching
                    </button>
                  </div>
                )}
             </div>
          </div>
          
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group">
             <RefreshCw className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5 group-hover:text-white/10 transition-all duration-1000 rotate-12" />
             <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                   <div className="bg-primary-500/20 p-2 rounded-xl border border-white/5">
                      <AlertCircle className="w-5 h-5 text-primary-400" />
                   </div>
                   <h4 className="font-black text-sm uppercase tracking-widest">Inventory Intelligence</h4>
                </div>
                <p className="text-slate-400 font-medium leading-relaxed max-w-2xl">
                  Automatic stock status updates are calculated based on your quantity. <span className="text-white font-bold">10+ units</span> show as <span className="text-green-400">Available</span>, <span className="text-white font-bold">1-10 units</span> show as <span className="text-orange-400">Limited</span>, and <span className="text-white font-bold">0 units</span> show as <span className="text-red-400">Out of Stock</span>.
                </p>
             </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};
