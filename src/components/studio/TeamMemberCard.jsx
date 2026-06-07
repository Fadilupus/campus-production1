import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Mail } from 'lucide-react';

export default function TeamMemberCard({ member, i, compact = false }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.08 * i }}
      className={`${compact ? 'aspect-[3/4]' : 'aspect-[3/4]'} relative`}
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      {/* Card inner — flips on hover */}
      <div
        style={{
          transition: 'transform 0.6s cubic-bezier(0.4,0.2,0.2,1)',
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          width: '100%',
          height: '100%',
          position: 'relative',
        }}
      >
        {/* FRONT */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="absolute inset-0 bg-card border border-border rounded-sm overflow-hidden flex flex-col"
        >
          {/* Photo */}
          <div className="w-full flex-1 bg-muted relative overflow-hidden">
            {member.photo_url ? (
              <img src={member.photo_url} alt={member.name} className="w-full h-full object-cover object-top" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                  <span className="font-heading font-bold text-white text-xl">{member.name?.[0]}</span>
                </div>
              </div>
            )}
          </div>
          {/* Info */}
          <div className="p-3 shrink-0">
            <p className="font-heading font-bold text-foreground text-sm leading-tight">{member.name}</p>
            {member.role && (
              <p className="font-mono text-[10px] text-primary uppercase tracking-wider mt-0.5">{member.role}</p>
            )}
          </div>
        </div>

        {/* BACK */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 bg-card border border-primary/40 rounded-sm overflow-hidden flex flex-col justify-between p-4"
        >
          {/* Avatar initial */}
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
            <span className="font-heading font-bold text-white text-base">{member.name?.[0]}</span>
          </div>

          {/* Short bio */}
          <div className="flex-1 flex flex-col justify-center mt-3">
            <p className="font-heading font-bold text-sm text-foreground leading-tight">{member.name}</p>
            {member.role && (
              <p className="font-mono text-[10px] text-primary uppercase tracking-wider mt-0.5 mb-2">{member.role}</p>
            )}
            <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-5">
              {member.short_bio || member.bio || ''}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-2">
              {member.instagram_url && (
                <a href={member.instagram_url} target="_blank" rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="text-muted-foreground hover:text-primary transition-colors">
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              )}
              {member.email && (
                <a href={`mailto:${member.email}`}
                  onClick={e => e.stopPropagation()}
                  className="text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            {member.slug && (
              <Link
                to={`/team/${member.slug}`}
                className="font-mono text-[10px] uppercase tracking-wider text-primary hover:underline"
              >
                Mehr →
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}