/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ChevronRight, Phone, MapPin, BadgeCheck, Compass } from "lucide-react";
import { STORE_METADATA } from "../data";
import heroBg from "../assets/images/society_store_hero_1780263001223.png";

interface HeroProps {
  onExploreProducts: () => void;
  onNavigateToDirections: () => void;
}

export default function Hero({ onExploreProducts, onNavigateToDirections }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#FDFCFB] pt-24 pb-16 border-b border-gray-200">
      
      {/* Background Graphic Watermarks / Scenic Ambient */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[45%] z-0 opacity-15 lg:opacity-35 pointer-events-none">
        <img
          src={heroBg}
          alt="Society Store Depot"
          className="w-full h-full object-cover object-center select-none"
          referrerPolicy="no-referrer"
        />
        {/* Soft linear gradient to blend image into the off-white canvas */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDFCFB] via-[#FDFCFB]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCFB] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-[#2D2D2D] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Main Strategic Text Layout */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Design Pill - Geometric Clean Alignment */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2.5 px-3 py-1 bg-[#2A4B45]/5 border border-[#2A4B45]/15 text-[#2A4B45] rounded-full"
            >
              <BadgeCheck className="w-4 h-4 text-[#D4A373]" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest">
                Official Zuba-Gwagwalada Depot
              </span>
            </motion.div>

            {/* Typography Master Section */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#2A4B45] leading-none"
              >
                SOCIETY STORE <br />
                <span className="text-[#D4A373] text-3xl sm:text-4xl lg:text-5.5xl font-extrabold block mt-2">
                  INDUSTRIES LIMITED
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-sans text-base sm:text-lg text-gray-550 max-w-xl font-light leading-relaxed"
              >
                Providing Abuja’s growing construction projects, agricultural developments, and local households with premium materials at verified factory-direct rates.
              </motion.p>
            </div>

            {/* Quick Context Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl"
            >
              <div className="p-4 rounded-xl bg-[#F7F5F2] border border-gray-200 flex items-start space-x-3 shadow-xs">
                <MapPin className="w-5 h-5 text-[#2A4B45] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-xs text-[#2A4B45] uppercase tracking-wider">Depot Address</h3>
                  <p className="font-sans text-xs text-gray-500 mt-1 leading-normal">
                    Km No. 7, Zuba - Gwagwalada Express Way, Abuja
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F5F2] border border-gray-200 flex items-start space-x-3 shadow-xs">
                <Phone className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-xs text-[#2A4B45] uppercase tracking-wider">Direct Dial Order</h3>
                  <p className="font-mono text-xs text-gray-500 mt-1 leading-normal">
                    {STORE_METADATA.phone}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={onExploreProducts}
                className="px-8 py-3.5 rounded-full bg-[#2A4B45] font-sans text-xs font-bold uppercase tracking-widest text-white hover:bg-[#1b3531] transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer pointer-events-auto"
              >
                <span>Browse Stock Catalog</span>
                <ChevronRight className="w-4 h-4 text-[#D4A373]" />
              </button>

              <button
                onClick={onNavigateToDirections}
                className="px-8 py-3.5 rounded-full bg-[#F7F5F2] hover:bg-gray-200 border border-gray-200 font-sans text-xs font-bold uppercase tracking-widest text-[#2A4B45] transition-all flex items-center justify-center space-x-2 cursor-pointer pointer-events-auto"
              >
                <Compass className="w-4 h-4 text-[#D4A373]" />
                <span>Find On Location Map</span>
              </button>
            </motion.div>
          </div>

          {/* Right Geometric Column Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex items-center"
          >
            <div className="w-full bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between">
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-black tracking-widest text-[#D4A373]">
                    Why Buy Local Depot?
                  </span>
                  <h2 className="font-display font-bold text-xl text-[#2A4B45] mt-1 tracking-tight">
                    Pure Standards, Balanced Rates
                  </h2>
                </div>

                <div className="space-y-5">
                  {[
                    {
                      label: "Wholesale Delivery Logistics",
                      body: "Direct access off the primary highway with spacious turnarounds supporting 30-ton construction trailers."
                    },
                    {
                      label: "Dangote & Coleman Certified",
                      body: "100% genuine industrial specifications with rigorous state standard verification checks before dispatch."
                    },
                    {
                      label: "Honest Community Partnerships",
                      body: "Fair, transparent estimates tailored exactly to your building project or local retail retail outlet."
                    }
                  ].map((val, idx) => (
                    <div key={idx} className="flex space-x-3.5 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4A373] mt-2 shrink-0" />
                      <div>
                        <h4 className="font-display font-bold text-xs text-[#2A4B45] uppercase tracking-wider">{val.label}</h4>
                        <p className="font-sans text-xs text-gray-500 mt-1 leading-relaxed">{val.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between text-[10px] font-mono text-gray-400">
                <span>VERIFICATION: UNIFIED REGISTERED</span>
                <span>STATE SECURITY ALLIANCE</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
