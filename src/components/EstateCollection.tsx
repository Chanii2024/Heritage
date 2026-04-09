"use client";

import React, { useState } from "react";
import { estates, Estate } from "@/lib/collection";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import EstateCard from "./EstateCard";
import ResidencyAssistant from "./ResidencyAssistant";

const EstateCollection = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "heritage" | "seaside">("all");
  const [selectedEstate, setSelectedEstate] = useState<Estate | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const filteredEstates = estates.filter((e) => 
    filter === "all" ? true : e.type === filter
  );

  const handleDetailsClick = (estate: Estate) => {
    setSelectedEstate(estate);
    setIsAssistantOpen(true);
  };

  return (
    <section id="collection" className="py-32 bg-bone relative section-anchor">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Gallery Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold tracking-[0.4em] uppercase text-antique-teal/60 mb-4 block"
            >
              {t.collection.title}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-serif text-charcoal leading-tight"
            >
              The Autumn <br /> <span className="italic opacity-80 decoration-dusty-rose/30 decoration-1 underline underline-offset-8 transition-all hover:decoration-dusty-rose/60">Residency.</span>
            </motion.h2>
          </div>

          {/* Minimalist Tab Filter */}
          <div className="flex gap-10 border-b border-antique-teal/10 pb-2">
            {(["all", "heritage", "seaside"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-all relative pb-2 ${
                  filter === f ? "text-antique-teal" : "text-charcoal/30 hover:text-charcoal"
                }`}
              >
                {f === "heritage" ? t.collection.heritage : f === "seaside" ? t.collection.seaside : "all"}
                {filter === f && (
                  <motion.div 
                    layoutId="activeFilter"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-antique-teal" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Grid Spread */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          <AnimatePresence mode="popLayout">
            {filteredEstates.map((estate) => (
              <EstateCard 
                key={estate.id} 
                estate={estate} 
                onDetailsClick={handleDetailsClick}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Residency Assistant Slide-over */}
      <ResidencyAssistant 
        key={String(isAssistantOpen)}
        isOpen={isAssistantOpen} 
        onClose={() => setIsAssistantOpen(false)} 
        estate={selectedEstate}
      />
    </section>
  );
};

export default EstateCollection;
