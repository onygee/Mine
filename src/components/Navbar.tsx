/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Warehouse, ShoppingBag, Phone, Clock, Menu, X, ArrowRight, User } from "lucide-react";
import { STORE_METADATA } from "../data";

interface NavbarProps {
  inquiryCount: number;
  onOpenInquiryList: () => void;
  scrollToSection: (id: string) => void;
}

export default function Navbar({ inquiryCount, onOpenInquiryList, scrollToSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [storeOpenStatus, setStoreOpenStatus] = useState({ isOpenNow: false, statusText: "" });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Live Abuja Store Open/Closed Calculation (Abuja is UTC+1)
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const abujaTime = new Date(utc + 3600000); // UTC + 1 hour
      
      const day = abujaTime.getDay();
      const hour = abujaTime.getHours();
      const minute = abujaTime.getMinutes();
      const decimalTime = hour + minute / 60;

      let isOpenNow = false;
      let statusText = "Closed • Opens Mon 8am";

      if (day >= 1 && day <= 5) {
        if (decimalTime >= 8 && decimalTime < 18) {
          isOpenNow = true;
          statusText = "Open now • Closes 6pm";
        } else if (decimalTime < 8) {
          statusText = `Closed • Opens 8am`;
        } else {
          statusText = `Closed • Opens tomorrow 8am`;
        }
      } else if (day === 6) {
        if (decimalTime >= 9 && decimalTime < 17) {
          isOpenNow = true;
          statusText = "Open now • Closes 5pm";
        } else if (decimalTime < 9) {
          statusText = "Closed • Opens today 9am";
        } else {
          statusText = "Closed • Opens Mon 8am";
        }
      } else {
        statusText = "Closed • Opens Mon 8am";
      }

      setStoreOpenStatus({ isOpenNow, statusText });
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white border-b border-gray-200 shadow-md py-3.5 text-[#2D2D2D]"
          : "bg-[#FDFCFB]/90 backdrop-blur-xs border-b border-gray-150 py-5 text-[#2D2D2D]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand Name (Geometric Balance Style) */}
          <div 
            onClick={() => handleNavClick("hero")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#2A4B45] flex items-center justify-center text-white font-bold shadow-sm group-hover:bg-[#1b3531] transition-colors">
              <Warehouse className="w-5 h-5 text-[#D4A373]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tighter text-[#2A4B45] block leading-none">
                SOCIETY STORE
              </span>
              <span className="font-sans text-[9px] text-[#D4A373] tracking-[0.2em] uppercase font-bold leading-none mt-1">
                Industries Ltd
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick("hero")}
              className="font-sans text-xs font-bold uppercase tracking-wider text-[#2A4B45] hover:text-[#D4A373] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick("catalog")}
              className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#2A4B45] transition-colors cursor-pointer"
            >
              Catalog
            </button>
            <button
              onClick={() => handleNavClick("about")}
              className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#2A4B45] transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick("transit-directions")}
              className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#2A4B45] transition-colors cursor-pointer"
            >
              Location
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#2A4B45] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Action Area (Status + Call + Shopping list) */}
          <div className="hidden lg:flex items-center space-x-6">
            
            {/* Live Timing Indicator */}
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#F7F5F2] border border-gray-200">
              <span className={`relative flex h-2 w-2`}>
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${storeOpenStatus.isOpenNow ? "bg-emerald-400" : "bg-amber-400"}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${storeOpenStatus.isOpenNow ? "bg-emerald-500" : "bg-amber-500"}`}></span>
              </span>
              <span className="font-mono text-[10px] text-gray-600 leading-none">
                {storeOpenStatus.statusText}
              </span>
            </div>

            {/* Direct Call trigger */}
            <a
              href={`tel:${STORE_METADATA.phone.replace(/\s+/g, "")}`}
              className="flex items-center space-x-2 text-gray-600 hover:text-[#2A4B45] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4A373]" />
              <span className="font-mono text-sm tracking-tight font-semibold">{STORE_METADATA.phone}</span>
            </a>

            {/* Inquiry Shopping List Button */}
            <button
              onClick={onOpenInquiryList}
              className="relative flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#2A4B45] hover:bg-[#1b3531] text-white font-sans text-xs font-bold tracking-wider uppercase shadow-xs transition-all cursor-pointer pointer-events-auto"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
              <span>Inquiry List</span>
              {inquiryCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-[#D4A373] text-white rounded-full flex items-center justify-center font-mono font-bold text-[10px] animate-bounce">
                  {inquiryCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Right Bar Actions */}
          <div className="flex items-center md:hidden space-x-3">
            <button
              onClick={onOpenInquiryList}
              className="relative p-2.5 rounded-xl bg-gray-100 text-[#2A4B45] border border-gray-200"
            >
              <ShoppingBag className="w-5 h-5" />
              {inquiryCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-[#D4A373] text-white rounded-full flex items-center justify-center font-mono font-bold text-[9px]">
                  {inquiryCount}
                </span>
              )}
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-[#2A4B45]/10 text-[#2A4B45] border border-[#2A4B45]/20 hover:bg-[#2A4B45]/20 transition-all cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bg-white border-b border-gray-200 shadow-2xl py-6 px-5 transition-all z-40 text-[#2D2D2D]">
          <div className="space-y-4 flex flex-col">
            <div className="pb-3 border-b border-gray-100">
              <div className="flex items-center space-x-2 mb-1">
                <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
                <span className="font-sans text-xs text-gray-400 font-bold uppercase tracking-wider">Business Timing</span>
              </div>
              <p className="font-mono text-xs text-gray-600">
                Mon-Fri: {STORE_METADATA.hours.weekdays} | Sat: {STORE_METADATA.hours.saturday}
              </p>
            </div>

            <button
              onClick={() => handleNavClick("catalog")}
              className="flex items-center justify-between py-2 text-left font-sans font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#2A4B45]"
            >
              <span>Catalog Catalog</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={() => handleNavClick("about")}
              className="flex items-center justify-between py-2 text-left font-sans font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#2A4B45]"
            >
              <span>About Us</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={() => handleNavClick("transit-directions")}
              className="flex items-center justify-between py-2 text-left font-sans font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#2A4B45]"
            >
              <span>Location Map</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className="flex items-center justify-between py-2 text-left font-sans font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#2A4B45]"
            >
              <span>Contact & Inquiry Form</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>

            <div className="pt-4 flex flex-col space-y-3">
              <a
                href={`tel:${STORE_METADATA.phone.replace(/\s+/g, "")}`}
                className="flex items-center space-x-3 py-3 px-4 rounded-xl bg-[#2A4B45] text-white hover:bg-[#1b3531] justify-center font-mono text-sm tracking-tight font-bold"
              >
                <Phone className="w-4 h-4 text-[#D4A373]" />
                <span>Call {STORE_METADATA.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
