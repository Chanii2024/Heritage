"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, X, Info } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-8 right-8 z-[200] flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className={cn(
                "pointer-events-auto flex items-center gap-6 min-w-[350px] p-6 rounded-none border backdrop-blur-3xl shadow-[0_20px_50px_rgba(44,74,74,0.1)] transition-all",
                toast.type === "success" && "bg-bone/95 border-antique-teal/20 text-charcoal",
                toast.type === "error" && "bg-bone/95 border-dusty-rose/40 text-charcoal",
                toast.type === "info" && "bg-bone/95 border-antique-teal/10 text-charcoal"
              )}
            >
              <div className="flex-shrink-0">
                {toast.type === "success" && <div className="w-2 h-2 rounded-full bg-antique-teal animate-pulse" />}
                {toast.type === "error" && <div className="w-2 h-2 rounded-full bg-dusty-rose" />}
                {toast.type === "info" && <div className="w-2 h-2 rounded-full bg-antique-teal/40" />}
              </div>

              <div className="flex-1">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-charcoal/30 mb-1 leading-none">
                  {toast.type === "error" ? "System Alert" : "Update"}
                </p>
                <p className="text-xs font-bold tracking-widest text-charcoal uppercase">{toast.message}</p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="hover:rotate-90 transition-transform duration-500 opacity-20 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}
