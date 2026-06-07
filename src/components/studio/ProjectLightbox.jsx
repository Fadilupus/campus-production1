import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Music, Disc3, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const SERVICE_LABELS = {
  recording: 'Recording',
  mixing: 'Mixing',
  mastering: 'Mastering',
  production: 'Produktion',
};

export default function ProjectLightbox({ project, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-card border border-border rounded-sm overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center bg-background/80 border border-border rounded-sm hover:bg-muted transition-colors"
          >
            <X className="w-4 h-4 text-foreground" />
          </button>

          <div className="flex flex-col md:flex-row">
            {/* Image */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-muted flex-shrink-0">
              {project.cover_image ? (
                <img
                  src={project.cover_image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  style={{ minHeight: '320px' }}
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex items-center justify-center">
                  <Disc3 className="w-20 h-20 text-muted-foreground/20" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between p-8 md:p-10 flex-1">
              <div>
                {project.service_type && (
                  <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-3">
                    {SERVICE_LABELS[project.service_type] || project.service_type}
                  </p>
                )}
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-1">
                  {project.title}
                </h2>
                <p className="font-mono text-sm text-muted-foreground mb-6">
                  {project.artist}{project.year && ` · ${project.year}`}
                </p>

                {project.genre && (
                  <div className="mb-4">
                    <span className="inline-block font-mono text-xs px-3 py-1 bg-muted border border-border rounded-sm text-muted-foreground">
                      {project.genre}
                    </span>
                  </div>
                )}

                {project.audio_preview_url && (
                  <div className="mt-6">
                    <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">Preview</p>
                    <audio
                      controls
                      src={project.audio_preview_url}
                      className="w-full h-10 rounded-sm"
                    />
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  to="/portfolio"
                  onClick={onClose}
                  className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-primary hover:text-primary/80 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Alle Projekte ansehen
                </Link>
                <Link
                  to="/booking"
                  onClick={onClose}
                  className="w-full text-center bg-primary text-primary-foreground font-mono text-xs tracking-widest uppercase px-6 py-3 hover:bg-primary/90 transition-colors"
                >
                  Jetzt buchen
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}