/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SubjectsSection } from './components/SubjectsSection';
import { FeesSection } from './components/FeesSection';
import { FacultyAndEthosSection } from './components/FacultyAndEthosSection';
import { RegistrationSection } from './components/RegistrationSection';
import { Footer } from './components/Footer';
import { PosterModal } from './components/PosterModal';
import { FEE_TIERS, FeeTier } from './data/posterData';

export default function App() {
  const [selectedClassId, setSelectedClassId] = useState<string>(FEE_TIERS[0].id);
  const [highlightedSubject, setHighlightedSubject] = useState<string | null>(null);
  const [posterOpen, setPosterOpen] = useState<boolean>(false);

  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectFeeTier = (tier: FeeTier) => {
    setSelectedClassId(tier.id);
    scrollToRegister();
  };

  const handleSelectSubjectForRegistration = (subjectName: string) => {
    setHighlightedSubject(subjectName);
    scrollToRegister();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
      <Navbar onRegisterClick={scrollToRegister} />

      <main className="flex-1">
        <HeroSection
          onRegisterClick={scrollToRegister}
          onOpenPoster={() => setPosterOpen(true)}
        />

        <SubjectsSection
          onSelectSubjectForRegistration={handleSelectSubjectForRegistration}
        />

        <FeesSection
          selectedClassId={selectedClassId}
          onSelectFeeTier={handleSelectFeeTier}
        />

        <FacultyAndEthosSection />

        <RegistrationSection
          selectedClassId={selectedClassId}
          onClassChange={setSelectedClassId}
          highlightedSubject={highlightedSubject}
          onOpenPoster={() => setPosterOpen(true)}
        />
      </main>

      <Footer />

      <PosterModal open={posterOpen} onClose={() => setPosterOpen(false)} />
    </div>
  );
}
