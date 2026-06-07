import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const SERVICE_OPTIONS = [
  { value: 'recording', label: 'Recording' },
  { value: 'mixing', label: 'Mixing' },
  { value: 'mastering', label: 'Mastering' },
  { value: 'production', label: 'Produktion' },
  { value: 'beats', label: 'Beat-Produktion' },
  { value: 'online', label: 'Online Mix & Master' },
  { value: 'musikvideo', label: 'Musikvideo' },
  { value: 'management', label: 'Artist Management' },
  { value: 'beratung', label: 'Beratung' },
];

export default function ReviewForm() {
  const [form, setForm] = useState({ client_name: '', rating: 5, comment: '', service_type: '' });
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await base44.entities.Review.create({ ...form, status: 'pending' });
    setSaving(false);
    setSent(true);
    toast.success('Bewertung eingereicht! Wird nach Prüfung veröffentlicht.');
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-primary" />
        <p className="font-heading font-bold text-lg">Danke für deine Bewertung!</p>
        <p className="font-body text-sm text-muted-foreground">Sie wird nach Prüfung veröffentlicht.</p>
        <Button variant="outline" size="sm" className="font-mono text-xs mt-2"
          onClick={() => { setSent(false); setForm({ client_name: '', rating: 5, comment: '', service_type: '' }); }}>
          Neue Bewertung
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          value={form.client_name}
          onChange={e => setForm(p => ({ ...p, client_name: e.target.value }))}
          required placeholder="Dein Name" className="bg-background border-border font-body"
        />
        <Select value={form.service_type} onValueChange={v => setForm(p => ({ ...p, service_type: v }))}>
          <SelectTrigger className="bg-background border-border font-mono text-sm">
            <SelectValue placeholder="Service wählen" />
          </SelectTrigger>
          <SelectContent>
            {SERVICE_OPTIONS.map(o => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Star rating */}
      <div>
        <p className="font-mono text-xs text-muted-foreground mb-2 uppercase tracking-wider">Bewertung</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(star => (
            <button key={star} type="button" onClick={() => setForm(p => ({ ...p, rating: star }))}>
              <Star className={`w-6 h-6 transition-colors ${star <= form.rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
            </button>
          ))}
        </div>
      </div>

      <Textarea
        value={form.comment}
        onChange={e => setForm(p => ({ ...p, comment: e.target.value }))}
        required rows={4} placeholder="Deine Erfahrung mit uns..."
        className="bg-background border-border font-body resize-none"
      />

      <Button type="submit" disabled={saving} className="font-mono text-sm gap-2 w-full h-11">
        {saving ? 'Wird eingereicht...' : 'Bewertung einreichen'}
      </Button>
    </form>
  );
}