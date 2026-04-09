"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowUpRight } from "lucide-react";

const EditorialFooter = () => {
  const { t, language } = useLanguage();
  
  const socialLinks = [
    { name: "Instagram", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "Behance", href: "#" },
  ];

  return (
    <footer className="bg-charcoal pt-32 pb-12 text-bone overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 mb-32">

          {/* Brand Pillar */}
          <div className="lg:col-span-6">
            <h2 className="text-6xl md:text-8xl font-serif tracking-tighter lowercase mb-8">
              heritage
            </h2>
            <p className="text-sm font-bold tracking-[0.4em] uppercase text-bone/40 max-w-md leading-relaxed">
              {t.hero.status}
            </p>
          </div>

          {/* Navigation Spread */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-bone/20 mb-10">{language === "en" ? "Navigation" : "导航"}</p>
            <ul className="space-y-4">
              {[t.nav.philosophy, t.nav.services, t.nav.collection, t.nav.reserve].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-bold tracking-widest uppercase hover:text-dusty-rose transition-colors flex items-center gap-2 group"
                  >
                    {item}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Presence */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-bone/20 mb-10">{language === "en" ? "Connect" : "社交媒体"}</p>
            <ul className="space-y-4">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold tracking-widest uppercase hover:text-antique-teal transition-colors"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lower Banner */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[9px] font-bold tracking-[0.4em] uppercase text-bone/20">
            © 2026 Heritage — Collection. {language === "en" ? "Curated with Excellence." : "卓越策展，传世之作。"}
          </p>
          <div className="flex gap-10">
            <button className="text-[9px] font-bold tracking-[0.4em] uppercase text-bone/20 hover:text-bone transition-colors">{language === "en" ? "Private Policy" : "隐私政策"}</button>
            <button className="text-[9px] font-bold tracking-[0.4em] uppercase text-bone/20 hover:text-bone transition-colors">{language === "en" ? "Residency Terms" : "入住条款"}</button>
          </div>
        </div>
      </div>

      {/* Background Decorative Large Type - Adjusted for heritage */}
      <div className="absolute bottom-[-2rem] right-[0rem] pointer-events-none opacity-[0.03] select-none">
        <h3 className="text-[24rem] font-serif leading-none italic text-white group-hover:text-dusty-rose transition-colors duration-1000">
          {language === "en" ? "Villa" : "庄园"}
        </h3>
      </div>
    </footer>
  );
};

export default EditorialFooter;
