import React from 'react';
import Navigation from '@/components/studio/Navigation';
import Footer from '@/components/studio/Footer';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function BlogPost() {
  const { slug } = useParams();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/blog" className="font-mono text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors">
            ← Zurück zum Blog
          </Link>
          <h1 className="font-heading font-bold text-4xl mt-8 tracking-tight">
            Beitrag: {slug}<span className="text-primary">.</span>
          </h1>
          <div className="mt-8 p-8 border border-border text-center">
            <p className="text-muted-foreground">Dieser Beitrag ist noch nicht verfügbar.</p>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
