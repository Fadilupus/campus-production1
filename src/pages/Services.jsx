import React from 'react';
import Navigation from '@/components/studio/Navigation';
import ServicesSection from '@/components/studio/ServicesSection';
import PricingComparison from '@/components/studio/PricingComparison';
import StudioRechner from '@/components/studio/StudioRechner';
import CTASection from '@/components/studio/CTASection';
import Footer from '@/components/studio/Footer';

export default function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-24">
        <ServicesSection />
        <PricingComparison />
        <StudioRechner />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}
