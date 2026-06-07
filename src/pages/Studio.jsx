import React from 'react';
import Navigation from '@/components/studio/Navigation';
import StudioSection from '@/components/studio/StudioSection';
import CTASection from '@/components/studio/CTASection';
import Footer from '@/components/studio/Footer';

export default function Studio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-24">
        <StudioSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}
