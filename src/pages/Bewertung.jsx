import React from 'react';
import Navigation from '@/components/studio/Navigation';
import ReviewForm from '@/components/studio/ReviewForm';
import Footer from '@/components/studio/Footer';
import { motion } from 'framer-motion';

export default function Bewertung() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Bewertung</p>
          <h1 className="font-heading font-bold text-4xl tracking-tight">
            Deine Meinung<span className="text-primary">.</span>
          </h1>
          <p className="text-muted-foreground mt-4 mb-12">Teile deine Erfahrung mit uns.</p>
          <ReviewForm />
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
