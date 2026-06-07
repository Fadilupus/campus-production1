import React from 'react';
import Navigation from '@/components/studio/Navigation';
import AvailabilityManager from '@/components/studio/AvailabilityManager';
import Footer from '@/components/studio/Footer';
import { motion } from 'framer-motion';

export default function AdminStudio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Admin</p>
          <h1 className="font-heading font-bold text-4xl tracking-tight">Studio-Verwaltung<span className="text-primary">.</span></h1>
        </motion.div>
        <div className="mt-12">
          <AvailabilityManager />
        </div>
      </div>
      <Footer />
    </div>
  );
}
