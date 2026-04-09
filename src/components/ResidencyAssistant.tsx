"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, ArrowLeft, CheckCircle2, MapPin, Key, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Estate } from "@/lib/collection";

interface ResidencyAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  estate: Estate | null;
}

const ResidencyAssistant = ({ isOpen, onClose, estate }: ResidencyAssistantProps) => {
  const { language, t } = useLanguage();
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  useEffect(() => {
    if (isOpen) setStep(1);
  }, [isOpen]);

  if (!estate) return null;

  const steps = [
    {
      title: t.assistant.steps.arrival,
      icon: <MapPin className="w-5 h-5 text-antique-teal" />,
      description: t.assistant.instructions.arrival,
      details: language === "en" ? [
        "Private chauffeur-driven check-in",
        "Landscape induction with our Head Gardener",
        "Unpacking service by our private valet"
      ] : [
        "私人司机接送办理入住",
        "与首席园艺师进行景观导览",
        "私人管家开箱整理服务"
      ]
    },
    {
      title: t.assistant.steps.induction,
      icon: <Key className="w-5 h-5 text-antique-teal" />,
      description: t.assistant.instructions.induction,
      details: language === "en" ? [
        "Biometric security and smart-estate orientation",
        "Personal wine cellar selection preview",
        "Thermal suite and spa facility induction"
      ] : [
        "生物识别安全与智能庄园导向",
        "私人酒窖藏品预览",
        "热疗套件与水疗设施介绍"
      ]
    },
    {
      title: t.assistant.steps.heritage,
      icon: <Sparkles className="w-5 h-5 text-antique-teal" />,
      description: t.assistant.instructions.heritage,
      details: language === "en" ? [
        "24/7 dedicated private concierge access",
        "Michelin-course dinner reservation confirmed",
        "Tailored wellness itinerary activated"
      ] : [
        "24/7 全天候私人管家服务",
        "米其林料理晚餐预订确认",
        "定制健康行程激活"
      ]
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[2px] z-[100]"
          />

          {/* Assistant Slide-over */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full md:w-[600px] bg-bone z-[101] shadow-2xl flex flex-col p-8 md:p-12 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-16">
              <div>
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-antique-teal/60 mb-2 block">{t.assistant.title}</span>
                <h2 className="text-3xl font-serif text-charcoal">{estate.title[language]}</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-3 hover:bg-antique-teal/5 rounded-full transition-colors group"
              >
                <X className="w-5 h-5 text-charcoal/40 group-hover:text-charcoal transition-colors" />
              </button>
            </div>

            {/* Step Content */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white flex items-center justify-center shadow-lg">
                      {steps[step-1].icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.3em] mb-1">Step 0{step}</p>
                      <h3 className="text-xl font-bold text-charcoal uppercase tracking-widest">{steps[step-1].title}</h3>
                    </div>
                  </div>

                  <p className="text-sm text-charcoal/60 leading-relaxed font-serif italic">
                    "{steps[step-1].description}"
                  </p>

                  <div className="space-y-4 pt-4 border-t border-antique-teal/10">
                    <p className="text-[9px] font-bold text-charcoal/40 uppercase tracking-[0.2em] mb-6">Induction Protocol</p>
                    {steps[step-1].details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 bg-white/40 hover:bg-white transition-colors duration-500">
                        <CheckCircle2 className="w-4 h-4 text-antique-teal/40 mt-0.5" />
                        <span className="text-xs font-bold text-charcoal/70 uppercase tracking-widest">{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            <div className="mt-16 pt-10 border-t border-antique-teal/5 flex justify-between items-center">
              <div className="flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div 
                    key={s}
                    className={`h-1 transition-all duration-500 ${s === step ? "w-8 bg-antique-teal" : "w-2 bg-antique-teal/10"}`}
                  />
                ))}
              </div>

              <div className="flex gap-6">
                {step > 1 && (
                  <button 
                    onClick={() => setStep(s => s - 1)}
                    className="p-4 hover:bg-antique-teal/5 transition-colors group"
                  >
                    <ArrowLeft className="w-5 h-5 text-charcoal/40 group-hover:text-charcoal transition-colors" />
                  </button>
                )}
                
                <button 
                  onClick={() => step < totalSteps ? setStep(s => s + 1) : onClose()}
                  className="flex items-center gap-6 px-4 h-14 bg-charcoal text-bone text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-antique-teal transition-all group"
                >
                  {step === totalSteps ? t.assistant.buttons.finish : t.assistant.buttons.next}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ResidencyAssistant;
