/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import AboutUs from "./components/AboutUs";
import InteractiveMap from "./components/InteractiveMap";
import InquiryList from "./components/InquiryList";
import { Product, InquiryItem, ContactInquiry } from "./types";
import { STORE_METADATA } from "./data";
import { Send, Phone, Mail, Clock, MapPin, CheckCircle, Trash2, ClipboardList, Package, ArrowRight, ShieldAlert, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([]);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  
  // History of submitted quotes in local state
  const [submittedQuotes, setSubmittedQuotes] = useState<ContactInquiry[]>([]);
  
  // The interactive contact form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Bulk Wholesale Bid Quote Request",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  // Initialize and load state from localStorage on load
  useEffect(() => {
    try {
      const savedInquiry = localStorage.getItem("society_store_inquiry");
      if (savedInquiry) {
        setInquiryItems(JSON.parse(savedInquiry));
      }
      const savedQuotes = localStorage.getItem("society_store_quotes");
      if (savedQuotes) {
        setSubmittedQuotes(JSON.parse(savedQuotes));
      }
    } catch (e) {
      console.error("Error reading localStorage", e);
    }
  }, []);

  // Save Cart to local Storage
  const saveInquiryToLocalStorage = (updatedItems: InquiryItem[]) => {
    setInquiryItems(updatedItems);
    try {
      localStorage.setItem("society_store_inquiry", JSON.stringify(updatedItems));
    } catch (e) {
      console.error("Error writing localStorage", e);
    }
  };

  // Add Item to cart
  const handleAddToInquiry = (product: Product, quantity = 1) => {
    const existing = inquiryItems.find((item) => item.product.id === product.id);
    if (existing) {
      const updated = inquiryItems.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      );
      saveInquiryToLocalStorage(updated);
    } else {
      const updated = [...inquiryItems, { product, quantity }];
      saveInquiryToLocalStorage(updated);
    }
  };

  // Remove single Item from cart
  const handleRemoveFromInquiry = (productId: string) => {
    const updated = inquiryItems.filter((item) => item.product.id !== productId);
    saveInquiryToLocalStorage(updated);
  };

  // Adjust Quantity
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromInquiry(productId);
    } else {
      const updated = inquiryItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      saveInquiryToLocalStorage(updated);
    }
  };

  // Clear Inquiry
  const handleClearList = () => {
    saveInquiryToLocalStorage([]);
  };

  // Auto-build Inquiry text into the Contact Form Message box
  const handleTransferToContact = () => {
    if (inquiryItems.length === 0) return;

    let preFilledMessage = `Hello, I would like to request a bulk wholesale quotation for the following items:\n\n`;
    inquiryItems.forEach((item, index) => {
      preFilledMessage += `- ${item.product.name} (Qty: ${item.quantity} ${item.product.unit === "Unit" ? "pcs" : item.product.unit})\n`;
    });
    preFilledMessage += `\nPlease calculate any highway logistics discount or promotional offers for delivery to FCT Abuja region.`;

    setFormData((prev) => ({
      ...prev,
      message: preFilledMessage,
      subject: `Quote Request for ${inquiryItems.length} Materials`
    }));

    // Auto scroll down to the contact section
    setTimeout(() => {
      scrollToSection("contact");
    }, 150);
  };

  // Handle Form Submission
  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in at least your Name and Abuja Phone Number.");
      return;
    }

    setIsSubmitting(true);

    // Simulate 1.2s dispatch delay
    setTimeout(() => {
      const newQuote: ContactInquiry = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        items: [...inquiryItems]
      };

      const updatedHistory = [newQuote, ...submittedQuotes];
      setSubmittedQuotes(updatedHistory);
      try {
        localStorage.setItem("society_store_quotes", JSON.stringify(updatedHistory));
      } catch (err) {
        console.error(err);
      }

      setSubmitSuccess(formData.name);
      setIsSubmitting(false);

      // Reset Form fields & clear active inquiry items
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Bulk Wholesale Bid Quote Request",
        message: ""
      });
      saveInquiryToLocalStorage([]);
    }, 1200);
  };

  const handleDeleteSavedQuote = (index: number) => {
    const updated = submittedQuotes.filter((_, idx) => idx !== index);
    setSubmittedQuotes(updated);
    try {
      localStorage.setItem("society_store_quotes", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Formatting currency (NGN)
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-[#FDFCFB] min-h-screen text-[#2D2D2D] antialiased selection:bg-[#D4A373]/30 tracking-tight">
      
      {/* Immersive Navbar Component */}
      <Navbar
        inquiryCount={inquiryItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenInquiryList={() => setIsInquiryOpen(true)}
        scrollToSection={scrollToSection}
      />

      {/* Hero Header Section */}
      <Hero
        onExploreProducts={() => scrollToSection("catalog")}
        onNavigateToDirections={() => scrollToSection("transit-directions")}
      />

      {/* Product Catalog Supply List */}
      <Catalog
        inquiryItems={inquiryItems}
        onAddToInquiry={handleAddToInquiry}
        onRemoveFromInquiry={handleRemoveFromInquiry}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {/* Beautiful Redesigned 'About Us' Page Section */}
      <AboutUs />

      {/* Interactive Map & Direct Highway Directions */}
      <InteractiveMap />

      {/* Section: Dynamic Quote Builder & Location Contact Form */}
      <section id="contact" className="py-24 bg-[#F7F5F2] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Traditional Depot Address Card Grid */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
              <div className="space-y-6">
                <span className="text-xs uppercase font-black tracking-[0.2em] text-[#D4A373] block">
                  Connect & Estimate
                </span>
                <h3 className="font-display font-black text-3xl sm:text-4xl text-[#2A4B45] leading-none">
                  Request Official Volume Quote
                </h3>
                <p className="font-sans text-xs sm:text-sm text-gray-550 leading-relaxed font-light">
                  Have a custom building specification, agricultural purchase request, or bulk business order? Fill out our Abuja dispatch questionnaire.
                </p>
              </div>

              {/* Grid lists of location points */}
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-start space-x-3 shadow-xs">
                  <MapPin className="w-5 h-5 text-[#2A4B45] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-medium text-xs uppercase tracking-wider text-gray-400">Physical Address</h4>
                    <span className="font-sans text-xs text-gray-600 mt-1 block">
                      {STORE_METADATA.address}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-start space-x-3 shadow-xs">
                  <Phone className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-medium text-xs uppercase tracking-wider text-gray-400">Direct Telephone Desk</h4>
                    <span className="font-mono text-xs text-gray-600 mt-1 block font-bold">
                      {STORE_METADATA.phone}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-start space-x-3 shadow-xs">
                  <Mail className="w-5 h-5 text-[#2A4B45] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-medium text-xs uppercase tracking-wider text-gray-400">Operations Email</h4>
                    <span className="font-sans text-xs text-gray-600 mt-1 block">
                      {STORE_METADATA.email}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Hours Box in sidebar */}
              <div className="p-5 rounded-2xl bg-[#2A4B45] text-white">
                <div className="flex items-center space-x-2.5 pb-3 border-b border-white/10 mb-3 text-[#D4A373]">
                  <Clock className="w-4 h-4" />
                  <span className="font-sans text-xs uppercase font-bold tracking-widest">Office Open Hours</span>
                </div>
                <div className="space-y-1.5 font-sans text-xs font-light">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>{STORE_METADATA.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>{STORE_METADATA.hours.saturday}</span>
                  </div>
                  <div className="flex justify-between text-yellow-500 font-bold">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Complete Quote Intake Form */}
            <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-lg flex flex-col justify-between text-left">
              
              <form onSubmit={handleSubmitInquiry} className="space-y-6">
                <div>
                  <h4 className="font-display font-extrabold text-xl text-[#2A4B45] tracking-tight">
                    Abuja Depot Inquiry Intake
                  </h4>
                  <p className="font-sans text-xs text-gray-400 font-light mt-1">
                    Standard dispatches are calculated and confirmed via calls within 24 hours.
                  </p>
                </div>

                {/* Attached Inquiry items notice panel */}
                {inquiryItems.length > 0 ? (
                  <div className="p-4 bg-[#2A4B45]/5 hover:bg-[#2A4B45]/10 rounded-xl border border-[#2A4B45]/20 flex items-center justify-between transition-colors">
                    <div className="flex items-center space-x-2.5">
                      <ClipboardList className="w-4.5 h-4.5 text-[#D4A373]" />
                      <div>
                        <span className="font-display font-bold text-xs text-[#2A4B45] block">
                          {inquiryItems.length} Cart Products Compiled
                        </span>
                        <p className="font-sans text-[10px] text-gray-500 mt-0.5">
                          Quote total: {formatNaira(inquiryItems.reduce((acc, x) => acc + x.product.price * x.quantity, 0))}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        handleTransferToContact();
                      }}
                      className="py-1 px-2 text-[10px] uppercase font-black tracking-wider text-white bg-[#2A4B45] hover:bg-[#1b3531] rounded-lg cursor-pointer"
                    >
                      Pre-Fill Msg Box
                    </button>
                  </div>
                ) : (
                  <div className="p-3 bg-white hover:bg-gray-50 text-gray-400 text-[11px] rounded-lg border border-gray-200 flex items-center justify-center space-x-2">
                    <Package className="w-3.5 h-3.5 text-[#D4A373]" />
                    <span>No active inquiry list. Write messages directly or add materials above.</span>
                  </div>
                )}

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block font-sans">
                      Your Name / Enterprise *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g., Aliyu Danladi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#2A4B45] focus:outline-none text-xs font-sans text-[#2D2D2D] bg-[#F7F5F2]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block font-sans">
                      Abuja Phone Line *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g., 0811 042 2340"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#2A4B45] focus:outline-none text-xs font-sans text-[#2D2D2D] bg-[#F7F5F2]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block font-sans">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="aliyu@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#2A4B45] focus:outline-none text-xs font-sans text-[#2D2D2D] bg-[#F7F5F2]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block font-sans">
                      Inquiry Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Special Rate Negotiation"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#2A4B45] focus:outline-none text-xs font-sans text-[#2D2D2D] bg-[#F7F5F2]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block font-sans">
                    Detailed Message & delivery directions *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Enter items, quantities, or special logistics delivery location details near Abuja..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2A4B45] focus:outline-none text-xs font-sans text-[#2D2D2D] bg-[#F7F5F2] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-full bg-[#2A4B45] hover:bg-[#1b3531] text-white font-sans text-xs font-bold uppercase tracking-widest transition-all disabled:opacity-40 flex items-center justify-center space-x-2 shadow-md cursor-pointer pointer-events-auto"
                >
                  <Send className="w-4 h-4 text-[#D4A373]" />
                  <span>{isSubmitting ? "Dispatching to Manager..." : "Submit Quote Inquiry"}</span>
                </button>
              </form>

              {/* Inline Success Banner Card */}
              {submitSuccess && (
                <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-150 text-emerald-800 flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-semibold text-xs uppercase tracking-wider">Quote Request Submitted successfully!</h4>
                    <p className="font-sans text-xs text-gray-500 mt-1 leading-normal">
                      Thank you, <strong className="text-gray-800">{submitSuccess}</strong>. Your requested wholesale stock selection has been securely routed to Alhaji Ibrahim Zaki. We will dial your Abuja line shortly to calculate the best highway discounts.
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Sub-Section: Submitted Quotes Ledger History */}
          {submittedQuotes.length > 0 && (
            <div className="mt-16 pt-12 border-t border-gray-200 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4A373]">
                    Your Storage Logs
                  </span>
                  <h4 className="font-display font-bold text-xl text-[#2A4B45]">
                    Recent Submitted Quotes ({submittedQuotes.length})
                  </h4>
                </div>
                <button
                  onClick={() => {
                    if (confirm("Clear local quote history? This won't affect sent quotes on the server.")) {
                      setSubmittedQuotes([]);
                      localStorage.removeItem("society_store_quotes");
                    }
                  }}
                  className="mt-2 sm:mt-0 font-sans text-xs text-gray-400 hover:text-red-500 flex items-center space-x-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Local Logs</span>
                </button>
              </div>

              {/* History Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {submittedQuotes.map((quote, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs relative">
                    <button
                      onClick={() => handleDeleteSavedQuote(idx)}
                      className="absolute top-4 right-4 p-1.5 text-gray-300 hover:text-red-500 transition-colors"
                      title="Delete log"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    <span className="font-mono text-[9px] text-gray-400 block mb-2">Quote Reference: #SST{(202610 + idx)}</span>
                    <h5 className="font-display font-bold text-sm text-[#2A4B45] truncate">{quote.subject || "Material Quote"}</h5>
                    
                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs font-sans text-gray-500 pb-3 border-b border-gray-100">
                      <div>
                        <span className="text-[9px] text-[#D4A373] uppercase font-bold block">Contact Person</span>
                        <span className="text-gray-800 leading-none">{quote.name}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-[#D4A373] uppercase font-bold block">Phone Registered</span>
                        <span className="text-gray-800 font-mono leading-none">{quote.phone}</span>
                      </div>
                    </div>

                    {/* Attached list items preview */}
                    {quote.items && quote.items.length > 0 && (
                      <div className="mt-3 space-y-1">
                        <span className="text-[9px] text-gray-400 uppercase font-bold block">Items Requested</span>
                        <div className="space-y-1 max-h-24 overflow-y-auto">
                          {quote.items.map((it, k) => (
                            <div key={k} className="flex justify-between text-xs font-sans text-gray-600 bg-gray-50 px-2 py-1 rounded">
                              <span className="truncate max-w-[200px]">{it.product.name}</span>
                              <strong className="text-gray-800 bg-white border border-gray-100 px-1 rounded">Qty {it.quantity}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="font-sans text-[11px] text-gray-400 italic mt-3 leading-normal border-t border-gray-100 pt-2 line-clamp-2">
                      "{quote.message}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Floating Inquiry Cartesian Shopping Drawer Overlay */}
      <InquiryList
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        items={inquiryItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromInquiry}
        onClearList={handleClearList}
        onTransferToContact={handleTransferToContact}
      />

      {/* Footer Area - Sleek spruce green background with high-contrast elements */}
      <footer className="bg-[#2A4B45] text-white/90 pt-16 pb-12 overflow-hidden relative border-t border-white/5">
        <div className="absolute inset-x-0 bottom-0 h-1 bg-[#D4A373]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10 items-start">
            
            <div className="md:col-span-5 space-y-4">
              <span className="font-display font-black text-2xl tracking-tighter text-white block">
                SOCIETY STORE
              </span>
              <p className="font-sans text-xs text-white/70 max-w-sm leading-relaxed font-light">
                Premium multi-division industrial warehouse supplying iron rods, solar, concrete mixtures, and bulk goods to the Federal Capital Territory. Built on integrity, quality, and balanced pricing.
              </p>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h5 className="font-display text-xs uppercase tracking-widest text-[#D4A373] font-bold">Depot Location</h5>
              <div className="flex items-start space-x-2 text-xs text-white/80 font-light leading-normal">
                <MapPin className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <span>{STORE_METADATA.address}</span>
              </div>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h5 className="font-display text-xs uppercase tracking-widest text-[#D4A373] font-bold">Manager Gate Hotline</h5>
              <div className="space-y-2">
                <a 
                  href={`tel:${STORE_METADATA.phone.replace(/\s+/g, "")}`}
                  className="flex items-center space-x-2 text-white hover:text-[#D4A373] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4A373]" />
                  <span className="font-mono text-sm tracking-tight font-semibold">{STORE_METADATA.phone}</span>
                </a>
                <div className="flex items-center space-x-2 text-xs text-white/50">
                  <Mail className="w-4 h-4" />
                  <span>{STORE_METADATA.email}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/50 font-mono">
            <span>© {new Date().getFullYear()} Society Store, Industries Limited. FCT Registered License.</span>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <a href="#catalog" className="hover:text-[#D4A373] transition-colors">STOCK CATALOG</a>
              <span>•</span>
              <a href="#about" className="hover:text-[#D4A373] transition-colors">ABOUT US</a>
              <span>•</span>
              <a href="#transit-directions" className="hover:text-[#D4A373] transition-colors">LOCATION MAP</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
