import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface MobileStickyCtaProps {
  onRegisterClick: () => void;
}

export function MobileStickyCta({ onRegisterClick }: MobileStickyCtaProps) {
  const [pastHero, setPastHero] = useState(false);
  const [inRegistration, setInRegistration] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero-section');
    const regEl = document.getElementById('dang-ky');

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 64);
      },
      { threshold: 0, rootMargin: '-64px 0px 0px 0px' },
    );

    const regObserver = new IntersectionObserver(
      ([entry]) => {
        setInRegistration(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );

    if (heroEl) heroObserver.observe(heroEl);
    if (regEl) regObserver.observe(regEl);

    return () => {
      heroObserver.disconnect();
      regObserver.disconnect();
    };
  }, []);

  const isVisible = pastHero && !inRegistration;

  return (
    <div
      aria-hidden={!isVisible}
      className={`md:hidden fixed bottom-4 right-4 z-30 pointer-events-none transition-all duration-200 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      <button
        type="button"
        onClick={onRegisterClick}
        tabIndex={isVisible ? 0 : -1}
        aria-label="Đăng ký tham dự sự kiện"
        className={`h-11 px-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-[#0052B4] hover:bg-[#003F8C] active:scale-[0.98] rounded-full shadow-lg shadow-[#041B44]/35 border border-white/20 whitespace-nowrap cursor-pointer transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4] ${
          isVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <span>Đăng ký</span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
      </button>
    </div>
  );
}
