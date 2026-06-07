import React from 'react';
import Navigation from '@/components/studio/Navigation';
import Footer from '@/components/studio/Footer';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function TeamMemberProfile() {
  const { slug } = useParams();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Team</p>
          <h1 className="font-heading font-bold text-4xl tracking-tight">
            {slug}<span className="text-primary">.</span>
          </h1>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
