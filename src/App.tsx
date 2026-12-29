import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AISolutionsSection } from './components/AISolutionsSection';
import { ContactSection } from './components/ContactSection';
import { EnquiryModal } from './components/EnquiryModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IndustriesWorkSection } from './components/IndustriesWorkSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { ProductsPricingSection } from './components/ProductsPricingSection';
import { ReferralSection } from './components/ReferralSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState('General Project Consultation');
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const handleOpenEnquiry = useCallback((subject = 'General Project Consultation') => {
    setEnquirySubject(subject);
    setEnquiryOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main>
        <Hero onOpenEnquiry={handleOpenEnquiry} />
        <AboutSection />
        <ServicesSection onOpenEnquiry={handleOpenEnquiry} />
        <AISolutionsSection onOpenEnquiry={handleOpenEnquiry} />
        <ProductsPricingSection onOpenEnquiry={handleOpenEnquiry} />
        <IndustriesWorkSection onOpenEnquiry={handleOpenEnquiry} />
        <ReferralSection />
        <ContactSection />
      </main>

      <Footer onOpenLegal={(doc) => setLegalDoc(doc)} />

      <EnquiryModal
        open={enquiryOpen}
        subject={enquirySubject}
        onClose={() => setEnquiryOpen(false)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
