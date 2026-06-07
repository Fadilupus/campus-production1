import React from 'react';
import Navigation from '@/components/studio/Navigation';
import Footer from '@/components/studio/Footer';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Dashboard</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            Mein Bereich<span className="text-primary">.</span>
          </h1>
          <p className="text-muted-foreground mt-4 mb-12">Verwalte deine Buchungen und Einstellungen.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/booking" className="p-8 border border-border hover:border-primary transition-colors group">
              <p className="font-mono text-xs tracking-widest uppercase text-primary mb-3">01</p>
              <h3 className="font-heading font-bold text-xl mb-2 group-hover:text-primary transition-colors">Neue Buchung</h3>
              <p className="text-muted-foreground text-sm">Buche eine neue Studiosession.</p>
            </Link>
            <Link to="/booking/manage" className="p-8 border border-border hover:border-primary transition-colors group">
              <p className="font-mono text-xs tracking-widest uppercase text-primary mb-3">02</p>
              <h3 className="font-heading font-bold text-xl mb-2 group-hover:text-primary transition-colors">Buchungen verwalten</h3>
              <p className="text-muted-foreground text-sm">Zeige und verwalte deine Buchungen.</p>
            </Link>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
