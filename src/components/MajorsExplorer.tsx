import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BUSINESS_MAJORS } from '../data/eventData';

export function MajorsExplorer() {
  // All majors collapsed by default; expand directly below on click
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="chuyen-nganh"
      className="py-10 sm:py-14 bg-white border-y border-slate-200 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-6 sm:mb-7 space-y-1.5">
          <p className="text-xs font-bold text-[#0052B4]">
            Khối ngành BIZ · Bằng Cử nhân Đại học Greenwich (Vương quốc Anh)
          </p>
          <h2 className="text-2xl sm:text-[28px] lg:text-[32px] font-extrabold tracking-[-0.025em] text-[#041B44] leading-[1.2]">
            Khám phá 6 chuyên ngành quản trị tại Greenwich Việt Nam
          </h2>
          <p className="text-sm sm:text-[15px] italic text-slate-500 leading-relaxed">
            Bấm để xem nhanh về chuyên ngành bạn quan tâm
          </p>
        </div>

        {/* Single-Open Accordion Stack — Details expand directly below the clicked major card */}
        <div className="space-y-2.5">
          {BUSINESS_MAJORS.map((major, index) => {
            const isOpen = openId === major.id;
            const num = String(index + 1).padStart(2, '0');
            const panelId = `major-panel-${major.id}`;
            const headerId = `major-header-${major.id}`;

            return (
              <div
                key={major.id}
                className={`rounded-xl border transition-colors duration-150 overflow-hidden ${
                  isOpen
                    ? 'border-[#0052B4] bg-[#F8FAFC]'
                    : 'border-slate-200 bg-white hover:border-[#0052B4]/50'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={headerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(major.id)}
                    className={`w-full px-4 sm:px-6 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 sm:gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0052B4] ${
                      isOpen
                        ? 'bg-[#041B44] text-white'
                        : 'bg-white text-[#041B44] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5 sm:gap-4 min-w-0">
                      <span
                        className={`text-xs sm:text-sm font-extrabold tabular-nums shrink-0 ${
                          isOpen ? 'text-[#22C3F0]' : 'text-[#0052B4]'
                        }`}
                      >
                        {num}.
                      </span>
                      <div className="min-w-0">
                        <span className="text-[15px] sm:text-[17px] font-bold tracking-[-0.015em] leading-snug block md:inline">
                          {major.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`hidden md:inline mx-2.5 ${
                            isOpen ? 'text-white/35' : 'text-slate-300'
                          }`}
                        >
                          /
                        </span>
                        <span
                          className={`text-xs sm:text-[13.5px] italic font-normal block md:inline mt-0.5 md:mt-0 ${
                            isOpen ? 'text-sky-200/90' : 'text-slate-500'
                          }`}
                        >
                          {major.englishName}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                        isOpen ? 'text-[#7CE4FF]' : 'text-[#0052B4]'
                      }`}
                    >
                      <span>{isOpen ? 'Thu gọn' : 'Xem thêm'}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    className="px-4 sm:px-6 lg:px-7 py-5 sm:py-6 border-t border-slate-200 bg-[#F8FAFC]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
                      {/* Overview + Trial Challenge */}
                      <div className="lg:col-span-7 space-y-4">
                        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                          {major.shortDesc}
                        </p>

                        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
                          <p className="text-xs font-semibold text-[#0052B4] mb-1.5">
                            Tình huống thực tế tại lớp học thử BIZ
                          </p>
                          <p className="text-sm text-[#0B1B36] leading-relaxed">
                            {major.trialChallenge}
                          </p>
                        </div>
                      </div>

                      {/* Focus Areas + Career Paths */}
                      <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
                        <div>
                          <h4 className="text-xs font-semibold text-slate-500 mb-2">
                            Trọng tâm đào tạo
                          </h4>
                          <ul className="space-y-1.5 text-sm text-slate-700">
                            {major.focusAreas.map((area) => (
                              <li key={area} className="leading-snug">
                                — {area}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="sm:border-l sm:pl-5 lg:border-l-0 lg:pl-0 lg:border-t lg:pt-4 border-slate-200">
                          <h4 className="text-xs font-semibold text-slate-500 mb-2">
                            Cơ hội nghề nghiệp tiêu biểu
                          </h4>
                          <ul className="space-y-1.5 text-sm text-slate-700">
                            {major.careerPaths.map((career) => (
                              <li key={career} className="leading-snug">
                                — {career}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
