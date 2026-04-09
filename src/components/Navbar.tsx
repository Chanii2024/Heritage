"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: t.nav.philosophy, href: "#about" },
    { name: t.nav.services, href: "#services" },
    { name: t.nav.collection, href: "#collection" },
    { name: t.nav.reserve, href: "#reserve" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 px-6 md:px-12 py-6 ${
        isScrolled ? "bg-bone/80 backdrop-blur-xl py-4 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand - Editorial Type */}
        <motion.a
          href="#"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="group flex items-center gap-3"
        >
          <div className="w-8 h-8 bg-charcoal flex items-center justify-center text-bone font-serif italic text-lg shadow-xl group-hover:bg-antique-teal transition-colors duration-500">
            H
          </div>
          <div>
            <span className="text-sm font-serif tracking-tighter text-charcoal block leading-none">Heritage</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-antique-teal/60 block leading-none mt-1">Collection</span>
          </div>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          <ul className="flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.name}>
                <a 
                  href={item.href}
                  className="text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 hover:text-charcoal transition-all relative group py-2"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-antique-teal group-hover:w-full transition-all duration-500" />
                </a>
              </li>
            ))}
          </ul>
          
          <div className="h-6 w-[1px] bg-antique-teal/10" />
          
          {/* EN / ZH Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLanguage("en")}
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${
                language === "en" ? "text-antique-teal" : "text-charcoal/30 hover:text-charcoal"
              }`}
            >
              EN
            </button>
            <span className="text-[8px] text-charcoal/10 uppercase tracking-widest font-bold">/</span>
            <button
              onClick={() => setLanguage("zh")}
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${
                language === "zh" ? "text-antique-teal" : "text-charcoal/30 hover:text-charcoal"
              }`}
            >
              ZH
            </button>
          </div>

          <a 
            href="#reserve"
            className="px-6 py-3 bg-charcoal text-bone text-[9px] font-bold uppercase tracking-[0.3em] hover:bg-antique-teal transition-all flex items-center gap-3 group"
          >
            {t.nav.reserve}
            <ArrowUpRight className="w-3 h-3 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-charcoal"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-bone border-t border-antique-teal/5 shadow-2xl p-10 md:hidden"
          >
            <ul className="space-y-8">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-serif text-charcoal block hover:text-antique-teal transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-12 pt-8 border-t border-antique-teal/5 flex justify-between items-center">
              <div className="flex gap-6">
                <button onClick={() => setLanguage("en")} className={`text-sm font-bold tracking-widest uppercase ${language === "en" ? "text-antique-teal" : "text-charcoal/30"}`}>English</button>
                <button onClick={() => setLanguage("zh")} className={`text-sm font-bold tracking-widest uppercase ${language === "zh" ? "text-antique-teal" : "text-charcoal/30"}`}>中文</button>
              </div>
              <a href="#reserve" className="text-sm font-bold tracking-widest uppercase text-charcoal">{t.nav.reserve}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
