import React, { useState, useEffect, useMemo } from 'react';
import MapComponent from '../components/MapComponent';
import Sidebar from '../components/Sidebar';
import { mockBusinesses, Category } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export default function Home() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([
    'Services', 'Construction', 'Electrician', 'Mechanic', 'Producer'
  ]);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [showLocationPrompt, setShowLocationPrompt] = useState(true);
  const [manualCity, setManualCity] = useState('');

  const allCategories: Category[] = ['Services', 'Construction', 'Electrician', 'Mechanic', 'Producer'];

  const handleToggleCategory = (category: Category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleLocationSearch = (city: string) => {
    setManualCity(city.toLowerCase());
    setShowLocationPrompt(false);
    
    // Simple mock geocoding for prototype
    const cityCoords: Record<string, [number, number]> = {
      'kosice': [48.7164, 21.2611],
      'bratislava': [48.1486, 17.1077],
      'poprad': [49.0526, 20.2971],
      'zilina': [49.2231, 18.7394],
      'trebisov': [48.6286, 21.7195],
    };

    if (cityCoords[city.toLowerCase()]) {
      setUserLocation(cityCoords[city.toLowerCase()]);
    }
  };

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
          setShowLocationPrompt(false);
        },
        (error) => {
          console.error("Error getting location", error);
          // Fallback to manual input
        }
      );
    }
  };

  const filteredBusinesses = useMemo(() => {
    return mockBusinesses.filter(b => {
      const categoryMatch = selectedCategories.includes(b.category);
      const cityMatch = manualCity ? b.city.toLowerCase() === manualCity : true;
      return categoryMatch && cityMatch;
    });
  }, [selectedCategories, manualCity]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-100 font-sans">
      <Sidebar 
        categories={allCategories}
        selectedCategories={selectedCategories}
        onToggleCategory={handleToggleCategory}
        onLocationSearch={handleLocationSearch}
      />
      
      <main className="flex-1 relative">
        <MapComponent 
          businesses={filteredBusinesses} 
          userLocation={userLocation} 
        />

        <AnimatePresence>
          {showLocationPrompt && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl z-[1000] max-w-md w-full border border-white/20"
            >
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-inner">
                <Navigation size={32} />
              </div>
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-3 tracking-tight">Explore Local</h2>
              <p className="text-center text-gray-600 mb-8 leading-relaxed">
                Allow location access to instantly see services and producers around you.
              </p>
              
              <div className="space-y-3">
                <button 
                  onClick={requestLocation}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                >
                  <MapPin size={20} />
                  Use My Location
                </button>
                
                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-gray-200"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-medium">or</span>
                  <div className="flex-grow border-t border-gray-200"></div>
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    handleLocationSearch(formData.get('city') as string);
                  }}
                  className="relative"
                >
                  <input 
                    name="city"
                    type="text" 
                    placeholder="Enter your city manually..." 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                  />
                  <button type="submit" className="absolute right-3 top-3 px-4 py-1.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                    Go
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
