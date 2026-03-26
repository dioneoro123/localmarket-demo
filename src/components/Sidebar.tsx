import React from 'react';
import { Category } from '../data/mockData';
import { Briefcase, Home, Zap, Wrench, Factory, Filter, Settings, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  categories: Category[];
  selectedCategories: Category[];
  onToggleCategory: (category: Category) => void;
  onLocationSearch: (city: string) => void;
}

export default function Sidebar({ categories, selectedCategories, onToggleCategory, onLocationSearch }: SidebarProps) {
  const [cityInput, setCityInput] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (cityInput.trim()) {
      onLocationSearch(cityInput.trim());
    }
  };

  const getCategoryIcon = (category: Category) => {
    switch (category) {
      case 'Services': return <Briefcase size={18} />;
      case 'Construction': return <Home size={18} />;
      case 'Electrician': return <Zap size={18} />;
      case 'Mechanic': return <Wrench size={18} />;
      case 'Producer': return <Factory size={18} />;
      default: return <Settings size={18} />;
    }
  };

  return (
    <div className="w-80 h-full bg-white/95 backdrop-blur-md border-r border-gray-200 shadow-xl flex flex-col z-10 relative">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-1">Local Market</h1>
        <p className="text-sm text-gray-500 font-medium">Discover businesses near you</p>
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        <form onSubmit={handleSearch} className="mb-8 relative">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Location</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter city (e.g., Kosice)"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <MapPin className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
          <button type="submit" className="hidden">Search</button>
        </form>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Categories</label>
            <Filter size={14} className="text-gray-400" />
          </div>
          <div className="space-y-2">
            {categories.map((category) => {
              const isSelected = selectedCategories.includes(category);
              return (
                <button
                  key={category}
                  onClick={() => onToggleCategory(category)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                    isSelected 
                      ? "bg-blue-50 text-blue-700 border border-blue-200 shadow-sm" 
                      : "bg-transparent text-gray-600 border border-transparent hover:bg-gray-50 hover:border-gray-200"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "p-1.5 rounded-lg",
                      isSelected ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"
                    )}>
                      {getCategoryIcon(category)}
                    </span>
                    {category}
                  </div>
                  <div className={cn(
                    "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors",
                    isSelected ? "border-blue-600 bg-blue-600" : "border-gray-300"
                  )}>
                    {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="p-6 border-t border-gray-200 bg-gray-50">
        <button className="w-full py-3 px-4 bg-gray-900 text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors shadow-md">
          Add Your Business
        </button>
      </div>
    </div>
  );
}
