/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, Construction, Wrench, ShoppingBag, Zap,
  CheckCircle, Info, Plus, Minus, Tag, Eye, X
} from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../data";
import { Product, InquiryItem } from "../types";

interface CatalogProps {
  inquiryItems: InquiryItem[];
  onAddToInquiry: (product: Product, quantity?: number) => void;
  onRemoveFromInquiry: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export default function Catalog({
  inquiryItems,
  onAddToInquiry,
  onRemoveFromInquiry,
  onUpdateQuantity
}: CatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Map category ID to specific Lucide Icons
  const categoryIconMap = (id: string, className = "w-5 h-5") => {
    switch (id) {
      case "building":
        return <Construction className={className} />;
      case "industrial":
        return <Wrench className={className} />;
      case "household":
        return <ShoppingBag className={className} />;
      case "electrical":
        return <Zap className={className} />;
      default:
        return <ShoppingBag className={className} />;
    }
  };

  // Filter products based on search query and category
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.specifications.some((spec) => spec.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const getInquiryQuantity = (productId: string): number => {
    const item = inquiryItems.find((p) => p.product.id === productId);
    return item ? item.quantity : 0;
  };

  // Standard NGN Currency Formatter
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <section id="catalog" className="py-24 bg-[#FDFCFB] text-[#2D2D2D] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title / Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs uppercase font-black tracking-[0.2em] text-[#D4A373] block">
            Warehouse Inventory Stock
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A4B45]">
            Explore Our Multi-Division Supply
          </h2>
          <p className="font-sans text-gray-500 text-sm sm:text-base font-light leading-relaxed">
            Search active stock at our Abuja highway hub. Add materials or equipment to your Shopping Inquiry List, then submit to receive a specialized volume-discount quote directly from our manager.
          </p>
        </div>

        {/* Filter & Search Bar Layout */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            
            {/* Search Input Box */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Dangote cement, solar panels, wires..."
                className="w-full pl-11 pr-4 py-3 bg-[#F7F5F2] border border-gray-200 focus:border-[#2A4B45] focus:ring-1 focus:ring-[#2A4B45] rounded-xl font-sans text-sm text-[#2D2D2D] placeholder-gray-400 outline-none transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 pointer-events-auto"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Helper Badge */}
            <div className="text-xs font-sans text-gray-500 flex items-center space-x-2 bg-[#F7F5F2] border border-gray-200 rounded-lg py-1.5 px-3 self-start md:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373]"></span>
              <span>Showing {filteredProducts.length} certified items</span>
            </div>
          </div>

          {/* Categories Tab Layout */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border shrink-0 cursor-pointer pointer-events-auto ${
                selectedCategory === "all"
                  ? "bg-[#2A4B45] border-[#2A4B45] text-white shadow-xs"
                  : "bg-white border-gray-200 text-gray-500 hover:text-[#2A4B45] hover:border-gray-300"
              }`}
            >
              All Divisions
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border flex items-center space-x-2 shrink-0 cursor-pointer pointer-events-auto ${
                  selectedCategory === category.id
                    ? "bg-[#2A4B45] border-[#2A4B45] text-white shadow-xs"
                    : "bg-white border-gray-200 text-gray-500 hover:text-[#2A4B45] hover:border-gray-300"
                }`}
              >
                {categoryIconMap(category.id, "w-4 h-4 text-[#D4A373]")}
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Interactive Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map((product) => {
                const qty = getInquiryQuantity(product.id);
                return (
                  <motion.div
                    key={product.id}
                    layoutId={`product-${product.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:border-[#D4A373] transition-all shadow-xs hover:shadow-md duration-300 text-left"
                  >
                    {/* Card Thumbnail Area */}
                    <div className="relative aspect-video w-full overflow-hidden bg-[#F7F5F2] border-b border-gray-150 shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500 opacity-90"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Dynamic In stock status indicator overlay */}
                      <span className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[9px] uppercase font-bold tracking-wider border ${
                        product.inStock 
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                          : "bg-amber-50 border-amber-200 text-amber-700"
                      }`}>
                        {product.inStock ? "Currently In Stock" : "Restocking"}
                      </span>

                      {/* Division Badge */}
                      <span className="absolute bottom-3 left-3 flex items-center space-x-1 py-0.5 px-2 rounded-md bg-white border border-gray-200 text-[9px] font-bold text-[#2A4B45] uppercase tracking-wider shadow-xs">
                        {categoryIconMap(product.category, "w-3 h-3 text-[#D4A373]")}
                        <span>{product.category} Division</span>
                      </span>
                    </div>

                    {/* Card Body and Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-sm sm:text-base text-[#2A4B45] group-hover:text-[#D4A373] transition-colors line-clamp-2 leading-snug">
                          {product.name}
                        </h3>
                        <p className="font-sans text-xs text-gray-500 leading-relaxed font-light line-clamp-2">
                          {product.description}
                        </p>
                      </div>

                      {/* Pricing & Units Display */}
                      <div className="pt-3 border-t border-gray-100 flex items-baseline justify-between shrink-0">
                        <div>
                          <span className="text-[9px] uppercase font-bold tracking-widest text-[#D4A373] block mb-0.5">
                            Depot Rate
                          </span>
                          <span className="font-mono text-base font-extrabold text-[#2D2D2D] tracking-tight">
                            {formatNaira(product.price)}
                          </span>
                          <span className="font-sans text-[11px] text-gray-500 ml-1">
                            / {product.unit}
                          </span>
                        </div>
                        {product.bulkDiscount && (
                          <div className="flex items-center space-x-1 text-[#D4A373]" title={product.bulkDiscount}>
                            <Tag className="w-3.5 h-3.5" />
                            <span className="font-sans text-[9px] font-bold uppercase tracking-wider">Bulk Deal</span>
                          </div>
                        )}
                      </div>

                      {/* Add/Remove Action Controls */}
                      <div className="pt-2 flex items-center gap-2 mt-auto shrink-0">
                        
                        {/* Info trigger modal */}
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="p-2.5 rounded-lg bg-[#F7F5F2] border border-gray-200 text-gray-500 hover:text-[#2A4B45] hover:bg-gray-100 transition-colors cursor-pointer"
                          title="View Technical Specs"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Shopping List Trigger */}
                        {qty > 0 ? (
                          <div className="flex-1 flex items-center justify-between py-1.5 px-3.5 bg-gray-50 border border-gray-250 rounded-lg">
                            <button
                              onClick={() => onUpdateQuantity(product.id, qty - 1)}
                              className="text-gray-500 hover:text-black cursor-pointer p-0.5"
                            >
                              <Minus className="w-3.5 h-3.5 font-bold" />
                            </button>
                            <span className="font-mono text-xs font-bold text-[#2A4B45]">{qty}</span>
                            <button
                              onClick={() => onUpdateQuantity(product.id, qty + 1)}
                              className="text-gray-500 hover:text-black cursor-pointer p-0.5"
                              disabled={!product.inStock}
                            >
                              <Plus className="w-3.5 h-3.5 font-bold disabled:opacity-20" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => onAddToInquiry(product)}
                            className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-[#2A4B45] hover:bg-[#1b3531] disabled:opacity-40 text-white font-sans text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer pointer-events-auto"
                            disabled={!product.inStock}
                          >
                            <Plus className="w-4 h-4 text-[#D4A373]" />
                            <span>Add to inquiry</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white rounded-2xl border border-gray-200 p-6 flex flex-col items-center justify-center space-y-4 shadow-xs"
            >
              <div className="p-4 rounded-full bg-gray-50 border border-gray-150 text-[#D4A373]">
                <Info className="w-8 h-8" />
              </div>
              <h3 className="font-display font-medium text-lg text-[#2A4B45]">No matches found</h3>
              <p className="font-sans text-xs text-gray-400 max-w-sm leading-relaxed">
                Try writing another search key or choose a different stock division pill.
              </p>
              <button
                onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
                className="px-5 py-2 rounded-full bg-[#2A4B45] text-white hover:bg-[#1b3531] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Clear Search & Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Catalog Details Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs"
              />

              {/* Modal Card Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="relative w-full max-w-2xl bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden text-left z-10 flex flex-col max-h-[90vh]"
              >
                {/* Header Close button */}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-500 hover:text-black transition-colors cursor-pointer z-10"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Main Content scroll window */}
                <div className="overflow-y-auto p-6 md:p-8 space-y-6">
                  {/* Thumbnail & Title display */}
                  <div className="flex flex-col sm:flex-row gap-6">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full sm:w-44 h-28 object-cover rounded-xl bg-gray-100 border border-gray-200 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="font-sans text-[10px] font-bold text-[#D4A373] uppercase tracking-widest flex items-center space-x-1.5">
                        {categoryIconMap(selectedProduct.category, "w-3.5 h-3.5")}
                        <span>{selectedProduct.category} Division</span>
                      </span>
                      <h3 className="font-display font-bold text-xl text-[#2A4B45] mt-1.5 leading-snug">
                        {selectedProduct.name}
                      </h3>
                      <div className="mt-3 flex items-baseline">
                        <span className="font-mono text-xl font-black text-[#2D2D2D]">
                          {formatNaira(selectedProduct.price)}
                        </span>
                        <span className="font-sans text-xs text-gray-500 ml-1">
                          / {selectedProduct.unit}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Details, stock & specs columns */}
                  <div className="space-y-4">
                    <h4 className="font-sans font-bold text-[10px] uppercase tracking-widest text-[#D4A373]">
                      Product Specifications
                    </h4>
                    <p className="font-sans text-sm text-gray-650 leading-relaxed font-light">
                      {selectedProduct.description}
                    </p>
                  </div>

                  {/* Specifications Section */}
                  <div className="space-y-3 pt-3 border-t border-gray-150">
                    <h4 className="font-sans font-bold text-[10px] uppercase tracking-widest text-gray-400">
                      Technical Specifications & Parameters
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProduct.specifications.map((spec, index) => (
                        <li key={index} className="flex items-start space-x-2 text-gray-700">
                          <CheckCircle className="w-4 h-4 text-[#2A4B45] shrink-0 mt-0.5" />
                          <span className="font-sans text-xs sm:text-sm font-light leading-normal">{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Wholesale / Bulk discounts alerts */}
                  {selectedProduct.bulkDiscount && (
                    <div className="p-4 rounded-xl bg-orange-50 border border-orange-100 text-orange-850 flex items-start space-x-3">
                      <Tag className="w-5 h-5 shrink-0 mt-0.5 text-orange-600" />
                      <div>
                        <h4 className="font-display font-bold text-xs">Special Logistics Highway Estimate</h4>
                        <p className="font-sans text-xs text-gray-600 mt-1 leading-relaxed">
                          {selectedProduct.bulkDiscount}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="p-5 bg-gray-50 border-t border-gray-150 flex items-center justify-between shrink-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-sans text-xs text-gray-500">Availability:</span>
                    <span className={`inline-flex items-center space-x-1 py-0.5 px-2 rounded font-sans text-[10px] font-bold uppercase tracking-wider ${selectedProduct.inStock ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-orange-50 text-orange-700 border border-orange-100"}`}>
                      {selectedProduct.inStock ? "In Stock" : "Restocking"}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3">
                    {getInquiryQuantity(selectedProduct.id) > 0 ? (
                      <div className="flex items-center space-x-3 py-1.5 px-3 bg-white border border-gray-200 rounded-lg">
                        <button
                          onClick={() => onUpdateQuantity(selectedProduct.id, getInquiryQuantity(selectedProduct.id) - 1)}
                          className="p-1 text-gray-400 hover:text-[#2D2D2D] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-sm font-bold text-[#2A4B45]">{getInquiryQuantity(selectedProduct.id)}</span>
                        <button
                          onClick={() => onUpdateQuantity(selectedProduct.id, getInquiryQuantity(selectedProduct.id) + 1)}
                          className="p-1 text-gray-400 hover:text-[#2D2D2D] cursor-pointer"
                          disabled={!selectedProduct.inStock}
                        >
                          <Plus className="w-3.5 h-3.5 disabled:opacity-20" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          onAddToInquiry(selectedProduct);
                          setSelectedProduct(null);
                        }}
                        className="px-6 py-2.5 rounded-full bg-[#2A4B45] hover:bg-[#1b3531] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        disabled={!selectedProduct.inStock}
                      >
                        Add to inquiry
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        
      </div>
    </section>
  );
}
