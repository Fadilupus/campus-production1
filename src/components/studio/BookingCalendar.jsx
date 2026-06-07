import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, ChevronRight, Clock, CalendarDays, Timer } from 'lucide-react';
import {
  format, startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  addDays, addMonths, subMonths, isSameMonth, isSameDay, isToday, isBefore
} from 'date-fns';
import { de } from 'date-fns/locale';

const DURATION_OPTIONS = [1, 2, 3, 4, 5, 6, 8];

// Check if a consecutive block of `duration` hours starting at `startSlot` is all available
function isBlockAvailable(dateStr, startSlot, duration, availableSet) {
  const startHour = parseInt(startSlot.split(':')[0], 10);
  for (let i = 0; i < duration; i++) {
    const h = startHour + i;
    if (h >= 24) return false;
    const slotKey = `${dateStr}|${String(h).padStart(2, '0')}:00`;
    if (!availableSet.has(slotKey)) return false;
  }
  return true;
}

export default function BookingCalendar({ onSelectSlot, selectedDate, selectedTime, selectedDuration, onSelectDuration }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const weeks = useMemo(() => {
    const days = [];
    let day = calStart;
    while (day <= calEnd) {
      days.push(new Date(day));
      day = addDays(day, 1);
    }
    const result = [];
    for (let i = 0; i < days.length; i += 7) result.push(days.slice(i, i + 7));
    return result;
  }, [calStart.toISOString(), calEnd.toISOString()]);

  // Fetch ALL availability slots (free only) from DB
  const { data: availableSlots = [] } = useQuery({
    queryKey: ['availability-free'],
    queryFn: () => base44.entities.Availability.filter({ is_booked: false }),
    staleTime: 30000,
  });

  // Build a Set of "date|time" for quick lookup — only free slots
  const availableSet = useMemo(() => {
    const s = new Set();
    availableSlots.forEach(slot => s.add(`${slot.date}|${slot.time_slot}`));
    return s;
  }, [availableSlots]);

  const duration = selectedDuration || 1;

  // A date is available if it has at least one consecutive block of `duration` hours
  const isDateAvailable = (date) => {
    if (isBefore(date, addDays(new Date(), -1))) return false;
    const dateStr = format(date, 'yyyy-MM-dd');
    // Get all free slots for this date
    const slotsForDate = availableSlots
      .filter(s => s.date === dateStr)
      .map(s => s.time_slot)
      .sort();
    return slotsForDate.some(slot => isBlockAvailable(dateStr, slot, duration, availableSet));
  };

  // Get valid start times for selected date + duration
  const availableTimesForDate = useMemo(() => {
    if (!selectedDate) return [];
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const slotsForDate = availableSlots
      .filter(s => s.date === dateStr)
      .map(s => s.time_slot)
      .sort();
    return slotsForDate.filter(slot => isBlockAvailable(dateStr, slot, duration, availableSet));
  }, [selectedDate, duration, availableSlots, availableSet]);

  const weekDays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  return (
    <div className="space-y-6">

      {/* Duration Picker */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Timer className="w-4 h-4 text-primary" />
          <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Session-Dauer wählen</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {DURATION_OPTIONS.map((d) => (
            <button
              key={d}
              onClick={() => { onSelectDuration(d); onSelectSlot(null, null); }}
              className={[
                'px-3 py-1.5 rounded-sm font-mono text-xs tracking-wider border transition-all duration-200',
                duration === d
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30'
                  : 'border-border text-muted-foreground hover:border-primary hover:text-primary',
              ].join(' ')}
            >
              {d}h
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-primary/20 border border-primary/40 inline-block" />
          Verfügbar
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-muted inline-block opacity-30" />
          Nicht verfügbar
        </span>
      </div>

      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 hover:text-primary transition-colors rounded-sm border border-border hover:border-primary"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <h3 className="font-heading font-semibold text-foreground capitalize">
          {format(currentMonth, 'MMMM yyyy', { locale: de })}
        </h3>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 hover:text-primary transition-colors rounded-sm border border-border hover:border-primary"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7">
        {weekDays.map(d => (
          <div key={d} className="text-center font-mono text-xs text-muted-foreground uppercase tracking-wider py-2">
            {d}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="space-y-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-1">
            {week.map((day, di) => {
              const inMonth = isSameMonth(day, currentMonth);
              const available = isDateAvailable(day);
              const selected = selectedDate && isSameDay(day, selectedDate);
              const today = isToday(day);

              return (
                <button
                  key={di}
                  disabled={!available || !inMonth}
                  onClick={() => available && inMonth && onSelectSlot(day, null)}
                  className={[
                    'relative h-10 w-full rounded-sm text-sm font-mono transition-all duration-200',
                    !inMonth ? 'opacity-0 pointer-events-none' : '',
                    !available && inMonth ? 'opacity-20 cursor-not-allowed text-muted-foreground' : '',
                    selected ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30' : '',
                    available && !selected ? 'bg-primary/10 border border-primary/30 hover:bg-primary/25 hover:border-primary text-primary' : '',
                    today && !selected ? 'ring-1 ring-primary/60' : '',
                  ].join(' ')}
                >
                  {format(day, 'd')}
                  {available && !selected && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary/60" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Time Slots */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pt-6 border-t border-border">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-primary" />
                <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                  Startzeit — {format(selectedDate, 'dd. MMMM', { locale: de })} · {duration}h Session
                </p>
              </div>
              {availableTimesForDate.length === 0 ? (
                <div className="flex items-center gap-3 p-4 bg-muted/30 border border-border rounded-sm">
                  <CalendarDays className="w-4 h-4 text-muted-foreground shrink-0" />
                  <p className="font-mono text-xs text-muted-foreground">
                    Keine {duration}h-Slots verfügbar. Wähle eine kürzere Dauer oder einen anderen Tag.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {availableTimesForDate.map((time) => {
                    const hour = parseInt(time.split(':')[0], 10);
                    const endHour = hour + duration;
                    const endLabel = `${String(endHour % 24).padStart(2, '0')}:00`;
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        onClick={() => onSelectSlot(selectedDate, time)}
                        className={[
                          'py-2 px-2 rounded-sm font-mono text-xs tracking-wider transition-all duration-200 flex flex-col items-center',
                          isSelected
                            ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                            : 'border border-border hover:border-primary hover:text-primary text-muted-foreground',
                        ].join(' ')}
                      >
                        <span>{time}</span>
                        <span className={`text-[10px] ${isSelected ? 'text-primary-foreground/70' : 'text-muted-foreground/60'}`}>
                          bis {endLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}