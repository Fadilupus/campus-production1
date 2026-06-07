import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie_consent', 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.96, transition: { duration: 0.25, ease: 'easeIn' } }}
          transition={{ type: 'spring', stiffness: 320, damping: 18, mass: 0.9, delay: 0.05 }}
          className="fixed inset-y-0 my-auto left-1/2 -translate-x-1/2 z-[100] w-[95vw] max-w-xl"
        >
          <div className="relative bg-card/95 backdrop-blur-md border border-border/60 rounded-2xl shadow-2xl px-6 py-5 overflow-hidden">
            {/* Subtle top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.5 }}
                className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"
              >
                <Shield className="w-5 h-5 text-primary" />
              </motion.div>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="flex-1 min-w-0"
              >
                <p className="font-heading font-semibold text-sm text-foreground mb-0.5 tracking-tight">
                  Cookies & Datenschutz
                </p>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  Nur technisch notwendige Cookies — kein Tracking.{' '}
                  <Link to="/datenschutz" className="text-primary hover:underline underline-offset-2">
                    Mehr erfahren
                  </Link>
                </p>
              </motion.div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="flex items-center gap-2 shrink-0 w-full sm:w-auto"
              >
                <button
                  onClick={handleDecline}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-border text-muted-foreground font-mono text-xs hover:border-foreground/50 hover:text-foreground transition-all duration-200"
                >
                  <X className="w-3 h-3" />
                  Ablehnen
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAccept}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-mono text-xs hover:bg-primary/90 transition-colors duration-200 shadow-md shadow-primary/20"
                >
                  <Check className="w-3 h-3" />
                  Akzeptieren
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}