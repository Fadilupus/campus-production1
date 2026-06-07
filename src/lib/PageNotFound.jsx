import React from 'react';
import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <h1 className="font-heading font-bold text-8xl text-primary mb-4">404</h1>
      <p className="text-muted-foreground text-xl mb-8">Seite nicht gefunden</p>
      <Link to="/" className="font-mono text-xs tracking-widest uppercase border border-primary text-primary px-6 py-3 hover:bg-primary hover:text-white transition-colors">
        Zurück zur Startseite
      </Link>
    </div>
  );
}
