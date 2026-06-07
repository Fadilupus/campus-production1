import React from 'react';
import Navigation from '@/components/studio/Navigation';
import ContactQuickForm from '@/components/studio/ContactQuickForm';
import Footer from '@/components/studio/Footer';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Kontakt</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            {t('contact_heading')}<span className="text-primary">.</span>
          </h1>
          <p className="text-muted-foreground mt-4">{t('contact_sub')}</p>
        </motion.div>
        <ContactQuickForm />
      </div>
      <Footer />
    </div>
  );
}
