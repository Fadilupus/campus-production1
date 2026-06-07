import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, X, Music } from 'lucide-react';
import { useAudioPlayer } from '@/context/AudioPlayerContext';

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export default function PersistentAudioPlayer() {
  const { track, isPlaying, progress, duration, togglePlayPause, seek, close } = useAudioPlayer();

  return (
    <AnimatePresence>
      {track && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 24, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border px-4 py-3"
        >
          <div className="max-w-4xl mx-auto flex items-center gap-4">

            {/* Cover */}
            <div className="w-10 h-10 rounded-sm bg-muted flex-shrink-0 overflow-hidden">
              {track.cover_image ? (
                <img src={track.cover_image} alt={track.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Music className="w-4 h-4 text-muted-foreground/50" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="min-w-0 w-32 flex-shrink-0 hidden sm:block">
              <p className="font-heading font-semibold text-xs text-foreground truncate">{track.title}</p>
              <p className="font-mono text-[10px] text-muted-foreground truncate">{track.artist}</p>
            </div>

            {/* Play/Pause */}
            <button
              onClick={togglePlayPause}
              className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0 hover:bg-primary/90 transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white ml-0.5" />}
            </button>

            {/* Progress bar */}
            <div className="flex-1 flex items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] text-muted-foreground flex-shrink-0">{formatTime(progress)}</span>
              <div
                className="flex-1 h-1.5 bg-border rounded-full cursor-pointer relative group"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = (e.clientX - rect.left) / rect.width;
                  seek(ratio * (duration || 0));
                }}
              >
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: duration ? `${(progress / duration) * 100}%` : '0%' }}
                />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground flex-shrink-0">{formatTime(duration)}</span>
            </div>

            {/* Close */}
            <button
              onClick={close}
              className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}