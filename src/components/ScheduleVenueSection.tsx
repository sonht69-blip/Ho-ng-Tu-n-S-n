import { useState } from 'react';
import { Check, ChevronDown, Copy, ExternalLink, MapPin } from 'lucide-react';
import { EVENT_CONFIG, EVENT_SCHEDULE } from '../data/eventData';

interface ScheduleVenueSectionProps {
  onRegisterClick?: () => void;
}

export function ScheduleVenueSection(_props: ScheduleVenueSectionProps) {
  const [copied, setCopied] = useState(false);
  const [agendaOpen, setAgendaOpen] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="lich-trinh"
      className="py-10 sm:py-14 bg-white border-t border-slate-200 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Official Event Agenda — Hidden by default, reveals full detailed 4-column table on click */}
          <div className="lg:col-span-8">
            <h2 className="text-2xl sm:text-[28px] lg:text-[32px] font-extrabold tracking-[-0.025em] text-[#041B44] leading-[1.2] mb-5">
              Lịch trình chi tiết sự kiện
            </h2>

            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
              {/* Toggle Summary Bar */}
              <div className="px-5 xl:px-6 py-4 sm:py-5 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm sm:text-[15px] font-bold text-[#041B44] leading-snug">
                    Khung chương trình từ 13:30 đến 16:00 (08 hoạt động trọng tâm)
                  </p>
                  <p className="text-xs sm:text-[13px] font-normal text-slate-600 leading-relaxed">
                    Bao gồm Check-in, Greenwich &amp; BIZ Discovery, Góc nhìn nhà quản lý, lớp học
                    thử BIZ song song với phiên dành cho phụ huynh và hướng nghiệp 1:1.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setAgendaOpen((prev) => !prev)}
                  aria-expanded={agendaOpen}
                  aria-controls="full-event-agenda"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0052B4] hover:bg-[#003F8C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4]"
                >
                  <span>{agendaOpen ? 'Thu gọn lịch trình' : 'Xem chi tiết'}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      agendaOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Full Detailed Official 8-Row Agenda Table (shown when user clicks Xem chi tiết) */}
              {agendaOpen && (
                <div id="full-event-agenda" className="border-t border-slate-200">
                  <div className="hidden md:grid md:grid-cols-[120px_84px_175px_1fr] xl:grid-cols-[126px_88px_200px_1fr] gap-4 px-5 xl:px-6 py-3.5 bg-[#041B44] text-white text-xs font-bold tracking-[0.01em]">
                    <div className="whitespace-nowrap">Thời gian</div>
                    <div className="whitespace-nowrap">Thời lượng</div>
                    <div className="whitespace-nowrap">Hoạt động</div>
                    <div className="whitespace-nowrap">Nội dung / đầu ra</div>
                  </div>

                  <ol className="divide-y divide-slate-200">
                    {EVENT_SCHEDULE.map((slot, index) => {
                      const isParallelTrack = Boolean(slot.audience);
                      return (
                        <li
                          key={`${slot.time}-${slot.title}-${index}`}
                          className={`px-4 sm:px-5 xl:px-6 py-3.5 grid grid-cols-1 md:grid-cols-[120px_84px_175px_1fr] xl:grid-cols-[126px_88px_200px_1fr] gap-1 md:gap-4 items-baseline ${
                            isParallelTrack ? 'bg-[#F1F6FC]/70' : 'bg-white'
                          }`}
                        >
                          {/* Time & Mobile Duration */}
                          <div className="flex items-center justify-between md:block">
                            <span className="text-[13.5px] font-bold tracking-[-0.01em] text-[#041B44] tabular-nums whitespace-nowrap">
                              {slot.time}
                            </span>
                            <span className="md:hidden text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                              {slot.duration}
                            </span>
                          </div>

                          <div className="hidden md:block text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                            {slot.duration}
                          </div>

                          {/* Activity Title + Optional Track Text */}
                          <div>
                            <h3 className="text-sm sm:text-[15px] font-bold tracking-[-0.015em] text-[#041B44] leading-snug">
                              {slot.title}
                            </h3>
                            {slot.audience && (
                              <p className="text-xs italic font-semibold text-[#0052B4] mt-0.5">
                                Phiên song song · {slot.audience}
                              </p>
                            )}
                          </div>

                          {/* Content / Outcome */}
                          <p className="text-sm font-normal text-slate-600 leading-[1.6]">
                            {slot.detail}
                          </p>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}
            </div>
          </div>

          {/* Right: Combined Organizer & Venue Card (no incentive block or duplicate register button) */}
          <div className="lg:col-span-4">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-4">
              <div>
                <p className="text-xs font-bold text-[#0052B4] mb-1.5">
                  Đơn vị tổ chức &amp; Địa điểm
                </p>
                <h3 className="text-base sm:text-lg font-extrabold tracking-[-0.015em] text-[#041B44] leading-snug">
                  Greenwich Việt Nam cơ sở Hà Nội
                </h3>
                <p className="text-sm font-normal text-slate-600 mt-1.5 leading-relaxed">
                  {EVENT_CONFIG.address}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#041B44] bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép địa chỉ</span>
                    </>
                  )}
                </button>

                <a
                  href={EVENT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0052B4] bg-[#EBF5FC] hover:bg-[#D9ECFA] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
              </div>

              <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between gap-2 text-xs text-slate-500">
                <span>Kênh thông tin chính thức</span>
                <a
                  href={EVENT_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0052B4] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Fanpage sự kiện</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
