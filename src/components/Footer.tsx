import { ExternalLink, Globe, MapPin } from 'lucide-react';
import { EVENT_CONFIG, GREENWICH_CAMPUSES } from '../data/eventData';

function FacebookIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="w-4 h-4 fill-current shrink-0"
    >
      <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 5.02 3.66 9.19 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.9h2.78l-.44 2.9h-2.34V22c4.78-.74 8.43-4.91 8.43-9.93Z" />
    </svg>
  );
}

function VerifiedBadgeIcon() {
  return (
    <svg
      aria-label="Trang tích xanh chính thức"
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5 shrink-0 text-[#38BDF8]"
    >
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M8.5 12.2l2.3 2.3 4.8-4.9"
        fill="none"
        stroke="#041B44"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="w-4 h-4 fill-current shrink-0"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

interface FooterProps {
  onOpenOrganizerPanel?: () => void;
}

export function Footer({ onOpenOrganizerPanel }: FooterProps) {
  return (
    <footer className="bg-[#041B44] text-sky-100/85 border-t border-[#0D2E6B]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
        {/* Top Row: Brand Lockup & Official Digital Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 pb-7 border-b border-white/15 items-start">
          <div className="lg:col-span-5 space-y-3.5">
            <a
              href={EVENT_CONFIG.greenwichHomepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website chính thức Greenwich Việt Nam"
              className="inline-flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C3F0]"
            >
              <img
                src={EVENT_CONFIG.logoGreenwichWhite}
                alt="University of Greenwich — Alliance with FPT Education"
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain block"
              />
              <span aria-hidden="true" className="h-7 w-px bg-white/25 shrink-0" />
              <img
                src={EVENT_CONFIG.logoSuperUniWhite}
                alt="UK's first Super University"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain block"
              />
            </a>
            <p className="text-sm text-sky-200/80 leading-relaxed max-w-md">
              Sự kiện trải nghiệm thực tế <strong className="font-semibold text-white">CEO FOR A DAY</strong> dành
              cho học sinh THPT và phụ huynh do Greenwich Việt Nam tổ chức.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-bold text-[#7CE4FF] tracking-[0.01em]">
              Kênh thông tin chính thức của Greenwich Việt Nam
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={EVENT_CONFIG.greenwichHomepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2.5 px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Globe className="w-4 h-4 text-[#7CE4FF] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-xs font-bold text-white leading-tight">
                      Website
                    </span>
                    <span className="block text-[11px] text-sky-200/80 truncate mt-0.5">
                      greenwich.edu.vn
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-sky-300/70 group-hover:text-white shrink-0" />
              </a>

              <a
                href={EVENT_CONFIG.officialFacebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2.5 px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[#7CE4FF]">
                    <FacebookIcon />
                  </span>
                  <div className="min-w-0">
                    <span className="flex items-center gap-1 text-xs font-bold text-white leading-tight">
                      <span>Facebook</span>
                      <VerifiedBadgeIcon />
                    </span>
                    <span className="block text-[11px] text-sky-200/80 truncate mt-0.5">
                      GreenwichVietnam
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-sky-300/70 group-hover:text-white shrink-0" />
              </a>

              <a
                href={EVENT_CONFIG.officialTikTokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2.5 px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[#7CE4FF]">
                    <TikTokIcon />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-bold text-white leading-tight">
                      TikTok
                    </span>
                    <span className="block text-[11px] text-sky-200/80 truncate mt-0.5">
                      @greenwichvietnam
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-sky-300/70 group-hover:text-white shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: 4 Official Campuses of Greenwich Vietnam */}
        <div className="py-7 border-b border-white/15 space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#7CE4FF] shrink-0" />
            <p className="text-xs font-bold text-[#7CE4FF] tracking-[0.01em]">
              Hệ thống 4 cơ sở đào tạo của Greenwich Việt Nam
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GREENWICH_CAMPUSES.map((campus) => (
              <div key={campus.id} className="space-y-1.5">
                <h3 className="text-sm font-bold text-white">{campus.name}</h3>
                <p className="text-xs text-sky-100/80 leading-[1.6]">{campus.address}</p>
                <p className="text-[11.5px] text-sky-200/75 tabular-nums leading-relaxed pt-0.5">
                  <span className="block">ĐT: {campus.phone}</span>
                  <span className="block">Hotline: {campus.hotline}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright, Policy & Discreet Organizer Portal Trigger */}
        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-sky-200/65">
          <p>
            © 2026 Greenwich Việt Nam — Chương trình liên kết quốc tế giữa Đại học Greenwich (Vương
            quốc Anh) và Trường Đại học FPT.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={EVENT_CONFIG.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Quy định bảo vệ dữ liệu cá nhân
            </a>
            {onOpenOrganizerPanel && (
              <button
                type="button"
                onClick={onOpenOrganizerPanel}
                className="text-sky-200/50 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Quản trị BTC
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
