/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, X, Trash2, Plus, Minus, ArrowRight, FileText, Copy, Check } from "lucide-react";
import { InquiryItem, Product } from "../types";

interface InquiryListProps {
  isOpen: boolean;
  onClose: () => void;
  items: InquiryItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearList: () => void;
  onTransferToContact: () => void;
}

export default function InquiryList({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearList,
  onTransferToContact
}: InquiryListProps) {
  const [copied, setCopied] = React.useState(false);

  const estimatedTotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Create a clean WhatsApp ready text invoice
  const handleCopySummary = () => {
    if (items.length === 0) return;

    let summaryText = `*SOCIETY STORE, INDUSTRIES LIMITED (ABUJA)*\n`;
    summaryText += `*Wholesale Inquiry Quote Request*\n`;
    summaryText += `-------------------------------------------\n`;
    items.forEach((item, index) => {
      summaryText += `${index + 1}. ${item.product.name}\n`;
      summaryText += `   Quantity: ${item.quantity} ${item.product.unit === "Unit" ? "pcs" : item.product.unit}\n`;
      summaryText += `   Rate: ${formatNaira(item.product.price)} each\n`;
      summaryText += `   Subtotal: ${formatNaira(item.product.price * item.quantity)}\n\n`;
    });
    summaryText += `-------------------------------------------\n`;
    summaryText += `*Estimated Depot Base Total: ${formatNaira(estimatedTotal)}*\n`;
    summaryText += `_Note: Prices are subject to highway delivery logistics & bulk volume adjustments._\n\n`;
    summaryText += `*Phone:* 0811 042 2340`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/30 backdrop-blur-xs transition-opacity"
          />

          {/* Sliding panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-white border-l border-gray-200 shadow-2xl flex flex-col h-full text-brand-dark"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-gray-150 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-primary-50 border border-primary-100 flex items-center justify-center text-brand-green">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-sm uppercase tracking-wide text-brand-green">Inquiry List</h3>
                    <p className="font-sans text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">
                      {items.length} unique items
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full bg-bg-cream border border-gray-150 text-stone-500 hover:text-stone-850 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Items List Scroll Space */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-bg-sand">
                {items.length > 0 ? (
                  items.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-4 rounded-xl bg-white border border-gray-150 flex items-start space-x-3.5 shadow-sm"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-12 object-cover rounded-lg bg-bg-cream border border-gray-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      
                      <div className="flex-1 space-y-2">
                        <div>
                          <h4 className="font-display font-bold text-xs text-brand-green block line-clamp-1">
                            {item.product.name}
                          </h4>
                          <span className="font-sans text-[11px] text-stone-500 font-medium">
                            {formatNaira(item.product.price)} / {item.product.unit}
                          </span>
                        </div>

                        {/* Quantity trigger & delete */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center space-x-2 bg-bg-cream border border-gray-200 rounded-full py-0.5 px-3">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="text-stone-400 hover:text-brand-green p-0.5 cursor-pointer"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="font-mono text-xs font-black text-brand-green w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="text-stone-400 hover:text-brand-green p-0.5 cursor-pointer"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1.5 rounded-full bg-bg-cream border border-gray-200 hover:border-orange-200 text-stone-400 hover:text-orange-600 transition-all cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                    <div className="w-16 h-16 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brand-gold shadow-sm">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-brand-green uppercase tracking-wide">Inquiry List is Empty</h4>
                      <p className="font-sans text-xs text-stone-450 max-w-xs mt-2 leading-relaxed">
                        Navigate our wholesale categories and tap "Add to Quote" to build a customized logistics inquiry list here.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer Actions */}
              {items.length > 0 && (
                <div className="p-6 bg-bg-cream border-t border-gray-200 space-y-4 shrink-0">
                  {/* Totals description */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-baseline">
                      <span className="font-sans text-xs uppercase font-bold text-stone-450 tracking-wider">Estimated Subtotal:</span>
                      <span className="font-mono text-[17px] font-black text-brand-green">{formatNaira(estimatedTotal)}</span>
                    </div>
                    <p className="font-sans text-[9px] font-bold uppercase text-brand-gold tracking-wide leading-normal">
                      * Wholesale rates vary with highway transport distance. A depot manager will call you to finalize discounts.
                    </p>
                  </div>

                  {/* Actions Column */}
                  <div className="space-y-2.5 pt-2">
                    <button
                      onClick={() => {
                        onTransferToContact();
                        onClose();
                      }}
                      className="w-full py-3.5 rounded-full bg-brand-green hover:bg-brand-green-hover font-sans text-xs font-bold uppercase tracking-widest text-stone-100 transition-all flex items-center justify-center space-x-2 shadow-sm cursor-pointer pointer-events-auto"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Compile Inquiry Data</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={handleCopySummary}
                        className="py-2.5 px-3 rounded-full bg-white border border-gray-200 font-sans text-[9px] uppercase font-black tracking-wider text-stone-600 hover:text-brand-green hover:bg-white transition-all flex items-center justify-center space-x-1.5 cursor-pointer pointer-events-auto"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-stone-400" />
                            <span>WhatsApp Draft</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={onClearList}
                        className="py-2.5 px-3 rounded-full bg-white border border-gray-200 font-sans text-[9px] uppercase font-black tracking-wider text-stone-600 hover:text-orange-600 hover:border-orange-200 transition-all flex items-center justify-center space-x-1 cursor-pointer pointer-events-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-stone-400" />
                        <span>Clear List</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
