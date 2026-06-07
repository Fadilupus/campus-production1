import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function ContactQuickForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const res = await base44.functions.invoke('sendContactMessage', { ...form, subject: 'Schnellanfrage von der Startseite' });
    setSending(false);
    if (res.data?.success) {
      setSent(true);
      toast.success('Nachricht gesendet!');
    } else {
      toast.error('Fehler beim Senden.');
    }
  };

  return (
    <section className="py-20 px-6 md:px-10 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-3">Kontakt</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tight">
            Hast du eine Frage<span className="text-primary">?</span>
          </h2>
          <p className="font-body text-muted-foreground mt-3">Schreib uns direkt – wir antworten schnell.</p>
        </motion.div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 py-10"
          >
            <CheckCircle2 className="w-12 h-12 text-primary" />
            <p className="font-heading font-bold text-xl">Nachricht gesendet!</p>
            <p className="font-body text-muted-foreground text-sm">Wir melden uns so schnell wie möglich.</p>
            <Button variant="outline" size="sm" className="font-mono text-xs mt-2"
              onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}>
              Neue Nachricht
            </Button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input value={form.name} onChange={set('name')} required placeholder="Dein Name" className="bg-background border-border font-body" />
              <Input value={form.email} onChange={set('email')} required type="email" placeholder="deine@email.de" className="bg-background border-border font-body" />
            </div>
            <Textarea value={form.message} onChange={set('message')} required rows={4} placeholder="Deine Frage oder Nachricht..." className="bg-background border-border font-body resize-none" />
            <div className="flex justify-center">
              <Button type="submit" disabled={sending} className="font-mono text-sm gap-2 px-8 h-11">
                <Send className="w-4 h-4" />
                {sending ? 'Wird gesendet...' : 'Absenden'}
              </Button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}