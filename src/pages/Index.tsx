import { useState } from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { StatsBar } from '@/components/landing/StatsBar';
import { DiferenciaisSection } from '@/components/landing/DiferenciaisSection';
import { PlanosSection } from '@/components/landing/PlanosSection';
import { EquipeSection } from '@/components/landing/EquipeSection';
import { CTASection } from '@/components/landing/CTASection';
import { Footer } from '@/components/landing/Footer';
import { LeadModal } from '@/components/landing/LeadModal';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';

const Index = () => {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'matricula' | 'experimental';
    selectedPlan?: string;
  }>({
    isOpen: false,
    type: 'matricula',
  });

  const handleOpenModal = (type: 'matricula' | 'experimental', plano?: string) => {
    setModalState({ isOpen: true, type, selectedPlan: plano });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      <Navbar onOpenModal={handleOpenModal} />

      <main>
        <HeroSection onOpenModal={handleOpenModal} />
        <StatsBar />
        <DiferenciaisSection />
        <PlanosSection onOpenModal={handleOpenModal} />
        <TestimonialsSection />
        <EquipeSection />
        <CTASection onOpenModal={handleOpenModal} />
      </main>

      <Footer />

      <LeadModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        type={modalState.type}
        selectedPlan={modalState.selectedPlan}
      />
    </>
  );
};

export default Index;
