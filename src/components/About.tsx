"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-32 bg-bone border-y border-antique-teal/5 section-anchor">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24">
          
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[10px] font-bold tracking-[0.4em] uppercase text-antique-teal/60 mb-6 block"
              >
                {t.about.badge}
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-7xl font-serif text-charcoal leading-[1.1] mb-10"
              >
                {t.about.title}
              </motion.h2>
              <div className="space-y-6 max-w-xl">
                <p className="text-charcoal/60 text-lg leading-relaxed font-sans uppercase tracking-[0.05em]">
                  {t.about.description1}
                </p>
                <p className="text-charcoal/40 text-sm leading-relaxed font-serif italic">
                  {t.about.description2}
                </p>
              </div>
            </div>

            {/* Editorial Stats - Replicating print layout */}
            <div className="flex gap-20 pt-10 border-t border-antique-teal/10">
              <div>
                <p className="text-4xl font-serif text-charcoal mb-2">12+</p>
                <p className="text-[9px] font-bold text-charcoal/30 uppercase tracking-[0.3em]">{t.about.stats.estates}</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-charcoal mb-2">Heritage</p>
                <p className="text-[9px] font-bold text-charcoal/30 uppercase tracking-[0.3em]">{t.about.stats.preservation}</p>
              </div>
            </div>
          </div>

          {/* Timeline Column - Clean Vertical Thread */}
          <div className="lg:col-span-5 pt-12">
            <h3 className="text-[10px] font-bold text-charcoal uppercase tracking-[0.4em] mb-12 flex items-center gap-4">
              {t.about.heritageTitle}
              <div className="h-[1px] flex-1 bg-antique-teal/10" />
            </h3>
            
            <div className="space-y-12">
              {t.about.timeline.map((item, idx) => (
                <div key={idx} className="group relative pl-8">
                  <div className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-antique-teal/20 group-hover:bg-antique-teal transition-all duration-500" />
                  <div className="absolute left-[2.5px] top-4 w-[1px] h-[calc(100%+24px)] bg-antique-teal/5 last:hidden" />
                  
                  <span className="text-[10px] font-bold text-antique-teal/40 group-hover:text-antique-teal mb-3 block transition-colors tracking-widest">{item.year}</span>
                  <h4 className="text-lg font-bold text-charcoal uppercase tracking-tighter mb-1 group-hover:translate-x-1 transition-transform duration-500">{item.title}</h4>
                  <p className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.15em] italic">— {item.institution}</p>
                </div>
              ))}
            </div>

            <div className="mt-20">
              <a 
                href="#collection" 
                className="inline-flex items-center gap-6 text-[10px] font-bold tracking-[0.5em] uppercase text-charcoal decoration-antique-teal/20 hover:text-antique-teal transition-all group"
              >
                {t.collection.title}
                <MoveRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
