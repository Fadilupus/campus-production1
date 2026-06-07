import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Check, ArrowRight, Mic, Sliders, Headphones, Music, Wifi, Video, Briefcase, PhoneCall, Zap } from 'lucide-react';

const SERVICE_TABS = [
  { id: 'recording',  label: 'Recording',  icon: Mic },
  { id: 'mixing',     label: 'Mixing',     icon: Sliders },
  { id: 'mastering',  label: 'Mastering',  icon: Headphones },
  { id: 'beats',      label: 'Beats',      icon: Music },
  { id: 'online',     label: 'Online',     icon: Wifi },
  { id: 'musikvideo', label: 'Musikvideo', icon: Video },
  { id: 'management', label: 'Management', icon: Briefcase },
  { id: 'beratung',   label: 'Beratung',   icon: PhoneCall },
];

const THEME_STYLES = {
  consulting:   { border: 'border-green-500/40',  badge: 'text-green-400',    btn: 'bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white', glow: 'shadow-green-500/10' },
  newcomer:     { border: 'border-border',        badge: 'text-muted-foreground', btn: 'bg-muted text-muted-foreground hover:bg-primary hover:text-white', glow: '' },
  recommended:  { border: 'border-primary',       badge: 'text-primary',      btn: 'bg-primary text-white hover:bg-primary/80', glow: 'shadow-primary/20' },
  featured:     { border: 'border-primary',       badge: 'text-primary',      btn: 'bg-primary text-white hover:bg-primary/80', glow: 'shadow-primary/20' },
  semipro:      { border: 'border-blue-500/40',   badge: 'text-blue-400',     btn: 'bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white', glow: 'shadow-blue-500/10' },
  label:        { border: 'border-purple-500/40', badge: 'text-purple-400',   btn: 'bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white', glow: 'shadow-purple-500/10' },
};

function getTheme(pkg) {
  if (pkg.color_theme && THEME_STYLES[pkg.color_theme]) return THEME_STYLES[pkg.color_theme];
  if (pkg.is_consulting) return THEME_STYLES.consulting;
  if (pkg.is_featured) return THEME_STYLES.featured;
  return THEME_STYLES.newcomer;
}

function PackageCard({ pkg, index }) {
  const [showExtras, setShowExtras] = useState(false);
  const theme = getTheme(pkg);
  const bookingUrl = `/booking?service=${pkg.service_type}&package=${encodeURIComponent(pkg.title)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className={`relative bg-card border ${theme.border} rounded-sm p-6 flex flex-col gap-4 shadow-lg ${theme.glow}`}
    >
      {/* Badge */}
      {pkg.badge && (
        <span className={`font-mono text-[10px] tracking-widest uppercase ${theme.badge}`}>
          {pkg.badge}
        </span>
      )}

      {/* Featured star */}
      {pkg.is_featured && (
        <div className="absolute top-4 right-4">
          <Zap className="w-4 h-4 text-primary fill-primary" />
        </div>
      )}

      {/* Title + Price */}
      <div>
        <h3 className="font-heading font-bold text-lg text-foreground leading-tight">{pkg.title}</h3>
        <div className="flex items-baseline gap-1.5 mt-1.5">
          <span className={`font-heading font-bold text-2xl ${pkg.is_consulting ? 'text-green-400' : 'text-foreground'}`}>
            {pkg.price}
          </span>
          {pkg.price_unit && (
            <span className="font-mono text-xs text-muted-foreground">{pkg.price_unit}</span>
          )}
        </div>
        {pkg.subtitle && (
          <p className="font-mono text-[11px] text-muted-foreground mt-1">{pkg.subtitle}</p>
        )}
      </div>

      {/* Features */}
      {pkg.features && pkg.features.length > 0 && (
        <ul className="space-y-2 flex-1">
          {pkg.features.map((feat, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <span className="font-body text-xs text-muted-foreground leading-relaxed">{feat}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Extras toggle */}
      {pkg.extras && pkg.extras.length > 0 && (
        <div>
          <button
            onClick={() => setShowExtras(!showExtras)}
            className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60 hover:text-primary transition-colors"
          >
            {showExtras ? '↑ Extras ausblenden' : `+ ${pkg.extras.length} optionale Extras`}
          </button>
          <AnimatePresence>
            {showExtras && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 space-y-1.5 overflow-hidden"
              >
                {pkg.extras.map((ext, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary text-xs shrink-0 mt-0.5">+</span>
                    <span className="font-body text-xs text-muted-foreground/70">{ext}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* CTA */}
      <Link
        to={bookingUrl}
        className={`mt-auto inline-flex items-center justify-center gap-2 font-mono text-xs tracking-widest uppercase py-2.5 px-4 rounded-sm transition-all duration-300 ${theme.btn}`}
      >
        Jetzt buchen <ArrowRight className="w-3 h-3" />
      </Link>
    </motion.div>
  );
}

export default function PricingComparison() {
  const [activeService, setActiveService] = useState('recording');

  const { data: packages = [], isLoading } = useQuery({
    queryKey: ['service-packages', activeService],
    queryFn: () => base44.entities.ServicePackage.filter({ service_type: activeService, is_active: true }, 'display_order', 20),
  });

  return (
    <section className="px-6 md:px-10 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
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
              Pakete im Vergleich<span className="text-primary">.</span>
            </h2>
            <p className="font-body text-sm text-muted-foreground mt-2">Wähle deinen Service – wir zeigen dir die passenden Pakete.</p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-primary hover:text-foreground transition-colors shrink-0"
          >
            Alle Services <ArrowRight className="w-3 h-3" />
          </Link>
        </motion.div>

        {/* Service Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {SERVICE_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveService(tab.id)}
                className={`inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase px-4 py-2 rounded-sm border transition-all duration-300 ${
                  activeService === tab.id
                    ? 'bg-primary text-white border-primary'
                    : 'bg-card border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Packages Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-card border border-border rounded-sm p-6 h-64 animate-pulse" />
            ))}
          </div>
        ) : packages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 border border-dashed border-border rounded-sm"
          >
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Keine Pakete verfügbar</p>
            <Link to={`/booking?service=${activeService}`} className="inline-flex items-center gap-2 mt-4 font-mono text-xs text-primary hover:text-foreground transition-colors">
              Direkt anfragen <ArrowRight className="w-3 h-3" />
            </Link>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {packages.map((pkg, i) => (
                <PackageCard key={pkg.id} pkg={pkg} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="font-mono text-xs text-muted-foreground/50 mt-8"
        >
          Alle Preise netto zzgl. 19 % MwSt. · Stundensatz 65–120 €/Std.
        </motion.p>
      </div>
    </section>
  );
}