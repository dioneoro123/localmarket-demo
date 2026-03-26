import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockBusinesses } from '../data/mockData';
import { MapPin, Phone, Mail, Globe, Clock, CheckCircle2, ChevronRight, AlertCircle, CreditCard, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function BusinessProfile() {
  const { slug } = useParams<{ slug: string }>();
  const business = mockBusinesses.find(b => b.slug === slug);

  if (!business) {
    return <div className="p-10 text-center text-2xl font-bold">Business not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Breadcrumbs */}
      <nav className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-50">
        <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
          <li><Link to="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
          <ChevronRight size={14} className="text-gray-400" />
          <li><Link to="/" className="hover:text-blue-600 transition-colors">{business.category}</Link></li>
          <ChevronRight size={14} className="text-gray-400" />
          <li><span className="text-gray-400">{business.region}</span></li>
          <ChevronRight size={14} className="text-gray-400" />
          <li><span className="text-gray-400 capitalize">{business.city}</span></li>
          <ChevronRight size={14} className="text-gray-400" />
          <li className="text-gray-900 font-semibold">{business.name}</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Profile Completion Bar */}
        <div className="mb-8 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg">
              {business.completionPercentage}%
            </div>
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold text-gray-700">Profile Completion</span>
                <span className="text-sm font-medium text-gray-500">{business.completionPercentage}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000" 
                  style={{ width: `${business.completionPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
          {business.completionPercentage < 100 && (
            <div className="ml-8 pl-8 border-l border-gray-100 flex items-center gap-3">
              <AlertCircle className="text-amber-500" size={20} />
              <span className="text-sm font-medium text-gray-600">Add a website to reach 100%</span>
            </div>
          )}
        </div>

        {/* 4 Quadrants Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* TOP LEFT: Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider rounded-full">
                    {business.category}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">
                    {business.pricing || '$$'}
                  </span>
                  {business.isOpenNow && (
                    <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5 border border-green-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      Open Now
                    </span>
                  )}
                </div>
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">{business.name}</h1>
                <p className="text-lg text-gray-600 leading-relaxed">{business.shortDescription}</p>
              </div>
            </div>

            <div className="mt-auto pt-8 space-y-4 border-t border-gray-100">
              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                  <MapPin size={20} />
                </div>
                <span className="font-medium">{business.address}</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                  <Phone size={20} />
                </div>
                <span className="font-medium">{business.phone}</span>
              </div>
              {business.email && (
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                    <Mail size={20} />
                  </div>
                  <span className="font-medium">{business.email}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* TOP RIGHT: Website / Ad */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col relative group"
          >
            {business.website ? (
              <>
                <div className="bg-gray-900 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm font-mono bg-gray-800 px-4 py-1.5 rounded-full">
                    <Globe size={14} />
                    {business.website.replace('https://', '')}
                  </div>
                  <a href={business.website} target="_blank" rel="noreferrer" className="text-white hover:text-blue-400 transition-colors">
                    <ExternalLink size={18} />
                  </a>
                </div>
                <div className="flex-1 bg-gray-50 relative overflow-hidden flex items-center justify-center">
                  {/* Mock iframe content */}
                  <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/pattern/800/600')] bg-cover bg-center mix-blend-multiply"></div>
                  <div className="relative z-10 text-center p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome to {business.name}</h3>
                    <p className="text-gray-600 mb-6">Official Website Preview</p>
                    <a href={business.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                      Visit Full Site
                    </a>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-50 p-10 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center text-blue-600 mb-6 transform -rotate-6 group-hover:rotate-0 transition-transform duration-300">
                  <Globe size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Missing a Website?</h3>
                <p className="text-gray-600 mb-8 max-w-sm leading-relaxed">
                  Your competitors have websites. Stand out and get more customers with a professional site.
                </p>
                <button className="px-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full max-w-xs">
                  Get yours for $149
                </button>
              </div>
            )}
          </motion.div>

          {/* BOTTOM LEFT: Services / Gallery */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <CheckCircle2 className="text-blue-600" />
              Services & Offerings
            </h3>
            
            {business.servicesList && business.servicesList.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {business.servicesList.map((service, idx) => (
                  <li key={idx} className="flex items-center gap-3 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="font-medium text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic mb-8 bg-gray-50 p-4 rounded-xl border border-gray-100">No specific services listed.</p>
            )}

            {business.gallery && business.gallery.length > 0 && (
              <div>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Gallery</h4>
                <div className="grid grid-cols-2 gap-4">
                  {business.gallery.map((img, idx) => (
                    <div key={idx} className="aspect-video rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm group">
                      <img 
                        src={img} 
                        alt="Gallery" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {business.isPaid && (
               <div className="mt-8 pt-8 border-t border-gray-100">
                 <button className="w-full py-4 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl font-bold hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                   <CreditCard size={20} />
                   Book Service / Pay Deposit
                 </button>
               </div>
            )}
          </motion.div>

          {/* BOTTOM RIGHT: Hours & Extra */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Clock className="text-blue-600" />
              Opening Hours
            </h3>
            
            {business.openingHours ? (
              <div className="space-y-3">
                {Object.entries(business.openingHours).map(([day, hours]) => {
                  const isToday = new Date().toLocaleDateString('en-US', { weekday: 'long' }) === day;
                  const isClosed = hours.toLowerCase() === 'closed';
                  
                  return (
                    <div 
                      key={day} 
                      className={`flex justify-between items-center p-3 rounded-xl transition-colors ${
                        isToday ? 'bg-blue-50 border border-blue-100' : 'hover:bg-gray-50'
                      }`}
                    >
                      <span className={`font-medium ${isToday ? 'text-blue-700 font-bold' : 'text-gray-600'}`}>
                        {day}
                        {isToday && <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full">Today</span>}
                      </span>
                      <span className={`font-medium ${isClosed ? 'text-red-500' : 'text-gray-900'}`}>
                        {hours}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 italic bg-gray-50 p-4 rounded-xl border border-gray-100">Opening hours not provided.</p>
            )}

            <div className="mt-8 pt-8 border-t border-gray-100">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Additional Info</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-gray-600 font-medium">Weekend Availability</span>
                  <span className={`font-bold ${business.weekendAvailability ? 'text-green-600' : 'text-gray-400'}`}>
                    {business.weekendAvailability ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-gray-600 font-medium">Verified Profile</span>
                  <span className={`font-bold ${business.isPaid ? 'text-blue-600' : 'text-gray-400'}`}>
                    {business.isPaid ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
