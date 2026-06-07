import React from 'react';
import { motion } from 'framer-motion';
import { Lock, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const DEPOSIT_RATE = 0.3;

const SERVICE_PRICES = {
  recording: 150,
  musikvideo: 500,
  beats: 200,
  mixing: 120,
  mastering: 80,
  management: 300,
};

export default function PaymentStep({ service, paymentMethod, setPaymentMethod }) {
  const { t } = useTranslation();
  const total = SERVICE_PRICES[service] || 150;
  const deposit = Math.round(total * DEPOSIT_RATE);

  const methods = [
    { id: 'paypal', label: t('payment_paypal_method'), icon: '🅿', desc: t('payment_paypal_desc') },
    { id: 'bar',    label: t('payment_bar_method'),    icon: '💵', desc: t('payment_bar_desc') },
  ];

  return (
    <div className="space-y-8">
      <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
        05 — {t('payment_label')}
      </p>

      {/* Price Info */}
      <div className="bg-card border border-border rounded-sm p-6 space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-mono text-xs uppercase text-muted-foreground">{t('payment_service')}</span>
          <span className="font-body text-foreground">{t(`svc_id_${service}`) || service}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-mono text-xs uppercase text-muted-foreground">{t('payment_total')}</span>
          <span className="font-body text-foreground">ab {total} €</span>
        </div>
        <div className="border-t border-border pt-3 flex justify-between items-center">
          <span className="font-mono text-xs uppercase text-primary font-semibold">{t('payment_deposit')}</span>
          <span className="font-heading font-bold text-xl text-primary">{deposit} €</span>
        </div>
        <p className="font-body text-xs text-muted-foreground pt-1">
          {t('payment_deposit_note')}
        </p>
      </div>

      {/* Payment Methods */}
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">{t('payment_label')}</p>
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => setPaymentMethod(m.id)}
            className={`w-full text-left p-4 rounded-sm border transition-all duration-200 flex items-center gap-4 ${
              paymentMethod === m.id
                ? 'border-primary bg-primary/5'
                : 'border-border bg-card hover:border-muted-foreground/40'
            }`}
          >
            <span className="text-2xl">{m.icon}</span>
            <div>
              <p className={`font-heading font-semibold text-sm ${paymentMethod === m.id ? 'text-primary' : 'text-foreground'}`}>
                {m.label}
              </p>
              <p className="font-body text-xs text-muted-foreground">{m.desc}</p>
            </div>
            <div className={`ml-auto w-4 h-4 rounded-full border-2 transition-colors ${
              paymentMethod === m.id ? 'border-primary bg-primary' : 'border-muted-foreground/40'
            }`} />
          </button>
        ))}
      </div>

      {/* PayPal Info */}
      {paymentMethod === 'paypal' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-sm p-6 text-center"
        >
          <p className="font-body text-sm text-muted-foreground">
            {t('payment_paypal_info').split(t('payment_paypal_highlight'))[0]}
            <span className="text-primary font-semibold">{deposit} €</span>
            {t('payment_paypal_info').split(t('payment_paypal_highlight'))[1]}
          </p>
        </motion.div>
      )}

      {/* Barbezahlung Info */}
      {paymentMethod === 'bar' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-sm p-6 text-center"
        >
          <p className="font-body text-sm text-muted-foreground">
            {t('payment_bar_info').split(t('payment_bar_highlight'))[0]}
            <span className="text-primary font-semibold">{t('payment_bar_highlight')}</span>
            {t('payment_bar_info').split(t('payment_bar_highlight'))[1]}
          </p>
        </motion.div>
      )}

      {/* Security Badge */}
      <div className="flex items-center gap-2 text-muted-foreground">
        <Lock className="w-3 h-3 shrink-0" />
        <p className="font-mono text-xs">{t('payment_ssl')}</p>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 p-4 bg-muted/30 border border-border rounded-sm">
        <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <p className="font-body text-xs text-muted-foreground">
          <span className="text-foreground font-medium">{t('payment_hint_title')}</span> {t('payment_hint_body')}
        </p>
      </div>
    </div>
  );
}