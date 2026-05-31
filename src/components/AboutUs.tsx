/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { History, ShieldCheck, Heart, Users, Target, Award } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: <Target className="w-6 h-6 text-[#D4A373]" />,
      title: "Our Mission",
      description: "To bridge the gap between heavy bulk manufacturers and commercial builders, farmers, and households by offering factory-direct pricing with absolute integrity."
    },
    {
      icon: <Award className="w-6 h-6 text-[#D4A373]" />,
      title: "Unmatched Standards",
      description: "Every steel rod, bag of cement, and lithium battery in our Abuja warehouse undergoes manual checks so your project conforms to federal regulations."
    },
    {
      icon: <Heart className="w-6 h-6 text-[#D4A373]" />,
      title: "Community Focus",
      description: "Founded in Abuja, we support local developments along the Zuba-Gwagwalada highway, creating local employment and lowering building entry costs."
    }
  ];

  const team = [
    {
      name: "Alhaji Ibrahim Zaki",
      role: "Founder & Managing Director",
      bio: "Over 25 years of industrial procurement and supply chain excellence in Northern Nigeria.",
      initials: "IZ"
    },
    {
      name: "Engr. Timothy Godswill",
      role: "Director of Quality Checking",
      bio: "An active structural Engineer verifying materials, solar grids, and concrete compression grades.",
      initials: "TG"
    },
    {
      name: "Mrs. Amina Yusuf",
      role: "Operations & Depot Dispatch Manager",
      bio: "Loves orchestrating heavy tri-axle truck dispatches safely along the Abuja corridor.",
      initials: "AY"
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#FDFCFB] text-[#2D2D2D] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Section Header - Geometric Balance Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase font-black tracking-[0.2em] text-[#D4A373] block">
              Established Heritage
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#2A4B45] tracking-tight leading-none">
              Behind the Name <br />
              <span className="font-sans font-light text-2xl text-gray-550 block mt-2">
                Society Store & Industries
              </span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-base text-gray-650 leading-relaxed font-light">
              We started as a modest local warehouse with a vision: to make vital construction materials and household goods affordable for everyone in the Federal Capital Territory. By dealing directly with manufacturing giants like Dangote and Coleman, we removed double markups, supplying pure premium goods directly to local developers and families.
            </p>
          </div>
        </div>

        {/* History / Showcase segment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 bg-[#F7F5F2] border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-8 sm:p-12 flex flex-col justify-center space-y-6">
            <div className="inline-flex w-12 h-12 rounded-full bg-white/80 flex items-center justify-center text-[#2A4B45] shadow-sm">
              <History className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-2xl text-[#2A4B45]">Our Story & Path</h3>
            <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
              For years, finding reliable, regulation-grade iron rods and solar panels in remote FCT suburbs meant paying extreme logistics premiums. Society Store, Industries Limited solved that by constructing our flagship Abuja central station at Km No. 7, Zuba-Gwagwalada Express Way. Today we act as a secure, fast-turning harbor supporting wholesale trucks and everyday walk-ins with friendly local care.
            </p>
            <div className="border-t border-gray-300/40 pt-4 flex items-center space-x-6 text-[11px] font-mono tracking-wider uppercase text-gray-400">
              <div>
                <span className="text-gray-900 font-bold block">20+</span>
                <span>Active Products</span>
              </div>
              <div>
                <span className="text-gray-900 font-bold block">15,000+</span>
                <span>Ton Capacity</span>
              </div>
              <div>
                <span className="text-gray-900 font-bold block">Abuja, FCT</span>
                <span>Headquarters</span>
              </div>
            </div>
          </div>

          {/* Abstract Geometric Design side representing Balance */}
          <div className="bg-[#2A4B45] p-12 text-white relative flex flex-col justify-between overflow-hidden min-h-[300px]">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4A373]/15 rounded-full blur-3xl"></div>
            
            <span className="text-[10px] uppercase font-black tracking-widest text-[#D4A373]">
              Society Statement
            </span>
            
            <div className="space-y-4 relative z-10 my-auto">
              <span className="font-display text-3xl font-extrabold text-white leading-tight block">
                "Our balance relies on reliable materials and honest pricing."
              </span>
              <p className="font-sans text-xs text-white/70 italic max-w-sm">
                Integrity is more than a word in Nigeria. It is the core anchor that keeps houses standing, panels producing, and communities growing safely.
              </p>
            </div>
            
            <div className="flex items-center space-x-3 pt-6 border-t border-white/10 relative z-10">
              <div className="w-8 h-8 rounded-full bg-[#D4A373] text-[#2A4B45] flex items-center justify-center font-bold text-xs shadow-md">
                ✓
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4A373]">
                ISO 9001:2015 Registered Enterprise
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Core Columns (Geometric Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {values.map((v, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs hover:border-[#D4A373] hover:shadow-md transition-all duration-300 flex flex-col space-y-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-[#F7F5F2] flex items-center justify-center border border-gray-200">
                {v.icon}
              </div>
              <h4 className="font-display font-bold text-base text-[#2A4B45]">{v.title}</h4>
              <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">{v.description}</p>
            </div>
          ))}
        </div>

        {/* Meet the Team Subdivision */}
        <div className="pt-12 border-t border-gray-200">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase font-black tracking-[0.2em] text-[#D4A373]">
              Our Staff Leadership
            </span>
            <h3 className="font-display font-bold text-3xl text-[#2A4B45]">
              Friendly Abuja Logistics Partners
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-500 font-light">
              Meet the executive leadership working round-the-clock at Anagada to support your purchases.
            </p>
          </div>

          {/* Cards for Team Members */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-[#F7F5F2] border border-gray-200 hover:border-gray-300 rounded-xl p-6 transition-all shadow-xs flex flex-col items-center text-center space-y-4"
              >
                {/* Initials Placeholder Circle */}
                <div className="w-16 h-16 rounded-full bg-[#2A4B45] border border-white/10 text-white font-display font-extrabold text-lg flex items-center justify-center shadow">
                  {member.initials}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-[#2A4B45]">{member.name}</h4>
                  <span className="font-sans text-[11px] font-bold text-[#D4A373] tracking-widest uppercase block mt-1">
                    {member.role}
                  </span>
                </div>
                <p className="font-sans text-xs text-gray-550 leading-relaxed font-light">
                  {member.bio}
                </p>
                <div className="pt-2 border-t border-gray-300/40 w-full text-[10px] font-mono text-gray-400">
                  SOCIETY AGENT ID: #{2200 + index}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
