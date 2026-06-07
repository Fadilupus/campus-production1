import React from 'react';
import Navigation from '@/components/studio/Navigation';
import Footer from '@/components/studio/Footer';
import { motion } from 'framer-motion';

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading font-bold text-4xl tracking-tight mb-8">
            Impressum<span className="text-primary">.</span>
          </h1>
          <div className="space-y-6 text-muted-foreground">
            <div>
              <h2 className="font-heading font-bold text-xl text-foreground mb-2">Angaben gemäß § 5 TMG</h2>
              <p>CAMPUS.PRODUCTION<br />Musterstraße 42<br />10115 Berlin<br />Deutschland</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl text-foreground mb-2">Kontakt</h2>
              <p>Telefon: +49 123 456 789<br />E-Mail: info@campus-production.de</p>
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl text-foreground mb-2">Haftungsausschluss</h2>
              <p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.</p>
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
