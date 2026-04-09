"use client";

import React from "react";
import { motion } from "framer-motion";

const Services = () => {
  const mainServices = [
    { title: "Bespoke Concierge", desc: "Seamless 24/7 personal travel and estate management.", color: "bg-dusty-rose/10" },
    { title: "Culinary Arts", desc: "Private Michelin-trained chefs and botanical dining.", color: "bg-bone border border-antique-teal/10" },
    { title: "Wellness Sanctuary", desc: "Holistic subterranean spas and thermal therapy.", color: "bg-bone border border-antique-teal/10" },
    { title: "Nature Curation", desc: "Manicured heritage gardens and wild estate landscapes.", color: "bg-antique-teal/5" },
    { title: "Heritage Integrity", desc: "Meticulous preservation of classical masonry.", color: "bg-bone border border-antique-teal/10" },
    { title: "Guest Experience", desc: "Unrivaled privacy and prestigious grand living.", color: "bg-dusty-rose/5 border border-dusty-rose/20" },
  ];

  const journeySteps = ["Arrival", "Induction", "Residency", "Discovery", "Wellness", "Gastronomy", "Departure", "Memory"];

  return (
    <section id="services" className="py-32 bg-bone relative section-anchor">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold tracking-[0.4em] uppercase text-antique-teal/60 mb-4 block"
            >
              Exclusives
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-serif text-charcoal leading-tight"
            >
              Exquisite Services <br /> & The Luxury Journey
            </motion.h2>
          </div>
          <div className="hidden md:block">
            <div className="h-[1px] w-32 bg-antique-teal/20" />
          </div>
        </div>

        {/* Numbered Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12 mb-32">
          {mainServices.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group flex flex-col p-10 min-h-[300px] justify-between transition-all duration-700 ${service.color}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-4xl md:text-5xl font-serif text-charcoal/10 group-hover:text-antique-teal/40 transition-colors duration-500">
                  0{idx + 1}
                </span>
                <div className="w-8 h-8 rounded-full border border-antique-teal/10 flex items-center justify-center translate-x-4 -translate-y-4">
                  <div className="w-1.5 h-1.5 bg-dusty-rose rounded-full opacity-30" />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-charcoal mb-4 tracking-tight uppercase group-hover:text-antique-teal transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-charcoal/50 leading-relaxed font-sans uppercase tracking-widest italic">
                  — {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Journey Horizontal Ribbon */}
        <div className="border-t border-antique-teal/10 pt-16">
          <p className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.4em] mb-12 text-center">The Residency Experience</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
            {journeySteps.map((step, idx) => (
              <motion.span
                key={step}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="text-xs font-bold tracking-[0.2em] text-charcoal/60 uppercase hover:text-antique-teal cursor-default transition-colors grayscale hover:grayscale-0 flex items-center gap-3"
              >
                <span className="w-1 h-1 rounded-full bg-dusty-rose/40" />
                {step}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
