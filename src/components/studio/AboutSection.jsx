import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function AboutSection() {
  const { t } = useTranslation();

  const { data: aboutContents = [] } = useQuery({
    queryKey: ['page-content-about'],
    queryFn: () => base44.entities.PageContent.filter({ page: 'about' }),
  });

  // Team members built purely from DB
  const teamKeys = ['about_fadi', 'about_emy', 'about_petros', 'about_alex'];
  const teamMembers = teamKeys
    .map(key => {
      const entry = aboutContents.find(c => c.section_key === key);
      if (!entry?.title) return null;
      return {
        name: entry.title,
        role: entry.subtitle || '',
        photo: entry.image_url || null,
        initial: entry.title.charAt(0),
      };
    })
    .filter(Boolean);

  // Fallback to i18n team if DB has no entries yet
  const fallbackTeam = [
    { name: t('team_fadi_name'), role: t('team_fadi_role'), initial: 'F', photo: null },
    { name: t('team_emy_name'), role: t('team_emy_role'), initial: 'E', photo: null },
    { name: t('team_petros_name'), role: t('team_petros_role'), initial: 'P', photo: null },
    { name: t('team_alex_name'), role: t('team_alex_role'), initial: 'A', photo: null },
  ];

  const displayTeam = teamMembers.length > 0 ? teamMembers : fallbackTeam;

  return (
    <section id="about" className="px-6 md:px-10 py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">{t('about_section_label')}</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight">
            {t('about_section_heading')}<span className="text-primary">.</span>
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-xl leading-relaxed">
            {t('about_section_body')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {displayTeam.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-sm overflow-hidden"
            >
              {member.photo ? (
                <img src={member.photo} alt={member.name} className="w-full aspect-[3/4] object-cover object-top" />
              ) : (
                <div className="w-full aspect-[3/4] bg-muted flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-heading font-bold text-primary text-xl">{member.initial}</span>
                  </div>
                </div>
              )}
              <div className="p-4">
                <p className="font-heading font-semibold text-sm text-foreground leading-tight">{member.name}</p>
                <p className="font-mono text-xs text-primary mt-0.5">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <Link
          to="/about"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-primary hover:text-foreground transition-colors"
        >
          {t('about_section_link')} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}