/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { MajorsExplorer } from './components/MajorsExplorer';
import { FacultySection } from './components/FacultySection';
import { ScheduleVenueSection } from './components/ScheduleVenueSection';
import { RegistrationSection } from './components/RegistrationSection';
import { Footer } from './components/Footer';
import { MobileStickyCta } from './components/MobileStickyCta';
import { OrganizerSheetsModal } from './components/OrganizerSheetsModal';

export default function App() {
  const [organizerModalOpen, setOrganizerModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('btc') === '1') {
      setOrganizerModalOpen(true);
    }
  }, []);

  const scrollToRegistration = () => {
    const target =
      document.getElementById('form-ho-va-ten') ?? document.getElementById('dang-ky');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('cfad-fullName') as HTMLInputElement | null;
    if (nameInput) {
      window.setTimeout(() => {
        nameInput.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1B36]">
      <Navbar onRegisterClick={scrollToRegistration} />
      <main className="flex-1">
        <HeroSection onRegisterClick={scrollToRegistration} />
        <ExperienceSection />
        <MajorsExplorer />
        <FacultySection />
        <ScheduleVenueSection onRegisterClick={scrollToRegistration} />
        <RegistrationSection />
      </main>
      <Footer onOpenOrganizerPanel={() => setOrganizerModalOpen(true)} />
      <MobileStickyCta onRegisterClick={scrollToRegistration} />
      <OrganizerSheetsModal
        open={organizerModalOpen}
        onClose={() => setOrganizerModalOpen(false)}
      />
    </div>
  );
}
