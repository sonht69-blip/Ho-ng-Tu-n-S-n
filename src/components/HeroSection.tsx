import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';
import { CountdownTimer } from './CountdownTimer';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export function HeroSection({ onRegisterClick }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero-section" className="relative overflow-hidden">
      {/* Main Hero Cobalt Canvas unified with the official KV Banner */}
      <div className="kv-hero-surface text-white relative">
        {/* Geometric crystal facet accents echoing the official KV */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
          preserveAspectRatio="none"
          viewBox="0 0 1440 760"
        >
          <polygon points="0,760 220,610 430,760" fill="#22C3F0" fillOpacity="0.38" />
          <polygon points="1030,760 1280,570 1440,640 1440,760" fill="#22C3F0" fillOpacity="0.42" />
          <polygon points="1200,0 1440,0 1440,260" fill="#007AE5" fillOpacity="0.35" />
        </svg>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-sky-200 tracking-wide">
                <span className="whitespace-nowrap">Greenwich Việt Nam</span>
                <span aria-hidden="true" className="text-sky-400/70">·</span>
                <span className="whitespace-nowrap">Cơ sở Hà Nội</span>
                <span aria-hidden="true" className="text-sky-400/70">·</span>
                <span className="whitespace-nowrap">Thứ Bảy, 05/12/2026</span>
              </div>

              <div className="space-y-4">
                <h1 className="tracking-[-0.03em]">
                  <span
                    className="block font-extrabold text-white leading-[1.08]"
                    style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
                  >
                    CEO FOR A DAY
                  </span>
                  <span className="block mt-2 text-[1.2rem] sm:text-[1.5rem] lg:text-[1.65rem] xl:text-[1.85rem] font-bold tracking-[-0.02em] text-[#FF7A2F] leading-[1.28]">
                    Từ ghế giảng đường đến bàn điều hành
                  </span>
                </h1>

                <p className="text-[15px] sm:text-[17px] font-normal text-sky-100/95 leading-[1.65] tracking-[0.005em] max-w-2xl">
                  Chương trình hướng nghiệp - trải nghiệm thực tế do{' '}
                  <strong className="font-semibold text-white">Greenwich Việt Nam</strong> tổ chức
                  dành cho học sinh THPT: gặp gỡ nhà quản lý doanh nghiệp, tham gia giải quyết tình
                  huống kinh doanh thực tế và hướng nghiệp 1:1 cùng chuyên gia.
                </p>
              </div>

              {/* Live Countdown */}
              <div className="pt-1">
                <CountdownTimer variant="hero" />
              </div>

              {/* Primary Decision Controls */}
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={onRegisterClick}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#041B44] bg-white hover:bg-sky-50 active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Đăng ký tham dự</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={EVENT_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-100 hover:text-white underline underline-offset-4 decoration-sky-300/60 hover:decoration-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Xem thông tin trên Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Key Visual Poster Column */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-[#072B6B] shadow-2xl shadow-[#020E24]/50">
                {!imgError ? (
                  <img
                    src={EVENT_CONFIG.kvSquareAsset}
                    alt="Poster sự kiện CEO FOR A DAY — Từ ghế giảng đường đến bàn điều hành, 13:30 - 16:00 Thứ Bảy 05/12/2026 tại Greenwich Việt Nam Cơ sở Hà Nội"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-auto block object-cover"
                  />
                ) : (
                  <div className="aspect-square flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0052B4] to-[#041B44]">
                    <p className="font-display text-3xl font-extrabold text-white">CEO FOR A DAY</p>
                    <p className="text-sm font-bold text-[#FF7A2F] mt-2">{EVENT_CONFIG.subtitle}</p>
                    <p className="font-mono text-lg font-bold text-[#7CE4FF] mt-4">
                      {EVENT_CONFIG.timeDisplay} · {EVENT_CONFIG.dateDisplay}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Event Facts Strip below Hero Split */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <div className="py-4 sm:pr-5 border-b border-slate-200 lg:border-b-0">
              <dt className="text-xs font-medium text-slate-500">Thời gian diễn ra</dt>
              <dd className="mt-0.5 text-[15px] xl:text-base font-bold tracking-[-0.015em] text-[#041B44] tabular-nums whitespace-nowrap">
                {EVENT_CONFIG.timeDisplay}
              </dd>
              <p className="text-xs font-normal text-slate-600 mt-0.5">{EVENT_CONFIG.dateDisplay}</p>
            </div>

            <div className="py-4 sm:pl-5 lg:px-5 border-b border-slate-200 sm:border-l lg:border-b-0">
              <dt className="text-xs font-medium text-slate-500">Địa điểm tổ chức</dt>
              <dd className="mt-0.5 text-[14.5px] xl:text-[15px] font-bold tracking-[-0.015em] text-[#041B44] leading-snug">
                Greenwich Việt Nam - Tòa nhà Golden Park
              </dd>
              <p className="text-xs font-normal text-slate-600 mt-0.5">
                Số 2 Phạm Văn Bạch, Cầu Giấy, Hà Nội
              </p>
            </div>

            <div className="py-4 sm:pl-0 sm:pr-5 lg:px-5 border-b border-slate-200 sm:border-b-0 lg:border-l">
              <dt className="text-xs font-medium text-slate-500">Đối tượng tham dự</dt>
              <dd className="mt-0.5 text-[15px] xl:text-base font-bold tracking-[-0.015em] text-[#041B44] whitespace-nowrap">
                Học sinh THPT &amp; Phụ huynh
              </dd>
              <p className="text-xs font-normal text-slate-600 mt-0.5">
                Tham dự miễn phí · Giới hạn chỗ ngồi
              </p>
            </div>

            <div className="py-4 sm:pl-5 sm:border-l border-slate-200">
              <dt className="text-xs font-medium text-slate-500">Đặc quyền khi đăng ký</dt>
              <dd className="mt-0.5 text-[15px] xl:text-base font-extrabold tracking-[-0.015em] text-[#0052B4] tabular-nums whitespace-nowrap">
                Ưu đãi {EVENT_CONFIG.incentiveAmount}
              </dd>
              <p className="text-xs font-normal text-slate-600 mt-0.5">
                Áp dụng khi đăng ký &amp; tham dự sự kiện
              </p>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
