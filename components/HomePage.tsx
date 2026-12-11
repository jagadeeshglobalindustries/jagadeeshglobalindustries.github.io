'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { NavBar } from '@/components/NavBar';
import { HeroSection } from '@/components/HeroSection';
import { StatsGrid } from '@/components/StatsGrid';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { CoreValuesSection } from '@/components/CoreValuesSection';
import { ProductsSection } from '@/components/ProductsSection';
import { WorkSection } from '@/components/WorkSection';
import { ProcessSection } from '@/components/ProcessSection';
import { CtaSection } from '@/components/CtaSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import type { InquiryFormData } from '@/lib/siteData';
import { contactEmail } from '@/lib/siteData';

const initialFormData: InquiryFormData = {
  name: '',
  email: '',
  organization: '',
  service: '',
  description: '',
  budget: '',
};

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState<InquiryFormData>(initialFormData);
  const [statusMessage, setStatusMessage] = useState('');
  const tickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (!tickingRef.current) {
        window.requestAnimationFrame(() => {
          setScrollY(currentY);
          setScrolled(currentY > 50);
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const description = formData.description.trim();

    if (name.length < 2 || !email || !formData.service || description.length < 10) {
      setStatusMessage('Please complete the required fields with valid details before preparing your email.');
      return;
    }

    const subject = encodeURIComponent(`JGIX project enquiry - ${formData.service.trim()}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company or organization: ${formData.organization.trim() || 'Not provided'}`,
        `Service required: ${formData.service.trim()}`,
        `Budget: ${formData.budget.trim() || 'Not provided'}`,
        '',
        'Project description:',
        description,
      ].join('\n')
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatusMessage(
      'Your email app should open with a draft. Review the details and press Send; this website does not send the enquiry itself.'
    );
  };

  return (
    <main className="relative overflow-hidden">
      <NavBar scrolled={scrolled} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <HeroSection scrollY={scrollY} />
      <StatsGrid />
      <AboutSection />
      <ServicesSection />
      <CoreValuesSection />
      <ProductsSection />
      <WorkSection />
      <ProcessSection />
      <CtaSection />
      <ContactSection
        formData={formData}
        onChange={handleFormChange}
        onSubmit={handleSubmit}
        statusMessage={statusMessage}
      />
      <Footer />
    </main>
  );
}
