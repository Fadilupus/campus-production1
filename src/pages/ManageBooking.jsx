import React from 'react';
import Navigation from '@/components/studio/Navigation';
import Footer from '@/components/studio/Footer';
import { motion } from 'framer-motion';

export default function ManageBooking() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Buchungen</p>
          <h1 className="font-heading font-bold text-4xl tracking-tight">
            Buchungen verwalten<span className="text-primary">.</span>
          </h1>
          <div className="mt-12 p-8 border border-border text-center">
            <p className="text-muted-foreground">Keine aktiven Buchungen vorhanden.</p>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
