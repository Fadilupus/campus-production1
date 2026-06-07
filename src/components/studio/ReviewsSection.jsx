import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';

const SERVICE_LABELS = {
  recording: 'Recording',
  mixing: 'Mixing',
  mastering: 'Mastering',
  beats: 'Beats',
  online: 'Online Mix & Master',
  musikvideo: 'Musikvideo',
  management: 'Management',
  beratung: 'Beratung'
};

function StarDisplay({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) =>
      <Star key={s} className={`w-4 h-4 ${s <= rating ? 'text-primary fill-primary' : 'text-muted-foreground/30'}`} />
      )}
    </div>);

}

export default function ReviewsSection() {
  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews-approved'],
    queryFn: () => base44.entities.Review.filter({ status: 'approved' }, '-created_date', 10)
  });

  if (reviews.length === 0) return null;

  return (
    <section className="py-24 px-6 md:px-10 bg-muted/20">
      <div className="max-w-6xl mx-auto opacity-100">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16">
          
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">Kundenstimmen</p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight">
            Was unsere Kunden sagen<span className="text-primary">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) =>
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="bg-card border border-border rounded-sm p-6 flex flex-col gap-4">
            
              <Quote className="w-6 h-6 text-primary/40 shrink-0" />
              <p className="font-body text-sm text-foreground/80 flex-1 leading-relaxed">
                "{review.comment}"
              </p>
              <div className="flex items-center justify-between mt-2">
                <div>
                  <p className="font-heading font-semibold text-sm text-foreground">{review.client_name}</p>
                  {review.service_type &&
                <p className="font-mono text-xs text-muted-foreground">
                      {SERVICE_LABELS[review.service_type] || review.service_type}
                    </p>
                }
                </div>
                <StarDisplay rating={review.rating} />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}