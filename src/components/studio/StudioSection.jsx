import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const STAT_KEYS = ['studio_stats_alben', 'studio_stats_erfahrung', 'studio_stats_samplerate', 'studio_stats_verfueg'];

export default function StudioSection({ 
  studioImage = 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop',
  controlRoomImage = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
  micImage = 'https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?w=400&h=300&fit=crop',
  contents = [] 
}) {
  const getContent = (key) => contents.find(c => c.section_key === key);

  const liveRoom = getContent('studio_liveroom');
  const mic = getContent('studio_mic');
  const controlRoom = getContent('studio_controlroom');

  const stats = STAT_KEYS
    .map(key => {
      const c = getContent(key);
      if (!c?.title) return null;
      return { value: c.title, label: c.subtitle || '' };
    })
    .filter(Boolean);

  return (
    <section id="studio" className="py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">
            01 — Das Studio
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            Die Umgebung<span className="text-primary">.</span>
          </h2>
        </motion.div>

        {/* Main Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {/* Large Image - Live Room */}
          <Link to="/studio" className="md:col-span-8 block group">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-sm h-full"
            >
              <img
                src={liveRoom?.image_url || studioImage}
                alt="Studio Live Room"
                className="w-full h-64 md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                {liveRoom?.title && <p className="font-mono text-xs tracking-widest uppercase text-primary">{liveRoom.title}</p>}
                {liveRoom?.subtitle && <p className="font-body text-sm text-muted-foreground mt-1">{liveRoom.subtitle}</p>}
              </div>
            </motion.div>
          </Link>

          {/* Vertical Image - Mic */}
          <Link to="/studio" className="md:col-span-4 block group">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative overflow-hidden rounded-sm h-full"
            >
              <img
                src={mic?.image_url || micImage}
                alt="Mikrofonierung"
                className="w-full h-64 md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                {mic?.title && <p className="font-mono text-xs tracking-widest uppercase text-primary">{mic.title}</p>}
              </div>
            </motion.div>
          </Link>

          {/* Wide Image - Control Room */}
          <Link to="/studio" className="md:col-span-12 block group">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative overflow-hidden rounded-sm"
            >
              <img
                src={controlRoom?.image_url || controlRoomImage}
                alt="Control Room"
                className="w-full h-64 md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                {controlRoom?.title && <p className="font-mono text-xs tracking-widest uppercase text-primary">{controlRoom.title}</p>}
                {controlRoom?.subtitle && <p className="font-body text-sm text-muted-foreground mt-1">{controlRoom.subtitle}</p>}
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-heading font-bold text-3xl md:text-4xl text-foreground">
                {stat.value}
              </p>
              <p className="font-mono text-xs text-muted-foreground mt-2 tracking-wider uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}