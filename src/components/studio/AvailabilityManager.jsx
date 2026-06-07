import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format, addDays, isBefore } from 'date-fns';
import { de } from 'date-fns/locale';
import { Plus, Trash2, CalendarDays, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];

export default function AvailabilityManager() {
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimes, setSelectedTimes] = useState([]);

  const { data: slots = [], isLoading } = useQuery({
    queryKey: ['availability-admin'],
    queryFn: () => base44.entities.Availability.list('-date', 200),
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      await Promise.all(
        selectedTimes.map(time =>
          base44.entities.Availability.create({ date: selectedDate, time_slot: time, is_booked: false })
        )
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availability-admin'] });
      queryClient.invalidateQueries({ queryKey: ['availability-all'] });
      setSelectedDate('');
      setSelectedTimes([]);
      toast.success('Slots hinzugefügt!');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Availability.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availability-admin'] });
      queryClient.invalidateQueries({ queryKey: ['availability-all'] });
      toast.success('Slot entfernt');
    },
  });

  const toggleTime = (time) => {
    setSelectedTimes(prev =>
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  // Group slots by date
  const slotsByDate = slots.reduce((acc, slot) => {
    if (!acc[slot.date]) acc[slot.date] = [];
    acc[slot.date].push(slot);
    return acc;
  }, {});

  const sortedDates = Object.keys(slotsByDate).sort();
  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="space-y-8">
      {/* Add new slots */}
      <div className="bg-card border border-border rounded-sm p-6 space-y-5">
        <div className="flex items-center gap-2 mb-2">
          <CalendarDays className="w-4 h-4 text-primary" />
          <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Neue freie Kapazitäten eintragen</p>
        </div>

        <div>
          <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-2">Datum</label>
          <input
            type="date"
            value={selectedDate}
            min={today}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full sm:w-48 px-3 py-2 bg-background border border-border rounded-sm font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        {selectedDate && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Uhrzeiten auswählen</label>
            </div>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((time) => {
                const alreadyExists = slots.some(s => s.date === selectedDate && s.time_slot === time);
                const isSelected = selectedTimes.includes(time);
                return (
                  <button
                    key={time}
                    disabled={alreadyExists}
                    onClick={() => toggleTime(time)}
                    className={[
                      'px-3 py-1.5 rounded-sm font-mono text-xs transition-all duration-150',
                      alreadyExists ? 'opacity-30 cursor-not-allowed bg-muted text-muted-foreground' : '',
                      isSelected && !alreadyExists ? 'bg-primary text-primary-foreground' : '',
                      !isSelected && !alreadyExists ? 'border border-border text-muted-foreground hover:border-primary hover:text-primary' : '',
                    ].join(' ')}
                  >
                    {time}
                    {alreadyExists && ' ✓'}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        <Button
          onClick={() => createMutation.mutate()}
          disabled={!selectedDate || selectedTimes.length === 0 || createMutation.isPending}
          className="font-mono text-xs tracking-widest uppercase bg-primary hover:bg-primary/90"
        >
          <Plus className="w-3.5 h-3.5 mr-2" />
          {createMutation.isPending ? 'Speichern…' : `${selectedTimes.length > 0 ? selectedTimes.length + ' ' : ''}Slot${selectedTimes.length !== 1 ? 's' : ''} hinzufügen`}
        </Button>
      </div>

      {/* Existing slots */}
      <div>
        <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-4">Eingetragene Kapazitäten</p>
        {isLoading ? (
          <div className="space-y-2">
            {[1,2,3].map(i => <div key={i} className="h-14 bg-card border border-border rounded-sm animate-pulse" />)}
          </div>
        ) : sortedDates.length === 0 ? (
          <div className="bg-card border border-border rounded-sm p-8 text-center">
            <p className="font-body text-sm text-muted-foreground">Noch keine freien Kapazitäten eingetragen.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedDates.map(date => {
              const dateSlots = slotsByDate[date];
              const isPast = date < today;
              return (
                <div key={date} className={`bg-card border border-border rounded-sm p-4 ${isPast ? 'opacity-40' : ''}`}>
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <p className="font-heading font-semibold text-sm text-foreground">
                      {format(new Date(date + 'T12:00:00'), 'EEEE, dd. MMMM yyyy', { locale: de })}
                    </p>
                    <div className="flex items-center flex-wrap gap-2">
                      {dateSlots.sort((a,b) => a.time_slot.localeCompare(b.time_slot)).map(slot => (
                        <span
                          key={slot.id}
                          className={`inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-sm border ${
                            slot.is_booked
                              ? 'bg-red-900/20 text-red-400 border-red-700/30'
                              : 'bg-primary/10 text-primary border-primary/30'
                          }`}
                        >
                          {slot.time_slot}
                          {slot.is_booked ? ' (gebucht)' : (
                            <button
                              onClick={() => deleteMutation.mutate(slot.id)}
                              className="ml-0.5 hover:text-red-400 transition-colors"
                              title="Slot entfernen"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}