import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';

interface NavbarProps {
  onRegisterClick: () => void;
}

const NAV_LINKS = [
  { href: '#gioi-thieu', label: 'Giới thiệu' },
  { href: '#chuyen-nganh', label: '6 Chuyên ngành' },
  { href: '#chuyen-gia', label: 'Chuyên gia' },
  { href: '#lich-trinh', label: 'Lịch trình' },
] as const;

export function Navbar({ onRegisterClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  const handleMobileCta = () => {
    setMobileOpen(false);
    onRegisterClick();
  };

  return (
    <header className="sticky top-0 z-40 h-16 sm:h-[72px] bg-[#041B44]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Official Greenwich Vietnam & UK's First Super University Logo Lockup */}
        <a
          href="#"
          aria-label="Greenwich Việt Nam — CEO for a Day"
          className="inline-flex items-center gap-3 sm:gap-4 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C3F0]"
        >
          <img
            src={EVENT_CONFIG.logoGreenwichWhite}
            alt="University of Greenwich — Alliance with FPT Education"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-[52px] w-auto object-contain block"
          />
          <span aria-hidden="true" className="h-7 sm:h-8 w-px bg-white/25 shrink-0" />
          <img
            src={EVENT_CONFIG.logoSuperUniWhite}
            alt="UK's first Super University"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-[43px] w-auto object-contain block"
          />
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-sky-100/90"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#22C3F0] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C3F0]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#041B44] bg-white hover:bg-sky-50 active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Đăng ký tham dự
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#041B44] border-b border-white/15 px-4 pt-3 pb-5 shadow-xl">
          <nav aria-label="Điều hướng di động" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="px-3 py-3 text-base font-medium text-sky-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={handleMobileCta}
                className="w-full py-3 px-5 text-sm font-semibold text-[#041B44] bg-white hover:bg-sky-50 rounded-lg transition-colors cursor-pointer"
              >
                Đăng ký tham dự
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
