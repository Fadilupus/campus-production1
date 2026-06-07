import React from 'react';
import Navigation from '@/components/studio/Navigation';
import ProjectsSection from '@/components/studio/ProjectsSection';
import CTASection from '@/components/studio/CTASection';
import Footer from '@/components/studio/Footer';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-24">
        <ProjectsSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}
