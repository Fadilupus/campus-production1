import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Settings } from 'lucide-react';


const categoryLabels = {
  console: 'Konsole',
  microphone: 'Mikrofon',
  preamp: 'Vorverstärker',
  compressor: 'Kompressor',
  equalizer: 'Equalizer',
  reverb: 'Hall',
  monitor: 'Monitor',
  converter: 'Wandler',
  instrument: 'Instrument',
  other: 'Sonstiges',
};

export default function EquipmentSection({ consoleImage = 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&h=600&fit=crop' }) {
  const { data: equipment = [] } = useQuery({
    queryKey: ['equipment'],
    queryFn: () => base44.entities.Equipment.list('display_order', 50),
  });

  const displayGear = equipment;

  return (
    <Link to="/equipment" className="block">
    <section id="equipment" className="py-32 px-6 md:px-10 cursor-pointer">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">
            03 — Equipment
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            Das Werkzeug<span className="text-primary">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Gear List */}
          <div className="md:col-span-5 space-y-1">
            {displayGear.map((item, i) => (
              <motion.div
                key={item.name + i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex items-center gap-4 p-4 hover:bg-muted/50 rounded-sm transition-colors duration-300 border-b border-border/50"
              >
                <div className="w-8 h-8 rounded-sm bg-muted flex items-center justify-center shrink-0">
                  <Settings className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-semibold text-sm text-foreground truncate">
                    {item.name}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.brand || categoryLabels[item.category] || item.category}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground/50 uppercase tracking-wider shrink-0">
                  {categoryLabels[item.category] || item.category}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Gear Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-7 relative"
          >
            <div className="sticky top-28 rounded-sm overflow-hidden">
              <img
                src={consoleImage}
                alt="Vintage Fader auf analogem Mischpult"
                className="w-full h-[400px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-background/20 to-transparent" />
              {/* Glassmorphism Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-sm bg-background/40 backdrop-blur-xl border border-border/30">
                <p className="font-mono text-xs tracking-widest uppercase text-primary mb-2">
                  Signal Chain
                </p>
                <p className="font-body text-sm text-foreground/80">
                  Jedes Stück wurde sorgfältig ausgewählt und gewartet, um den reinsten Signalweg zu garantieren.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    </Link>
  );
}