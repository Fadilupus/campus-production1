import React from 'react';
import Navigation from '@/components/studio/Navigation';
import AboutSection from '@/components/studio/AboutSection';
import TeamSection from '@/components/studio/TeamSection';
import ReviewsSection from '@/components/studio/ReviewsSection';
import CTASection from '@/components/studio/CTASection';
import Footer from '@/components/studio/Footer';

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-24">
        <AboutSection />
        <TeamSection />
        <ReviewsSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}
