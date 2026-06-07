import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const HIGHLIGHTS = [
  {
    badge: 'Einstieg',
    badgeColor: 'text-green-400',
    title: 'Erstberatung',
    price: 'kostenlos',
    unit: '/ 30 Min.',
    desc: 'Projektbesprechung, Paket-Empfehlung & Studio-Besichtigung. Keine Verpflichtung.',
    consulting: true,
  },
  {
    badge: 'Newcomer',
    badgeColor: 'text-muted-foreground',
    title: 'Starter Single',
    price: '190 – 350 €',
    unit: '/ Song',
    desc: 'Recording, Mixing & Mastering inkl. WAV + MP3. 2 Revisionen · 5–7 Tage.',
  },
  {
    badge: 'Beliebtestes Paket',
    badgeColor: 'text-primary',
    title: 'EP-Produktion',
    price: '900 – 1.800 €',
    unit: '/ 4–5 Songs',
    desc: 'Full Recording, Mixing & Mastering + ~25 % Mengenrabatt. 3–4 Wochen.',
    featured: true,
  },
  {
    badge: 'Label',
    badgeColor: 'text-purple-400',
    title: 'Full Production',
    price: 'ab 5.000 €',
    unit: '/ Projekt',
    desc: 'Komplette Produktion, Live-Musiker-Booking & Dedicated Producer/Engineer.',
  },
];

export default function PricingOverview() {
  return (
    <section className="px-6 md:px-10 py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Preise & Pakete</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight">
              Transparente Preise<span className="text-primary">.</span>
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-primary hover:text-foreground transition-colors"
          >
            Alle Pakete ansehen <ArrowRight className="w-3 h-3" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-card border rounded-sm p-6 flex flex-col gap-3 ${card.featured ? 'border-primary' : 'border-border'}`}
            >
              <span className={`font-mono text-xs uppercase tracking-wider ${card.badgeColor}`}>{card.badge}</span>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{card.title}</h3>
                <div className="flex items-baseline gap-1.5">
                  <span className={`font-heading font-bold text-xl ${card.consulting ? 'text-green-400' : 'text-foreground'}`}>{card.price}</span>
                  <span className="font-mono text-xs text-muted-foreground">{card.unit}</span>
                </div>
              </div>
              <p className="font-body text-xs text-muted-foreground leading-relaxed flex-1">{card.desc}</p>
              <Link
                to="/services"
                className="font-mono text-xs text-primary hover:text-foreground transition-colors flex items-center gap-1 mt-auto"
              >
                Details <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="font-mono text-xs text-muted-foreground/50 mt-8"
        >
          Alle Preise netto zzgl. 19 % MwSt. · Stundensatz 65–120 €/Std.
        </motion.p>
      </div>
    </section>
  );
}