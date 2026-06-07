import React from 'react';

export default function LiveSignal() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-primary" />
        <div className="absolute w-2 h-2 rounded-full bg-primary animate-ping" />
      </div>
      <span className="font-mono text-xs text-primary tracking-widest uppercase">
        Online
      </span>
    </div>
  );
}