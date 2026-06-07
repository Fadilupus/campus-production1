import React from 'react';
import Navigation from '@/components/studio/Navigation';
import Footer from '@/components/studio/Footer';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Blog() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">{t('blog_label')}</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            {t('blog_heading')}<span className="text-primary">.</span>
          </h1>
          <div className="mt-16 p-12 border border-border text-center">
            <p className="text-muted-foreground">Bald verfügbar — Bleib gespannt!</p>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
