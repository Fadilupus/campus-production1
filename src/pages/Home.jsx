import React from 'react';
import Navigation from '@/components/studio/Navigation';
import HeroSection from '@/components/studio/HeroSection';
import ServicesSection from '@/components/studio/ServicesSection';
import AboutSection from '@/components/studio/AboutSection';
import ProjectsSection from '@/components/studio/ProjectsSection';
import TestimonialsSection from '@/components/studio/TestimonialsSection';
import PricingOverview from '@/components/studio/PricingOverview';
import TeamSection from '@/components/studio/TeamSection';
import FAQSection from '@/components/studio/FAQSection';
import CTASection from '@/components/studio/CTASection';
import NewsletterSignup from '@/components/studio/NewsletterSignup';
import Footer from '@/components/studio/Footer';
import WhatsAppButton from '@/components/studio/WhatsAppButton';
import ChatWidget from '@/components/studio/ChatWidget';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ProjectsSection />
      <PricingOverview />
      <TestimonialsSection />
      <TeamSection />
      <FAQSection />
      <CTASection />
      <NewsletterSignup />
      <Footer />
      <WhatsAppButton />
      <ChatWidget />
    </div>
  );
}
