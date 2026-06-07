import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, Film, Sliders, Headphones, Music, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const serviceKeys = [
  { icon: Mic,       titleKey: 'svc_recording_title', descKey: 'svc_recording_desc', tag: '01' },
  { icon: Sliders,   titleKey: 'svc_beats_title',     descKey: 'svc_beats_desc',     tag: '02' },
  { icon: Headphones,titleKey: 'svc_mixing_title',    descKey: 'svc_mixing_desc',    tag: '03' },
  { icon: Film,      titleKey: 'svc_video_title',     descKey: 'svc_video_desc',     tag: '04' },
  { icon: Star,      titleKey: 'svc_management_title',descKey: 'svc_management_desc',tag: '05' },
];

export default function ServicesSection() {
  const { t } = useTranslation();
  return (
    <section id="services" className="py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">
            {t('services_label')}
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            {t('services_heading')}<span className="text-primary">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {serviceKeys.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <Link to="/services" key={svc.titleKey} className="block">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-background p-8 group hover:bg-card transition-colors duration-300 cursor-pointer h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-sm bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground/40">{svc.tag}</span>
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {t(svc.titleKey)}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {t(svc.descKey)}
                </p>
              </motion.div>
              </Link>
            );
          })}

          {/* CTA Tile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="bg-primary p-8 flex flex-col justify-between"
          >
            <p className="font-mono text-xs tracking-widest uppercase text-primary-foreground/70 mb-6">
              {t('services_cta_label')}
            </p>
            <div>
              <h3 className="font-heading font-bold text-2xl text-primary-foreground mb-6">
                {t('services_cta_title')}
              </h3>
              <Link
                to="/booking"
                className="inline-block px-6 py-3 bg-primary-foreground text-primary font-mono text-xs tracking-widest uppercase hover:bg-primary-foreground/90 transition-colors duration-300 rounded-sm"
              >
                {t('services_cta_btn')}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}