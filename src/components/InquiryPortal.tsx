"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const InquiryPortal = () => {
  const { t } = useLanguage();
  const { showToast } = useToast();
  
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Robust Validation Logic
  const validateField = (name: string, value: string) => {
    let error = "";
    
    if (name === "name") {
      if (!value) error = t.contact.errors.nameRequired;
      else if (/[0-9]/.test(value)) error = t.contact.errors.nameNumbers;
      else if (value.length < 2) error = t.contact.errors.nameShort;
    }

    if (name === "email") {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!value) error = t.contact.errors.emailRequired;
      else if (!emailRegex.test(value)) error = t.contact.errors.emailInvalid;
    }

    if (name === "phone") {
      if (!value) {
        error = t.contact.errors.phoneRequired;
      } else {
        const cleanPhone = value.replace(/\s/g, "");
        const isSL = cleanPhone.startsWith("0") || cleanPhone.startsWith("+94") || (cleanPhone.length === 9 && !cleanPhone.startsWith("+"));
        
        if (isSL) {
          const digitsOnly = cleanPhone.replace("+94", "").replace(/^0/, "");
          if (!/^\d{9}$/.test(digitsOnly)) {
            error = t.contact.errors.phoneInvalidSL;
          }
        } else {
          const intlRegex = /^\+?[1-9]\d{1,14}$/;
          if (!intlRegex.test(cleanPhone)) {
            error = t.contact.errors.phoneInvalidIntl;
          }
        }
      }
    }

    if (name === "message") {
      if (!value) error = t.contact.errors.messageRequired;
      else if (value.length < 10) error = t.contact.errors.messageShort;
    }

    return error;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Errors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key as keyof FormState]);
      if (error) newErrors[key as keyof Errors] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast(t.contact.errors.formError, "error");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      showToast(t.contact.success, "success");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch (err) {
      showToast(t.contact.failure, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reserve" className="py-32 bg-bone relative section-anchor">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20">
          
          {/* Info Side - Editorial Narrative */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[10px] font-bold tracking-[0.4em] uppercase text-antique-teal/60 mb-6 block"
              >
                {t.contact.connect}
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-serif text-charcoal leading-tight mb-8">
                The <br /> <span className="italic opacity-80 underline decoration-dusty-rose/30 decoration-1 underline-offset-8 transition-all hover:decoration-dusty-rose/60">Reservation.</span>
              </h2>
              <p className="text-charcoal/60 text-lg leading-relaxed font-sans uppercase tracking-[0.05em]">
                {t.contact.description}
              </p>
            </div>

            <div className="space-y-10 pt-10 border-t border-antique-teal/10">
              <div className="group cursor-pointer">
                <p className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.3em] mb-3">{t.contact.email}</p>
                <p className="text-xl font-serif text-charcoal group-hover:text-antique-teal transition-colors tracking-tight">concierge@heritage.collection</p>
              </div>
              <div className="group cursor-pointer">
                <p className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.3em] mb-3">{t.contact.location}</p>
                <p className="text-xl font-serif text-charcoal group-hover:text-antique-teal transition-colors tracking-tight">Colombo, Sri Lanka</p>
              </div>
            </div>
          </div>

          {/* Form Side - Minimalist Line Inputs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white/40 p-10 md:p-16 relative"
          >
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                {/* Name */}
                <div className="relative group">
                  <input
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="peer w-full bg-transparent border-b border-antique-teal/10 py-4 text-charcoal placeholder-transparent focus:outline-none focus:border-antique-teal transition-all"
                    placeholder={t.contact.placeholders.name}
                  />
                  <label className="absolute left-0 top-4 text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/30 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-antique-teal peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-antique-teal">
                    {t.contact.labels.name}
                  </label>
                  {errors.name && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -bottom-6 left-0 text-[8px] font-bold text-dusty-rose uppercase tracking-widest">{errors.name}</motion.p>
                  )}
                </div>

                {/* Email */}
                <div className="relative group">
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="peer w-full bg-transparent border-b border-antique-teal/10 py-4 text-charcoal placeholder-transparent focus:outline-none focus:border-antique-teal transition-all"
                    placeholder={t.contact.placeholders.email}
                  />
                  <label className="absolute left-0 top-4 text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/30 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-antique-teal peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-antique-teal">
                    {t.contact.labels.email}
                  </label>
                  {errors.email && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -bottom-6 left-0 text-[8px] font-bold text-dusty-rose uppercase tracking-widest">{errors.email}</motion.p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="relative group">
                <input
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="peer w-full bg-transparent border-b border-antique-teal/10 py-4 text-charcoal placeholder-transparent focus:outline-none focus:border-antique-teal transition-all"
                  placeholder={t.contact.placeholders.phone}
                />
                <label className="absolute left-0 top-4 text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/30 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-antique-teal peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-antique-teal">
                  {t.contact.labels.phone}
                </label>
                {errors.phone && (
                  <motion.p initial={{ opacity: 0 }} animate={{ Municipality: 0, opacity: 1 }} className="absolute -bottom-6 left-0 text-[8px] font-bold text-dusty-rose uppercase tracking-widest">{errors.phone}</motion.p>
                )}
              </div>

              {/* Message */}
              <div className="relative group pt-4">
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="peer w-full bg-transparent border-b border-antique-teal/10 py-4 text-charcoal placeholder-transparent focus:outline-none focus:border-antique-teal transition-all resize-none"
                  placeholder={t.contact.placeholders.message}
                />
                <label className="absolute left-0 top-8 text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/30 pointer-events-none transition-all peer-focus:top-0 peer-focus:text-antique-teal peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:top-0">
                  {t.contact.labels.message}
                </label>
                {errors.message && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -bottom-1 left-0 text-[8px] font-bold text-dusty-rose uppercase tracking-widest">{errors.message}</motion.p>
                )}
              </div>

              {/* Submit CTA */}
              <div className="pt-10">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex items-center gap-6 text-[10px] font-bold tracking-[0.5em] uppercase text-charcoal hover:text-antique-teal transition-all outline-none disabled:opacity-30"
                >
                  <span className="relative z-10">
                    {isSubmitting ? "Transmitting..." : t.contact.send}
                  </span>
                  <div className="w-16 h-[1px] bg-antique-teal/30 group-hover:w-24 transition-all duration-700" />
                  <Send className="w-3 h-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  
                  {/* Hover Ornament */}
                  <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-1 bg-dusty-rose/40 rounded-full scale-0 group-hover:scale-100 transition-transform" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InquiryPortal;
