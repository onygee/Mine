/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number; // in NGN (Naira)
  unit: string;  // e.g. "bag", "pallet", "roll", "unit", "packet"
  image: string; // CDN/Picsum placeholder
  inStock: boolean;
  specifications: string[];
  bulkDiscount?: string; // Discount offer details
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string; // Lucide icon reference
}

export interface InquiryItem {
  product: Product;
  quantity: number;
}

export interface ContactInquiry {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  items: InquiryItem[];
}

export interface StoreMetadata {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}
