import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function CTASection({ contents = [] }) {
  const { t } = useTranslation();
  const bgImage = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&h=900&fit=crop';
  const get = (key) => contents.find(c => c.section_key === key);

  const heading1 = get('home_cta_heading1')?.title || t('cta_heading_1');
  const heading2 = get('home_cta_heading2')?.title || t('cta_heading_2');
  const body = get('home_cta_body')?.body || t('cta_body');
  const btnLabel = get('home_cta_btn')?.title || t('cta_book');

  return (
    <section className="py-32 px-6 md:px-10">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-6">
            {t('cta_label')}
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight mb-8">
            {heading1}<br />
            {heading2}<span className="text-primary">?</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto mb-12">
            {body}
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground font-mono text-sm tracking-widest uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm group"
          >
            {btnLabel}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}