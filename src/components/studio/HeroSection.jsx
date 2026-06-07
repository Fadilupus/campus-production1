import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function HeroSection({ contents = [] }) {
  const { t } = useTranslation();
  const get = (key) => contents.find(c => c.section_key === key);

  const heroImage = get('home_hero_image')?.image_url || 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=1600&h=900&fit=crop';
  const tagline = get('home_hero_tagline')?.body || t('hero_tagline');
  const subtitle = get('home_hero_subtitle')?.body || t('hero_subtitle');
  const ctaBook = get('home_hero_cta_book')?.title || t('hero_cta_book');
  const ctaListen = get('home_hero_cta_listen')?.title || t('hero_listen');

  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        {heroImage && (
          <img
            src={heroImage}
            alt="Professional recording studio"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-6">
            {tagline}
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-heading font-bold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight leading-none mb-8"
        >
          <span className="text-foreground">CAMPUS</span>
          <span className="text-primary">.</span>
          <br />
          <span className="text-foreground/20 font-light">PRODUCTION</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="font-body text-lg text-muted-foreground max-w-xl mx-auto mb-12"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <Link
            to="/booking"
            className="px-8 py-4 bg-primary text-primary-foreground font-mono text-sm tracking-widest uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm"
          >
            {ctaBook}
          </Link>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 border border-border text-foreground font-mono text-sm tracking-widest uppercase hover:border-primary hover:text-primary transition-all duration-300 rounded-sm"
          >
            {ctaListen}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </motion.div>

      {/* Playhead Line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-primary/0 via-primary/20 to-primary/0 pointer-events-none" />
    </section>
  );
}