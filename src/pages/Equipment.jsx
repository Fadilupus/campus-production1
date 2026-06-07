import React from 'react';
import Navigation from '@/components/studio/Navigation';
import EquipmentSection from '@/components/studio/EquipmentSection';
import CTASection from '@/components/studio/CTASection';
import Footer from '@/components/studio/Footer';

export default function Equipment() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-24">
        <EquipmentSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}
