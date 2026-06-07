import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Check, ArrowRight, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Prices are numbers only; labels come from i18n
const LEISTUNGEN_CONFIG = [
  {
    gruppeKey: 'rechner_gruppe_recording',
    items: [
      { id: 'recording_single', labelKey: 'rechner_item_rec_single', descKey: 'rechner_item_rec_single_desc', preis: [190, 350] },
      { id: 'recording_ep',     labelKey: 'rechner_item_rec_ep',     descKey: 'rechner_item_rec_ep_desc',     preis: [700, 1400] },
      { id: 'recording_album',  labelKey: 'rechner_item_rec_album',  descKey: 'rechner_item_rec_album_desc',  preis: [2500, 5000] },
      { id: 'custom_beat',      labelKey: 'rechner_item_beat',       descKey: 'rechner_item_beat_desc',       preis: [250, 800] },
    ],
  },
  {
    gruppeKey: 'rechner_gruppe_mixing',
    items: [
      { id: 'mix_single', labelKey: 'rechner_item_mix_single', descKey: 'rechner_item_mix_single_desc', preis: [85, 150] },
      { id: 'mix_ep',     labelKey: 'rechner_item_mix_ep',     descKey: 'rechner_item_mix_ep_desc',     preis: [300, 600] },
      { id: 'mix_album',  labelKey: 'rechner_item_mix_album',  descKey: 'rechner_item_mix_album_desc',  preis: [700, 1500] },
    ],
  },
  {
    gruppeKey: 'rechner_gruppe_mastering',
    items: [
      { id: 'master_single', labelKey: 'rechner_item_master_single', descKey: 'rechner_item_master_single_desc', preis: [65, 100] },
      { id: 'master_ep',     labelKey: 'rechner_item_master_ep',     descKey: 'rechner_item_master_ep_desc',     preis: [220, 400] },
      { id: 'master_album',  labelKey: 'rechner_item_master_album',  descKey: 'rechner_item_master_album_desc',  preis: [450, 900] },
    ],
  },
  {
    gruppeKey: 'rechner_gruppe_video',
    items: [
      { id: 'lyric_video', labelKey: 'rechner_item_lyric',      descKey: 'rechner_item_lyric_desc',      preis: [150, 350] },
      { id: 'mv_basic',    labelKey: 'rechner_item_mv_basic',   descKey: 'rechner_item_mv_basic_desc',   preis: [800, 1800] },
      { id: 'mv_premium',  labelKey: 'rechner_item_mv_premium', descKey: 'rechner_item_mv_premium_desc', preis: [2500, 6000] },
    ],
  },
  {
    gruppeKey: 'rechner_gruppe_management',
    items: [
      { id: 'mgmt_starter', labelKey: 'rechner_item_mgmt_starter', descKey: 'rechner_item_mgmt_starter_desc', preis: [300, 300],   unitKey: 'rechner_per_month' },
      { id: 'mgmt_pro',     labelKey: 'rechner_item_mgmt_pro',     descKey: 'rechner_item_mgmt_pro_desc',     preis: [700, 700],   unitKey: 'rechner_per_month' },
      { id: 'mgmt_full',    labelKey: 'rechner_item_mgmt_full',    descKey: 'rechner_item_mgmt_full_desc',    preis: [1500, 1500], unitKey: 'rechner_per_month' },
    ],
  },
];

const RABATT_KEYS = [
  { labelKey: 'rechner_discount_none',    value: 0 },
  { labelKey: 'rechner_discount_newcomer',value: 0.10 },
  { labelKey: 'rechner_discount_regular', value: 0.15 },
  { labelKey: 'rechner_discount_bundle',  value: 0.20 },
];

export default function StudioRechner() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState({});
  const [rabatt, setRabatt] = useState(0);
  const [open, setOpen] = useState(true);

  const toggle = (id) => {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  };

  const allItems = LEISTUNGEN_CONFIG.flatMap((g) => g.items);
  const selectedItems = useMemo(() => allItems.filter((item) => selected[item.id]), [selected]);

  const { min, max } = useMemo(() => {
    const rawMin = selectedItems.reduce((s, i) => s + i.preis[0], 0);
    const rawMax = selectedItems.reduce((s, i) => s + i.preis[1], 0);
    return { min: Math.round(rawMin * (1 - rabatt)), max: Math.round(rawMax * (1 - rabatt)) };
  }, [selectedItems, rabatt]);

  const formatPrice = (n) => n.toLocaleString('de-DE') + ' €';

  return (
    <section className="px-6 md:px-10 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-10">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">{t('rechner_label')}</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight flex items-center gap-3">
            <Calculator className="w-8 h-8 text-primary" />
            {t('rechner_heading')}<span className="text-primary">.</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-3 max-w-xl">{t('rechner_subheading')}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {LEISTUNGEN_CONFIG.map((gruppe, gi) => (
              <motion.div key={gruppe.gruppeKey} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: gi * 0.07 }} className="bg-card/60 border border-border rounded-sm overflow-hidden">
                <button onClick={() => setOpen(open === gi ? null : gi)} className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-colors">
                  <span className="font-mono text-xs tracking-widest uppercase text-primary">{t(gruppe.gruppeKey)}</span>
                  {open === gi ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                </button>
                <AnimatePresence initial={false}>
                  {open === gi && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="px-5 pb-4 space-y-2 border-t border-border/50">
                        {gruppe.items.map((item) => {
                          const isSelected = !!selected[item.id];
                          const unitLabel = item.unitKey ? ' ' + t(item.unitKey) : '';
                          return (
                            <button key={item.id} onClick={() => toggle(item.id)} className={`w-full flex items-center gap-4 px-4 py-3 rounded-sm text-left transition-all duration-200 ${isSelected ? 'bg-primary/10 border border-primary/40' : 'bg-background/40 border border-transparent hover:border-border hover:bg-muted/30'}`}>
                              <div className={`w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 transition-all ${isSelected ? 'bg-primary border-primary' : 'border-border'}`}>
                                {isSelected && <Check className="w-3 h-3 text-white" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-heading font-semibold text-sm text-foreground">{t(item.labelKey)}</p>
                                <p className="font-mono text-xs text-muted-foreground mt-0.5">{t(item.descKey)}</p>
                              </div>
                              <span className="font-mono text-xs text-primary shrink-0">
                                {item.preis[0] === item.preis[1]
                                  ? `${formatPrice(item.preis[0])}${unitLabel}`
                                  : `${formatPrice(item.preis[0])} – ${formatPrice(item.preis[1])}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-card border border-border rounded-sm p-6 flex flex-col gap-5">
                <div>
                  <p className="font-mono text-xs tracking-widest uppercase text-primary mb-1">{t('rechner_estimate')}</p>
                  <p className="font-mono text-xs text-muted-foreground">{t('rechner_estimate_sub')}</p>
                </div>

                <div className="space-y-2 min-h-[80px]">
                  {selectedItems.length === 0 ? (
                    <p className="font-body text-sm text-muted-foreground/50 italic">{t('rechner_empty')}</p>
                  ) : (
                    selectedItems.map((item) => (
                      <div key={item.id} className="flex justify-between items-start gap-2">
                        <span className="font-body text-xs text-foreground/80 leading-snug">{t(item.labelKey)}</span>
                        <span className="font-mono text-xs text-primary shrink-0">
                          {item.preis[0] === item.preis[1] ? formatPrice(item.preis[0]) : `${formatPrice(item.preis[0])}–${formatPrice(item.preis[1])}`}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {selectedItems.length > 0 && (
                  <div className="border-t border-border/50 pt-4">
                    <p className="font-mono text-xs text-muted-foreground mb-2 uppercase tracking-wider">{t('rechner_discount')}</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {RABATT_KEYS.map((r) => (
                        <button key={r.value} onClick={() => setRabatt(r.value)} className={`font-mono text-[10px] px-2 py-1.5 rounded-sm border transition-all ${rabatt === r.value ? 'bg-primary/15 border-primary/50 text-primary' : 'border-border text-muted-foreground hover:border-primary/30'}`}>
                          {t(r.labelKey)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t border-border pt-4">
                  {selectedItems.length === 0 ? (
                    <p className="font-mono text-2xl font-bold text-muted-foreground/30">– €</p>
                  ) : (
                    <>
                      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">{t('rechner_total')}</p>
                      <p className="font-heading font-bold text-2xl text-foreground">
                        {min === max ? formatPrice(min) : `${formatPrice(min)} – ${formatPrice(max)}`}
                      </p>
                      {rabatt > 0 && (
                        <p className="font-mono text-xs text-green-400 mt-1">
                          {t('rechner_incl_discount', { pct: Math.round(rabatt * 100) })}
                        </p>
                      )}
                    </>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Link to="/booking" className="w-full flex items-center justify-center gap-2 font-mono text-xs tracking-widest uppercase py-3 px-4 rounded-sm bg-primary text-white hover:bg-primary/90 transition-colors">
                    {t('rechner_book')} <ArrowRight className="w-3 h-3" />
                  </Link>
                  {selectedItems.length > 0 && (
                    <button onClick={() => { setSelected({}); setRabatt(0); }} className="w-full flex items-center justify-center gap-2 font-mono text-xs tracking-widest uppercase py-2.5 px-4 rounded-sm border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors">
                      <RotateCcw className="w-3 h-3" /> {t('rechner_reset')}
                    </button>
                  )}
                </div>

                <p className="font-mono text-[10px] text-muted-foreground/40 leading-relaxed">{t('rechner_vat')}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}