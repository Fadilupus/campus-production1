import React from 'react';
import Navigation from '@/components/studio/Navigation';
import Footer from '@/components/studio/Footer';
import { motion } from 'framer-motion';

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading font-bold text-4xl tracking-tight mb-8">
            Datenschutzerklärung<span className="text-primary">.</span>
          </h1>
          <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
            <h2 className="font-heading font-bold text-xl text-foreground">1. Datenschutz auf einen Blick</h2>
            <p>Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen.</p>
            <h2 className="font-heading font-bold text-xl text-foreground">2. Allgemeine Hinweise und Pflichtinformationen</h2>
            <p>Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
            <h2 className="font-heading font-bold text-xl text-foreground">3. Datenerfassung auf dieser Website</h2>
            <p>Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.</p>
            <h2 className="font-heading font-bold text-xl text-foreground">4. Kontakt</h2>
            <p>Bei Fragen zum Datenschutz wenden Sie sich bitte an: info@campus-production.de</p>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
