import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    try {
      await base44.integrations.Core.SendEmail({
        to: 'info@sonic-arch.studio',
        subject: 'Neue Newsletter-Anmeldung',
        body: `Neue Newsletter-Anmeldung von: ${email}`,
      });
      setStatus('success');
    } catch (err) {
      setErrorMsg('Etwas ist schiefgelaufen. Bitte versuche es erneut.');
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-16 border border-border rounded-sm bg-card/50 p-8 md:p-10"
    >
      {/* Top accent */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-8" />

      <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
        {/* Icon */}
        <div className="shrink-0 w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center">
          <Mail className="w-6 h-6 text-primary" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <p className="font-mono text-xs tracking-widest uppercase text-primary mb-1">Newsletter</p>
          <h3 className="font-heading font-bold text-xl text-foreground mb-1">
            Kein Artikel mehr verpassen
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            Trag dich ein und wir benachrichtigen dich, wenn neue Beiträge erscheinen. Kein Spam, versprochen.
          </p>
        </div>

        {/* Form */}
        <div className="w-full md:w-auto shrink-0">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 font-mono text-sm text-primary"
            >
              <Check className="w-4 h-4" />
              Danke! Du bist dabei.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="deine@email.de"
                className="bg-background border border-border rounded-sm px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors w-full sm:w-64"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-mono text-xs tracking-widest uppercase rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Anmelden'
                )}
              </button>
            </form>
          )}
          {status === 'error' && (
            <p className="font-mono text-xs text-destructive mt-2">{errorMsg}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}