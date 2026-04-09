"use client";

import React from "react";
import { Estate } from "@/lib/collection";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface EstateCardProps {
  estate: Estate;
  onDetailsClick?: (estate: Estate) => void;
}

const EstateCard = ({ estate, onDetailsClick }: EstateCardProps) => {
  const { language, t } = useLanguage();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="group relative flex flex-col h-full"
    >
      {/* Visual Entry - Frameless with Tonal Hover */}
      <div className="relative aspect-[4/5] overflow-hidden mb-8">
        <img 
          src={estate.image} 
          alt={estate.title[language]}
          className="w-full h-full object-cover grayscale transition-all duration-[1.5s] group-hover:grayscale-0 group-hover:scale-110"
        />
        
        {/* Color Wash Overlay */}
        <div className="absolute inset-0 bg-antique-teal/0 group-hover:bg-antique-teal/20 transition-all duration-700 mix-blend-multiply" />
        
        {/* Interaction Cue */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="w-16 h-16 rounded-full bg-bone flex items-center justify-center shadow-2xl">
            <ArrowUpRight className="text-antique-teal w-6 h-6" />
          </div>
        </div>

        {/* Dynamic Type Badge */}
        <div className="absolute top-6 left-6">
          <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-white bg-antique-teal/40 backdrop-blur-md px-3 py-1">
            {estate.type === "heritage" ? t.collection.heritage : t.collection.seaside}
          </span>
        </div>
      </div>

      {/* Editorial Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-serif text-charcoal group-hover:text-antique-teal transition-colors duration-500">
            {estate.title[language]}
          </h3>
          <span className="text-[10px] font-bold text-charcoal/20 tracking-widest pt-2">EST. 2026</span>
        </div>
        
        <p className="text-sm text-charcoal/60 leading-relaxed mb-8 font-serif italic">
          — {estate.description[language]}
        </p>

        {/* Features Ribbon - Clean Hyphenated Text */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 mb-10 mt-auto opacity-40 group-hover:opacity-100 transition-opacity duration-700">
          {estate.features?.map((feature) => (
            <span 
              key={feature} 
              className="text-[9px] font-bold text-charcoal uppercase tracking-[0.2em] flex items-center gap-2"
            >
              <span className="w-1 h-[1px] bg-charcoal/30" />
              {feature}
            </span>
          ))}
        </div>

        {/* Minimalist Action Links */}
        <div className="flex items-center gap-10 pt-4 border-t border-antique-teal/5">
          <button
            onClick={() => onDetailsClick?.(estate)}
            className="text-[10px] font-bold text-antique-teal uppercase tracking-[0.3em] flex items-center gap-2 group/btn"
          >
            {t.collection.exploreResidency}
            <ArrowUpRight className="w-3 h-3 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1 transition-transform" />
          </button>
          
          <a
            href={estate.siteMapUrl}
            className="text-[10px] font-bold text-charcoal/40 hover:text-charcoal uppercase tracking-[0.3em] transition-colors"
          >
            {t.collection.viewSitemap}
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default EstateCard;
