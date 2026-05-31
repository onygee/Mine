/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, StoreMetadata } from "./types";

export const STORE_METADATA: StoreMetadata = {
  name: "Society Store, Industries Limited",
  tagline: "Your Premium wholesale & retail distribution hub in Abuja",
  address: "Km No. 7, Zuba - Gwagwalada Express Way, Anagada, Abuja, 900001, Federal Capital Territory",
  phone: "0811 042 2340",
  email: "orders@societystore.com.ng",
  hours: {
    weekdays: "8:00 AM - 6:00 PM",
    saturday: "9:00 AM - 5:00 PM",
    sunday: "Closed"
  }
};

export const CATEGORIES: Category[] = [
  {
    id: "building",
    name: "Building & Construction",
    description: "Premium materials, cement, iron rods, roofing sheets and structural steel.",
    iconName: "Brick"
  },
  {
    id: "industrial",
    name: "Agro & Industrial",
    description: "Bulk fertilizers, safety gear, tools, water storage tanks, and farming implements.",
    iconName: "Spade"
  },
  {
    id: "household",
    name: "Household & Bulk",
    description: "Bulk consumer foods, clean supplies, hotelware, and domestic essentials.",
    iconName: "ShoppingBag"
  },
  {
    id: "electrical",
    name: "Electrical & Solar",
    description: "Reliable solar panels, off-grid storage batteries, heavy duty cables, and LED systems.",
    iconName: "Zap"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Dangote Premium Cement (Grade 42.5R)",
    category: "building",
    description: "High-grade rapid hardening Portland cement ideal for heavy-duty load-bearing concrete structures and general plastering work.",
    price: 8400,
    unit: "50kg Bag",
    image: "https://picsum.photos/seed/dangotecement/400/300",
    inStock: true,
    specifications: [
      "Grade: 42.5R Portland",
      "High early compressive strength",
      "Excellent seal & damp resistance",
      "Perfect for Abuja climate conditions"
    ],
    bulkDiscount: "Buy 100+ bags for free delivery on Zuba-Gwagwalada highway."
  },
  {
    id: "prod-2",
    name: "High-Tensile Structural Deformed Iron Rods (16mm)",
    category: "building",
    description: "Premium reinforcing steel rebar designed to provide outstanding tensile strength for concrete columns, pillars, and dual-lane bridges.",
    price: 14500,
    unit: "Length (12m)",
    image: "https://picsum.photos/seed/ironrebar/400/300",
    inStock: true,
    specifications: [
      "Thickness: 16mm diameter",
      "BST 500S grade strength standard",
      "Rust-inhibited protective coating",
      "Complies with Nigerian Industrial Standards"
    ],
    bulkDiscount: "Wholesale discounted rate of ₦13,800/unit on orders over 50 pieces."
  },
  {
    id: "prod-3",
    name: "Premium NPK 15-15-15 Multi-Crop Fertilizer",
    category: "industrial",
    description: "High-efficiency balanced crop nutrient containing nitrogen, phosphorus, and potassium, optimized for maize, grains, and tuber farms.",
    price: 24500,
    unit: "50kg Bag",
    image: "https://picsum.photos/seed/npkfertilizer/400/300",
    inStock: true,
    specifications: [
      "NPK Ratio: 15-15-15 balanced",
      "Enriched with trace micro-nutrients",
      "Highly soluble easy granular release",
      "Increases yields up to 40%"
    ],
    bulkDiscount: "Save 5% on purchases of 20 bags or more."
  },
  {
    id: "prod-4",
    name: "Monocrystalline High-Efficiency Solar Panel 450W",
    category: "electrical",
    description: "Next-generation solar technology offering maximum power generation in cloudy or hot weather, perfect for stable Abuja smart grids.",
    price: 110000,
    unit: "Unit",
    image: "https://picsum.photos/seed/solarpanel/400/300",
    inStock: true,
    specifications: [
      "Full output: 450 Watts monocrystalline",
      "Module efficiency: up to 21.3%",
      "Tempered low-iron impact protective glass",
      "25-year performance warranty"
    ],
    bulkDiscount: "Free MC4 cable connector set with orders of 4+ panels."
  },
  {
    id: "prod-5",
    name: "Deep Cycle Gel Lithium-Acid Battery (12V 200Ah)",
    category: "electrical",
    description: "Maintenance-free maintenance-sealed deep cycle battery designed for solar backup applications, heavy machinery, or office backup.",
    price: 185000,
    unit: "Unit",
    image: "https://picsum.photos/seed/powerbattery/400/300",
    inStock: true,
    specifications: [
      "Capacity: 200 Amps deep discharge",
      "Sealed premium lead gel technology",
      "Over 1200 charging cycles",
      "Built-in pressure release valves"
    ],
    bulkDiscount: "₦178,000/Unit when bought together with a 3.5KVA inverter set."
  },
  {
    id: "prod-6",
    name: "Aluma-Zinc Corrugated Longspan Roofing Sheets",
    category: "building",
    description: "Industrial grade anti-rust roofing sheets, light-weight, highly durable, and designed to withstand torrential tropical rainfall.",
    price: 6800,
    unit: "Meter",
    image: "https://picsum.photos/seed/roofsheets/400/300",
    inStock: true,
    specifications: [
      "Gauge: 0.45mm premium thickness",
      "Color-coated forest green / slate grey",
      "Anti-leak sound absorption design",
      "Heat reflection coating helps cool interiors"
    ],
    bulkDiscount: "Free custom cutting to size on bulk warehouse orders."
  },
  {
    id: "prod-7",
    name: "Heavy Duty Submersible Water Pump (2.0 HP)",
    category: "industrial",
    description: "High-volume stainless steel water extraction pump designed for large boreholes, irrigation, and commercial water distribution.",
    price: 95000,
    unit: "Unit",
    image: "https://picsum.photos/seed/submersiblepump/400/300",
    inStock: true,
    specifications: [
      "Power rating: 2.0 Horsepower motor",
      "Maximum head depth: 110 meters",
      "Voltage protection thermals embedded",
      "Pure copper winding inside casing"
    ]
  },
  {
    id: "prod-8",
    name: "Abia Parboiled Rice (Bulk Nigeria Grown Extra Long)",
    category: "household",
    description: "Premium stone-free stone-polished local Abuja parboiled rice with rich fiber content, widely loved for party dishes and household dining.",
    price: 49000,
    unit: "50kg Bag",
    image: "https://picsum.photos/seed/localricenigeria/400/300",
    inStock: true,
    specifications: [
      "Stone-free clean sorted parboiled",
      "High swelling capacity & low starch",
      "100% natural, proud Nigerian product",
      "Exquisite flavor and fine grain texture"
    ],
    bulkDiscount: "₦47,500/bag for orders exceeding 10 bags."
  },
  {
    id: "prod-9",
    name: "Coleman pure-copper armored 3-Core Electrical Wire (4.0mm)",
    category: "electrical",
    description: "Heavy-duty pure copper insulation armored cable. Manufactured in compliance with local safety regulations to prevent current surges.",
    price: 135000,
    unit: "100m Roll",
    image: "https://picsum.photos/seed/electricalcable/400/300",
    inStock: true,
    specifications: [
      "Size rating: 4.0mm x 3 Cores",
      "Pure high-grade annealed copper conductor",
      "PVC protective thick sheath armor",
      "Fire retardant standard certified"
    ]
  },
  {
    id: "prod-10",
    name: "Industries Rigid Wheelbarrow (reinforced steel)",
    category: "industrial",
    description: "Ultimate heavy-duty builder wheelbarrow with a deep seamless tray, thick tire, and dual-welded front tray brace support.",
    price: 33000,
    unit: "Unit",
    image: "https://picsum.photos/seed/steelwheelbarrow/400/300",
    inStock: true,
    specifications: [
      "Tray capacity: 110 liters volume",
      "Thick structural powder-coated green frame",
      "Heavy duty puncture-proof solid rubber tire",
      "Reinforced front double-bracket support"
    ]
  },
  {
    id: "prod-11",
    name: "Classic Chef Supreme Vegetable Cooking Oil (Bulk)",
    category: "household",
    description: "Healthy premium triple-refined cooking vegetable oil, rich in vitamin A and completely cholesterol-free, ideal for baking or frying.",
    price: 38000,
    unit: "25L Jerrycan",
    image: "https://picsum.photos/seed/cookingoiljerrycan/400/300",
    inStock: true,
    specifications: [
      "Quantity: 25 Liters bulk size",
      "Unsaturated, healthy fat levels",
      "High smoke point, double refined",
      "Starch & gas odor neutralizer standard"
    ]
  },
  {
    id: "prod-12",
    name: "Reinforcing Steel Binding Galvanized Wire (G18)",
    category: "building",
    description: "Tough flexible steel galvanized binding wire used for tying reinforcing columns and structures together compactly on building projects.",
    price: 18000,
    unit: "Roll",
    image: "https://picsum.photos/seed/bindingwiresteel/400/300",
    inStock: false,
    specifications: [
      "Gauge rating: 18 SWG thickness",
      "Super pliable yet highly tensile",
      "Zinc coated rust defensive plating",
      "Weight: Approx. 15kg roll"
    ],
    bulkDiscount: "Restocking soon. Contact sales to preorder."
  }
];

export const TRANSIT_ROUTES = [
  {
    origin: "From Abuja Central Area & Garki",
    details: "Drive west on Nnamdi Azikiwe International Airport Expressway, take the diversion toward Kubwa Expressway, head west towards Zuba intersection. At Zuba Interchange, merge southward on Abuja - Gwagwalada Express Way. Drive ~7 km. Society Store is prominently located on the right main service lane at Anagada, just opposite the police outpost.",
    duration: "Approx. 35 mins"
  },
  {
    origin: "From Gwagwalada & UniAbuja Gate",
    details: "Head north on the Zuba-Gwagwalada Express Way, passing past Paiko and Giri. Proceed steadily through the Anagada market expressway junction. Make a safe U-turn at the next designated highway gap, and drive back down the southbound service lane for 300 meters. The store will be on your left.",
    duration: "Approx. 15 mins"
  },
  {
    origin: "From Suleja / Kaduna Axis",
    details: "Drive south from Suleja toward Zuba hub. At the main Zuba flyover, follow signs for Gwagwalada/Lokoja Express Way. Head south on the expressway for exactly 7 kilometers from Zuba junction. The store warehouse compound is easily spotted on your right hand side with a grand green and golden portal.",
    duration: "Approx. 10 mins"
  }
];
