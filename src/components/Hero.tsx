"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-bone selection:bg-antique-teal/20 selection:text-antique-teal">
      {/* Cinematic Background - Editorial Framing */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000" 
            alt="Heritage Estate"
            className="h-full w-full object-cover grayscale transition-all duration-[2s] hover:grayscale-0"
          />
          {/* Subtle Warm Overlay */}
          <div className="absolute inset-0 bg-charcoal/30 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-transparent to-bone/80" />
        </motion.div>
      </div>

      {/* Hero Content - Frameless Typography */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="space-y-8"
        >
          <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-charcoal/40 block mb-6">
            — {t.hero.status}
          </span>
          
          <h1 className="text-7xl md:text-9xl font-serif text-charcoal tracking-tighter leading-none">
            {t.hero.greeting} <br /> 
            <span className="italic opacity-80 decoration-dusty-rose/30 decoration-1 underline underline-offset-12 transition-all hover:decoration-dusty-rose/60">
              {t.hero.name}
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-charcoal/60 text-lg md:text-xl leading-relaxed font-sans uppercase tracking-[0.05em] pt-8">
            {t.hero.description}
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-10 pt-16">
            <a 
              href="#collection"
              className="group flex items-center gap-6 text-[10px] font-bold tracking-[0.5em] uppercase text-charcoal hover:text-antique-teal transition-all"
            >
              {t.hero.viewCollection}
              <div className="w-16 h-[1px] bg-charcoal/20 group-hover:w-24 group-hover:bg-antique-teal transition-all duration-700" />
            </a>
            
            <a 
              href="#reserve"
              className="px-10 py-5 bg-charcoal text-bone text-[10px] font-bold tracking-[0.5em] uppercase hover:bg-antique-teal transition-all flex items-center gap-4 group"
            >
              {t.hero.reserveResidency}
              <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Brand Elements */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 hidden lg:block opacity-10">
        <span className="text-[120px] font-serif italic text-charcoal leading-none vertical-text select-none">Est. 2026</span>
      </div>

      {/* Floating coordinates or scroll indicator */}
      <div className="absolute bottom-10 right-10 hidden md:flex items-center gap-4">
        <span className="text-[10px] font-bold tracking-[0.2em] text-charcoal/60 uppercase vertical-text">{t.hero.scroll}</span>
        <div className="h-20 w-[1px] bg-charcoal/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 80] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-8 bg-antique-teal/40"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
