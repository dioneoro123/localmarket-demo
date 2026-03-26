import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Business, Category } from '../data/mockData';
import { Link } from 'react-router-dom';
import { MapPin, Wrench, Home, Zap, Briefcase, Factory } from 'lucide-react';
import { renderToString } from 'react-dom/server';

// Fix Leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapComponentProps {
  businesses: Business[];
  userLocation: [number, number] | null;
}

const getCategoryIcon = (category: Category) => {
  switch (category) {
    case 'Services': return <Briefcase size={20} color="white" />;
    case 'Construction': return <Home size={20} color="white" />;
    case 'Electrician': return <Zap size={20} color="white" />;
    case 'Mechanic': return <Wrench size={20} color="white" />;
    case 'Producer': return <Factory size={20} color="white" />;
    default: return <MapPin size={20} color="white" />;
  }
};

const getCategoryColor = (category: Category) => {
  switch (category) {
    case 'Services': return '#3b82f6'; // blue
    case 'Construction': return '#f59e0b'; // amber
    case 'Electrician': return '#eab308'; // yellow
    case 'Mechanic': return '#64748b'; // slate
    case 'Producer': return '#22c55e'; // green
    default: return '#ef4444'; // red
  }
};

const createCustomIcon = (category: Category) => {
  const iconHtml = renderToString(
    <div style={{
      backgroundColor: getCategoryColor(category),
      width: '36px',
      height: '36px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '2px solid white'
    }}>
      {getCategoryIcon(category)}
    </div>
  );

  return L.divIcon({
    html: iconHtml,
    className: 'custom-leaflet-icon',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
};

const MapController = ({ center }: { center: [number, number] | null }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 13, { animate: true });
    }
  }, [center, map]);
  return null;
};

export default function MapComponent({ businesses, userLocation }: MapComponentProps) {
  // Default to center of Slovakia
  const defaultCenter: [number, number] = [48.6690, 19.6990];
  const defaultZoom = 7;

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer 
        center={userLocation || defaultCenter} 
        zoom={userLocation ? 13 : defaultZoom} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {userLocation && <MapController center={userLocation} />}

        {businesses.map((business) => (
          <Marker 
            key={business.id} 
            position={[business.lat, business.lng]}
            icon={createCustomIcon(business.category)}
          >
            <Popup className="custom-popup">
              <div className="p-1 max-w-xs">
                {business.isPaid && business.gallery && business.gallery.length > 0 && (
                  <img 
                    src={business.gallery[0]} 
                    alt={business.name} 
                    className="w-full h-32 object-cover rounded-md mb-3"
                    referrerPolicy="no-referrer"
                  />
                )}
                <h3 className="font-bold text-lg mb-1 leading-tight">{business.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{business.category}</p>
                <p className="text-sm mb-3 line-clamp-2">{business.shortDescription}</p>
                
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-full">
                    {business.pricing || '$$'}
                  </span>
                  {business.isOpenNow && (
                    <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      Open
                    </span>
                  )}
                </div>
                
                <Link 
                  to={`/${business.category.toLowerCase()}/${business.region}/${business.city}/${business.slug}`}
                  className="mt-4 block w-full text-center bg-blue-600 text-white py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  View Profile
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
