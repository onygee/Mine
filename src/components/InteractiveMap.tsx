/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Navigation, Car, Info, Phone, Compass, CheckCircle } from "lucide-react";
import { STORE_METADATA, TRANSIT_ROUTES } from "../data";

export default function InteractiveMap() {
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);

  return (
    <section id="transit-directions" className="py-24 bg-[#FDFCFB] text-[#2D2D2D] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Division */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs uppercase font-black tracking-[0.2em] text-[#D4A373] block">
            Highway Depot Location
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#2A4B45]">
            Find Us on Zuba Express Way
          </h2>
          <p className="font-sans text-gray-500 text-sm sm:text-base font-light leading-relaxed">
            Conveniently positioned on Km 7, Zuba - Gwagwalada Highway at Anagada for rapid double-lane vehicle dispatches, secure bulk truck turning, and customer pick-ups.
          </p>
        </div>

        {/* Master Grid: Map on Left, Route Guides on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Map Box Inside Card */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-md relative h-[420px] lg:h-[480px] w-full overflow-hidden flex flex-col">
              
              {/* Map Title Bar */}
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-gray-150 shrink-0">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2A4B45]/10 flex items-center justify-center text-[#2A4B45]">
                    <Compass className="w-4 h-4 text-[#D4A373]" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-display font-bold text-sm text-[#2A4B45] leading-none">Abuja Depot Live Location</h3>
                    <p className="font-sans text-[10px] text-gray-400 mt-1">Anagada Region, Federal Capital Territory</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-[#F7F5F2] border border-gray-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="font-mono text-[10px] text-gray-500">Logistics Node Active</span>
                </div>
              </div>

              {/* Map Canvas Frame */}
              <div className="flex-1 rounded-xl bg-[#F7F5F2] border border-gray-200 overflow-hidden relative shadow-inner">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=7.1102%2C9.0321%2C7.1683%2C9.0889&amp;layer=mapnik&amp;marker=9.0601%2C7.1398"
                  style={{ border: 0, opacity: 0.9, filter: "contrast(100%) brightness(100%)" }}
                  title="Society Store OpenStreetMap Location map"
                />
                
                {/* Floating Navigation Card Over Map */}
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/95 backdrop-blur-md border border-gray-200 rounded-xl flex items-center justify-between shadow-md">
                  <div className="flex items-center space-x-3 text-left">
                    <div className="p-2 rounded-lg bg-[#2A4B45] text-white">
                      <MapPin className="w-4.5 h-4.5 text-[#D4A373]" />
                    </div>
                    <div>
                      <span className="font-display font-bold text-xs text-[#2A4B45] block">Km No. 7 Zuba Highway</span>
                      <span className="font-sans text-[10px] text-gray-400 font-light">Anagada, FCT, Abuja, Nigeria</span>
                    </div>
                  </div>
                  
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Km+7,+Zuba+-+Gwagwalada+Express+Way,+Anagada,+Abuja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 px-3 rounded-xl bg-[#2A4B45] hover:bg-[#1b3531] font-sans text-[10px] font-bold text-white transition-colors flex items-center space-x-1"
                  >
                    <Navigation className="w-3 h-3 text-[#D4A373]" />
                    <span>Open in GMaps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Address Info Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div className="p-4 rounded-xl bg-[#F7F5F2] border border-gray-200 flex items-start space-x-3 shadow-xs">
                <div className="p-2 rounded-lg bg-white border border-gray-200 text-[#2A4B45] shrink-0">
                  <MapPin className="w-4 h-4 text-[#D4A373]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-[#2A4B45] uppercase tracking-wider">Official Depot Address</h4>
                  <p className="font-sans text-xs text-gray-500 mt-1 leading-normal font-light">
                    {STORE_METADATA.address}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F5F2] border border-gray-200 flex items-start space-x-3 shadow-xs">
                <div className="p-2 rounded-lg bg-white border border-gray-200 text-[#D4A373] shrink-0">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-[#2A4B45] uppercase tracking-wider">Heavy Cargo Transit</h4>
                  <p className="font-sans text-xs text-gray-500 mt-1 leading-normal font-light">
                    Our loading yard can accommodate 10 to 40-tonne commercial trailers for bulk logistics.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Driver Route Guides */}
          <div className="lg:col-span-5 bg-[#F7F5F2] border border-gray-200 rounded-2xl p-6 lg:p-8 flex flex-col justify-between space-y-6 shadow-xs text-left">
            <div className="space-y-6">
              <div>
                <span className="font-sans text-xs uppercase font-black tracking-[0.2em] text-[#D4A373] block">
                  Driving Route Guides
                </span>
                <h3 className="font-display font-bold text-lg text-[#2A4B45] mt-1">Select Your Origin</h3>
              </div>

              {/* Driving Route Tabs */}
              <div className="space-y-2.5">
                {TRANSIT_ROUTES.map((route, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveRouteIndex(idx)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center space-x-3 cursor-pointer ${
                      activeRouteIndex === idx
                        ? "bg-white border-[#2A4B45] text-[#2A4B45] shadow-xs"
                        : "bg-white/40 border-gray-200 text-gray-550 hover:bg-white hover:text-black"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      activeRouteIndex === idx
                        ? "bg-[#2A4B45] text-white"
                        : "bg-white text-gray-450 border border-gray-200"
                    }`}>
                      <Car className={`w-4 h-4 ${activeRouteIndex === idx ? "text-[#D4A373]" : ""}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-bold text-xs sm:text-sm">{route.origin}</h4>
                      <span className="font-sans text-[10px] text-gray-400">{route.duration} driving time</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Transit detail content panel */}
              <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRouteIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3.5 text-left"
                  >
                    <div className="flex items-center space-x-2 pb-2.5 border-b border-gray-100">
                      <Navigation className="w-4 h-4 text-[#D3A373]" />
                      <span className="font-sans text-[10px] uppercase font-black tracking-wider text-[#D4A373]">Transit Directions</span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                      {TRANSIT_ROUTES[activeRouteIndex].details}
                    </p>

                    <div className="bg-[#F7F5F2] p-3 rounded-lg border border-gray-150 flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-sans text-[10px] text-gray-500 leading-normal">
                        Look for our gold and forest-green signages on the service main lane!
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Assistance Quick Dial Call Box */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-sans text-[10px] text-gray-400 block font-light">Need driving help?</span>
                  <span className="font-display font-bold text-xs text-[#2A4B45]">Call our dispatch gate</span>
                </div>
                
                <a
                  href={`tel:${STORE_METADATA.phone.replace(/\s+/g, "")}`}
                  className="px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-[#203934] font-mono text-xs font-bold text-[#2A4B45] hover:text-white hover:bg-[#2A4B45] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>{STORE_METADATA.phone}</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
