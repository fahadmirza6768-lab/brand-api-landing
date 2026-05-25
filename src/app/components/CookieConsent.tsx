"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { Button } from "./ui/button";

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "true");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 left-6 z-[100] max-w-[400px] w-[calc(100vw-3rem)]"
        >
          <div className="bg-card text-card-foreground border border-border p-6 rounded-2xl shadow-2xl shadow-shadow-color/20 backdrop-blur-xl relative overflow-hidden">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-accent-volt/10 rounded-xl flex items-center justify-center shrink-0">
                <Cookie className="w-5 h-5 text-accent-volt" />
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-text-100" style={{ fontFamily: 'var(--font-geist)' }}>
                  Cookie Policy
                </h4>
                <p className="text-xs text-text-70 leading-relaxed" style={{ fontFamily: 'var(--font-geist)' }}>
                  We use cookies to improve your experience and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies.
                </p>
                <div className="flex gap-3 pt-2">
                  <Button 
                    type="button"
                    onClick={accept}
                    className="h-9 px-6 bg-accent-volt text-bg-page hover:brightness-110 rounded-lg text-xs font-bold transition-colors duration-150"
                  >
                    Accept All
                  </Button>
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => setShow(false)}
                    className="h-9 px-4 border-border text-muted-foreground hover:text-foreground rounded-lg text-xs font-medium bg-transparent"
                  >
                    Decline
                  </Button>
                </div>
              </div>
            </div>
            <button 
              type="button"
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-text-40 hover:text-text-100 transition-colors"
              aria-label="Dismiss cookie notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}



