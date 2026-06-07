import React, { useState } from 'react';
import Navigation from '@/components/studio/Navigation';
import BookingCalendar from '@/components/studio/BookingCalendar';
import PaymentStep from '@/components/studio/PaymentStep';
import Footer from '@/components/studio/Footer';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Booking() {
  const { t } = useTranslation();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(2);
  const [step, setStep] = useState(1);
  const [service, setService] = useState('recording');
  const [paymentMethod, setPaymentMethod] = useState('paypal');

  const handleSelectSlot = ({ date, time }) => {
    setSelectedDate(date);
    setSelectedTime(time);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-32 pb-20 px-6 md:px-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">
            Buchung
          </p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl tracking-tight">
            {t('booking_heading')}<span className="text-primary">.</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl">{t('booking_sub')}</p>
        </motion.div>

        {step === 1 && (
          <div className="space-y-8">
            <div>
              <label className="font-mono text-xs tracking-widest uppercase text-muted-foreground block mb-3">
                01 — Service wählen
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['recording', 'beats', 'mixing', 'mastering', 'musikvideo', 'management'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setService(s)}
                    className={`px-4 py-3 border font-mono text-xs tracking-wider uppercase transition-colors ${
                      service === s
                        ? 'border-primary text-primary bg-primary/5'
                        : 'border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <BookingCalendar
              onSelectSlot={handleSelectSlot}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedDuration={selectedDuration}
              onSelectDuration={setSelectedDuration}
            />
            {selectedDate && selectedTime && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <button
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-primary text-white font-mono text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors"
                >
                  Weiter zur Buchung →
                </button>
              </motion.div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div className="p-6 border border-border">
              <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-2">Ausgewählter Termin</p>
              <p className="font-heading font-bold text-2xl">{selectedDate} — {selectedTime} Uhr</p>
              <p className="text-muted-foreground text-sm mt-1">Dauer: {selectedDuration} Stunden · Service: {service}</p>
            </div>
            <PaymentStep service={service} paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} />
            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 border border-border text-muted-foreground font-mono text-xs tracking-widest uppercase hover:border-primary hover:text-primary transition-colors"
              >
                ← Zurück
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-4 bg-primary text-white font-mono text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors"
              >
                Jetzt buchen →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-6">✓</div>
            <h2 className="font-heading font-bold text-3xl mb-4">Buchung bestätigt!</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Deine Session am {selectedDate} um {selectedTime} Uhr wurde erfolgreich gebucht.
              Wir freuen uns auf dich!
            </p>
            <button
              onClick={() => { setStep(1); setSelectedDate(null); setSelectedTime(null); }}
              className="mt-8 px-8 py-3 border border-primary text-primary font-mono text-xs tracking-widest uppercase hover:bg-primary hover:text-white transition-colors"
            >
              Weitere Buchung
            </button>
          </motion.div>
        )}
      </div>
      <Footer />
    </div>
  );
}
