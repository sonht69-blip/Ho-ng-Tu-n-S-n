import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  FACULTY_EXPERTS,
  GUEST_EXECUTIVE_SPEAKER,
  type FacultyExpert,
} from '../data/eventData';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return 'GV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function GuestExecutiveCard() {
  const [imgFailed, setImgFailed] = useState(false);
  const speaker = GUEST_EXECUTIVE_SPEAKER;

  return (
    <article className="rounded-2xl overflow-hidden bg-[#041B44] text-white border border-[#0D2E6B] shadow-lg shadow-[#041B44]/10 mb-7 sm:mb-8">
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Left Portrait Column — Seamless studio backdrop with full uncropped half-body framing on all devices */}
        <div className="md:col-span-4 lg:col-span-4 xl:col-span-3 bg-[#9D9CA2] flex items-end justify-center overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
          {!imgFailed ? (
            <img
              src={speaker.photoUrl}
              alt={`${speaker.honorific} ${speaker.name} — ${speaker.position}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full max-w-[300px] sm:max-w-[320px] md:max-w-none md:w-full h-auto md:h-full object-contain object-bottom block"
            />
          ) : (
            <div className="w-full min-h-[320px] flex flex-col items-center justify-center bg-gradient-to-br from-[#0052B4] to-[#041B44] p-6 text-center">
              <span className="text-3xl font-extrabold text-[#7CE4FF]">
                {getInitials(speaker.name)}
              </span>
            </div>
          )}
        </div>

        {/* Right Executive Info Column */}
        <div className="md:col-span-8 lg:col-span-8 xl:col-span-9 p-5 sm:p-7 lg:p-8 flex flex-col justify-center space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-[-0.02em] text-white leading-tight">
              <span className="font-bold text-sky-200">{speaker.honorific} </span>
              <span className="uppercase">{speaker.name}</span>
            </h3>
            <p className="text-sm sm:text-[15px] font-semibold text-[#7CE4FF] leading-snug">
              {speaker.position}
            </p>
            <p className="text-xs sm:text-sm font-medium text-sky-200/90 leading-snug">
              {speaker.secondaryPosition}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] font-normal text-sky-100/90 leading-[1.65] tracking-[0.005em]">
            {speaker.summary}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15">
            {speaker.highlights.map((item) => (
              <div
                key={item.label}
                className="pl-3 border-l-2 border-[#22C3F0]/80 space-y-1"
              >
                <dt className="text-xs font-bold text-white">{item.label}</dt>
                <dd className="text-xs font-normal text-sky-100/80 leading-[1.55]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

function FacultyCard({ expert }: { expert: FacultyExpert }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
      {/* Consistent 3:4 Portrait Container */}
      <div className="relative aspect-[3/4] w-full bg-[#EBF5FC] overflow-hidden border-b border-slate-200">
        {!imgFailed ? (
          <img
            src={expert.photoUrl}
            alt={`${expert.academicTitle} ${expert.name} — ${expert.role}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top block"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#041B44] to-[#0052B4] text-white p-6 text-center">
            <span className="font-display text-3xl font-extrabold tracking-tight text-[#7CE4FF]">
              {getInitials(expert.name)}
            </span>
            <span className="text-xs text-sky-100/85 mt-2">{expert.academicTitle}</span>
            <span className="font-display text-base font-bold uppercase mt-0.5">{expert.name}</span>
          </div>
        )}
      </div>

      {/* Expert Bio & Credentials */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div>
            <p className="text-xs font-bold text-[#0052B4]">{expert.academicTitle}</p>
            <h3 className="text-[15px] xl:text-base font-extrabold tracking-[-0.015em] uppercase text-[#041B44] mt-0.5 leading-snug">
              {expert.name}
            </h3>
            <p className="text-xs italic font-normal text-slate-500 mt-1 leading-relaxed">
              {expert.role}
            </p>
          </div>

          <p className="text-xs font-semibold text-[#0B1B36] pt-2.5 border-t border-slate-100 leading-relaxed">
            Chuyên môn: <span className="text-slate-600 font-normal">{expert.specialty}</span>
          </p>

          <p className="text-[13px] sm:text-sm font-normal text-slate-600 leading-[1.6]">
            {expert.summary}
          </p>

          {expanded && (
            <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs font-normal text-slate-600 leading-relaxed">
              {expert.highlights.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Clean Action Row */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] xl:text-xs">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="font-semibold text-[#0052B4] hover:text-[#003F8C] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4]"
          >
            {expanded ? 'Thu gọn hồ sơ' : 'Xem chi tiết'}
          </button>

          {expert.profileUrl && (
            <a
              href={expert.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-[#041B44] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Hồ sơ Greenwich</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function FacultySection() {
  return (
    <section id="chuyen-gia" className="py-10 sm:py-14 bg-[#F8FAFC] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-7 space-y-2">
          <p className="text-xs font-bold text-[#0052B4]">
            Diễn giả doanh nghiệp &amp; Đội ngũ đồng hành
          </p>
          <h2 className="text-2xl sm:text-[28px] lg:text-[32px] font-extrabold tracking-[-0.025em] text-[#041B44] leading-[1.2]">
            Nhà quản lý doanh nghiệp &amp; Giảng viên trực tiếp dẫn dắt
          </h2>
          <p className="text-sm sm:text-[15px] font-normal text-slate-600 max-w-3xl leading-[1.6]">
            Học sinh và phụ huynh được lắng nghe góc nhìn điều hành thực tế từ đại diện lãnh đạo
            doanh nghiệp, đồng thời học thử tình huống kinh doanh và hướng nghiệp 1:1 cùng các Tiến
            sĩ, Thạc sĩ giàu kinh nghiệm tại Greenwich Việt Nam.
          </p>
        </div>

        {/* Featured Corporate Speaker Card (Photo Left, Info Right on Desktop) */}
        <GuestExecutiveCard />

        {/* 4 Greenwich Vietnam Business Faculty Experts */}
        <p className="text-xs font-bold text-[#0052B4] mb-4">
          Đội ngũ Giảng viên Bộ môn Quản trị Kinh doanh · Greenwich Việt Nam
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
          {FACULTY_EXPERTS.map((expert) => (
            <FacultyCard key={expert.id} expert={expert} />
          ))}
        </div>
      </div>
    </section>
  );
}
