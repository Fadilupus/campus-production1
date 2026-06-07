import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';

const COLORS = [
  'from-orange-500/20 to-transparent',
  'from-blue-500/20 to-transparent',
  'from-purple-500/20 to-transparent',
  'from-green-500/20 to-transparent',
  'from-yellow-500/20 to-transparent',
  'from-pink-500/20 to-transparent',
];

const LOGOS = [
  { name: 'Spotify', icon: '🎵' },
  { name: 'Apple Music', icon: '🍎' },
  { name: 'SoundCloud', icon: '☁️' },
  { name: 'YouTube Music', icon: '▶️' },
  { name: 'Tidal', icon: '🌊' },
  { name: 'Deezer', icon: '🎧' },
  { name: 'Amazon Music', icon: '📦' },
  { name: 'Bandcamp', icon: '🎸' },
];

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
      ))}
    </div>
  );
}

const SERVICE_LABELS = {
  recording: 'Recording',
  mixing: 'Mixing',
  mastering: 'Mastering',
  beats: 'Beats',
  online: 'Online Mix & Master',
  musikvideo: 'Musikvideo',
  management: 'Management',
  beratung: 'Beratung',
};

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef(null);

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews-approved'],
    queryFn: () => base44.entities.Review.filter({ status: 'approved' }, '-created_date', 20),
  });

  const startAutoplay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % Math.max(reviews.length, 1));
    }, 5000);
  };

  useEffect(() => {
    if (reviews.length > 0) {
      setCurrent(0);
      startAutoplay();
    }
    return () => clearInterval(intervalRef.current);
  }, [reviews.length]);

  const go = (dir) => {
    clearInterval(intervalRef.current);
    setDirection(dir);
    setCurrent((prev) => (prev + dir + reviews.length) % reviews.length);
    startAutoplay();
  };

  if (reviews.length === 0) return null;

  const r = reviews[current];
  const color = COLORS[current % COLORS.length];

  // Build avatar initials from client_name
  const initials = r.client_name
    ? r.client_name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : '??';

  return (
    <section className="px-6 md:px-10 py-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Kundenstimmen</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight">
            Was Künstler sagen<span className="text-primary">.</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={r.id}
              custom={direction}
              variants={{
                enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
                center: { opacity: 1, x: 0 },
                exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="bg-card border border-border rounded-sm p-8 md:p-12 relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${color} pointer-events-none`} />
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10" />

              <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
                <div className="space-y-6">
                  <StarRating count={r.rating} />
                  <p className="font-body text-lg md:text-xl text-foreground leading-relaxed">
                    „{r.comment}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                      <span className="font-heading font-bold text-sm text-primary">{initials}</span>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-foreground">{r.client_name}</p>
                      {r.service_type && (
                        <p className="font-mono text-xs text-muted-foreground">
                          {SERVICE_LABELS[r.service_type] || r.service_type}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    clearInterval(intervalRef.current);
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                    startAutoplay();
                  }}
                  className={`h-1 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-primary' : 'w-4 bg-border hover:bg-muted-foreground/40'}`}
                />
              ))}
            </div>
            {reviews.length > 1 && (
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  className="w-10 h-10 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => go(1)}
                  className="w-10 h-10 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Platform Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground text-center mb-8">
            Unsere Produktionen auf allen Plattformen
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {LOGOS.map((logo, i) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
              >
                <span className="text-xl">{logo.icon}</span>
                <span className="font-mono text-xs tracking-wider">{logo.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}