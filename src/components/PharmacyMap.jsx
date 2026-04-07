import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Store, Phone, Clock } from 'lucide-react';

// Fix for default marker icons in React/Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to update map view when props change
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, zoom);
    }
  }, [center[0], center[1], zoom, map]); // Use individual coords to avoid array reference issues
  return null;
}

export const PharmacyMap = ({ 
  pharmacies = [], 
  customerLocation, 
  activePharmacy = null,
  centerOverride = null,
  zoomOverride = null
}) => {
  const defaultCenter = [19.0748, 72.8856]; // Mumbai Central
  
  const center = centerOverride && centerOverride[0] && centerOverride[1] 
    ? centerOverride 
    : (activePharmacy 
      ? [activePharmacy.latitude, activePharmacy.longitude] 
      : (customerLocation ? [customerLocation.latitude, customerLocation.longitude] : defaultCenter));
  
  const zoom = zoomOverride || (activePharmacy ? 16 : 14);

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'available': return 'text-green-600 bg-green-50 border-green-100';
      case 'limited': return 'text-orange-500 bg-orange-50 border-orange-100';
      case 'out_of_stock': 
      case 'out of stock': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="w-full h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-inner relative z-0 border border-slate-100 bg-slate-50">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <ChangeView center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Customer Location Marker */}
        {customerLocation && (
          <Marker position={[customerLocation.latitude, customerLocation.longitude]}>
            <Popup>
              <div className="p-2">
                <div className="flex items-center text-primary-600 font-black text-xs uppercase tracking-widest mb-1">
                   <MapPin className="w-3 h-3 mr-1" /> Your Location
                </div>
                <p className="text-slate-600 font-bold text-sm leading-tight">{customerLocation.address}</p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Pharmacy Markers */}
        {pharmacies.map((pharmacy) => (
          <Marker 
            key={pharmacy._id || pharmacy.id} 
            position={[pharmacy.latitude, pharmacy.longitude]}
          >
            <Popup maxWidth={280}>
              <div className="p-1">
                <div className="flex items-center gap-2 mb-2">
                   <div className="bg-primary-100 p-1.5 rounded-lg">
                      <Store className="w-4 h-4 text-primary-600" />
                   </div>
                   <h4 className="font-black text-slate-900 text-sm leading-none m-0">{pharmacy.pharmacyName || pharmacy.name}</h4>
                </div>
                
                <p className="text-[11px] text-slate-500 font-semibold mb-3 leading-relaxed flex items-start">
                   <MapPin className="w-3 h-3 mr-1 mt-0.5 shrink-0" /> {pharmacy.address}
                </p>

                <div className="grid grid-cols-2 gap-2 mb-3">
                   <div className={`p-2 rounded-xl border flex flex-col items-center justify-center ${getStatusColor(pharmacy.stockStatus)}`}>
                      <span className="text-[9px] font-black uppercase tracking-tighter opacity-70">Status</span>
                      <span className="text-[10px] font-black whitespace-nowrap uppercase italic">{pharmacy.stockStatus}</span>
                   </div>
                   <div className="p-2 rounded-xl border border-slate-100 bg-slate-50 flex flex-col items-center justify-center text-slate-600">
                      <span className="text-[9px] font-black uppercase tracking-tighter opacity-70">Quantity</span>
                      <span className="text-[11px] font-black uppercase">{pharmacy.quantity}</span>
                   </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-50 pt-2 px-1">
                   {pharmacy.phone && (
                     <div className="flex items-center text-[10px] font-black text-primary-600">
                        <Phone className="w-3 h-3 mr-1" /> {pharmacy.phone}
                     </div>
                   )}
                   {pharmacy.lastUpdated && (
                     <div className="flex items-center text-[9px] font-bold text-slate-400">
                        <Clock className="w-3 h-3 mr-1" /> {new Date(pharmacy.lastUpdated).toLocaleDateString()}
                     </div>
                   )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
