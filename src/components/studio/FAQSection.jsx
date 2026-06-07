import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Wie läuft eine Recording-Session ab?',
    a: 'Du buchst einen Termin über unser Buchungsformular. Am Tag der Session stehst du dir in unserer voll ausgestatteten Booth zur Verfügung – inklusive Betreuung durch einen unserer Engineers. Nach der Aufnahme folgt auf Wunsch Mix & Master.',
  },
  {
    q: 'Was kostet eine Stunde im Tonstudio?',
    a: 'Die Preise variieren je nach gewähltem Paket und Service. Eine grobe Orientierung findest du in unserem Preisbereich auf der Startseite. Für ein individuelles Angebot kannst du uns jederzeit kontaktieren.',
  },
  {
    q: 'Kann ich auch Mixing & Mastering online beauftragen?',
    a: 'Ja! Du sendest uns deine Stems oder Rohaufnahmen, wir übernehmen den Rest. Alles wird digital übergeben – schnell und weltweit.',
  },
  {
    q: 'Wie viele Revisionen sind inbegriffen?',
    a: 'Das hängt vom gebuchten Paket ab. Standardmäßig sind 2–3 Revisionen enthalten. Weitere können als Add-on hinzugebucht werden.',
  },
  {
    q: 'Wie lange dauert es bis ich mein fertiges Produkt bekomme?',
    a: 'Die Lieferzeit beträgt je nach Service zwischen 3 und 14 Werktagen. Bei Express-Projekten sprechen wir das individuell ab.',
  },
  {
    q: 'Bietet ihr auch Beat-Produktion an?',
    a: 'Ja, wir produzieren Custom Beats für alle Genres. Ob Trap, Drill, R&B oder Pop – wir passen den Sound deiner Musik an.',
  },
  {
    q: 'Kann ich eine kostenlose Beratung buchen?',
    a: 'Absolut! Wähle bei der Buchung einfach den Service "Beratung" aus. Das erste Gespräch ist kostenlos und hilft uns, dein Projekt besser zu verstehen.',
  },
  {
    q: 'Habt ihr Erfahrung mit Musikvideos?',
    a: 'Ja, unser Videograf Alex arbeitet professionell mit Künstlern zusammen und sorgt für hochwertige visuelle Produktionen – von Konzept bis Schnitt.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-20 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-3">FAQ</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight">
            Häufige Fragen<span className="text-primary">.</span>
          </h2>
          <p className="font-body text-muted-foreground mt-3">
            Alles was du wissen musst – bevor du uns kontaktierst.
          </p>
        </motion.div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="border border-border rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left bg-card hover:bg-muted/30 transition-colors"
              >
                <span className="font-body font-medium text-sm text-foreground pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-primary shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 py-4 border-t border-border bg-background">
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}