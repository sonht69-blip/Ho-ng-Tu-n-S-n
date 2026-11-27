import { ExternalLink } from 'lucide-react';
import { CORE_EXPERIENCES, EVENT_CONFIG } from '../data/eventData';

export function ExperienceSection() {
  return (
    <section id="gioi-thieu" className="py-10 sm:py-14 bg-[#F8FAFC] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Continuous Full-Width Heading + Concise Intro & Greenwich Vietnam ~50-word Spotlight */}
        <div className="pb-8 sm:pb-10 border-b border-slate-200/90 space-y-5">
          <h2 className="text-xl sm:text-2xl md:text-[26px] lg:text-[32px] font-extrabold tracking-[-0.025em] text-[#041B44] leading-[1.2]">
            Chọn ngành đại học bắt đầu từ trải nghiệm thực tế công việc
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            <div className="lg:col-span-7 space-y-3.5 text-[15px] sm:text-base leading-[1.68]">
              <p className="italic font-medium text-[#0B2249]">
                Một nhà quản trị thực sự làm những công việc gì? Điều gì diễn ra phía sau những
                quyết định quan trọng của doanh nghiệp — và bạn có thực sự phù hợp với vai trò người
                điều hành?
              </p>
              <p className="font-normal text-slate-600">
                <strong className="font-bold text-[#041B44]">CEO for a Day</strong> giúp học sinh
                THPT và phụ huynh hiểu rõ khối ngành Kinh doanh – Quản trị thông qua đối thoại trực
                tiếp cùng nhà quản lý, trải nghiệm lớp học tình huống thực tế và tư vấn 1:1 cùng đội
                ngũ giảng viên Greenwich Việt Nam.
              </p>
            </div>

            {/* Ultra-concise (~50 words) Greenwich Vietnam intro connected to the event with homepage link */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3">
              <p className="text-xs font-bold tracking-[0.01em] text-[#0052B4]">
                Về Greenwich Việt Nam
              </p>
              <p className="text-sm font-normal text-slate-600 leading-[1.65]">
                <strong className="font-semibold text-[#041B44]">Greenwich Việt Nam</strong> là
                chương trình liên kết quốc tế giữa Đại học Greenwich (Vương quốc Anh) và Trường Đại
                học FPT, đào tạo chuẩn Anh Quốc và cấp bằng Cử nhân toàn cầu. Sự kiện CEO FOR A DAY
                là dịp để học sinh THPT trực tiếp trải nghiệm phương pháp học thực tiễn đặc trưng
                của trường.
              </p>
              <a
                href={EVENT_CONFIG.greenwichHomepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0052B4] hover:text-[#003F8C] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                <span>Khám phá thêm tại greenwich.edu.vn</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* 5 Core Values — Clean 2+2+1 full-width on tablet, 2+3 balanced on desktop with crisp single-line titles */}
        <div id="hoat-dong" className="pt-8 sm:pt-10 scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 lg:gap-6 mb-6">
            <div>
              <p className="text-xs font-bold text-[#0052B4] mb-1.5">5 trải nghiệm trọng tâm</p>
              <h3 className="text-2xl sm:text-[28px] lg:text-[32px] font-extrabold tracking-[-0.025em] text-[#041B44] leading-[1.2]">
                Giá trị nhận được khi tham dự sự kiện
              </h3>
            </div>
            <p className="text-sm font-normal text-slate-500 max-w-md leading-[1.6]">
              Cấu trúc hoạt động súc tích, kết hợp song song giữa trải nghiệm của học sinh và phiên
              đồng hành dành riêng cho phụ huynh.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-5">
            {CORE_EXPERIENCES.map((item, idx) => {
              const colClass =
                idx === 0
                  ? 'sm:col-span-1 lg:col-span-3 bg-[#041B44] text-white border border-[#0D2E6B]'
                  : idx === 1
                    ? 'sm:col-span-1 lg:col-span-3 bg-[#EBF5FC] text-[#041B44] border border-[#CBE2F7]'
                    : idx === 4
                      ? 'sm:col-span-2 lg:col-span-2 bg-white text-[#041B44] border border-slate-200'
                      : 'sm:col-span-1 lg:col-span-2 bg-white text-[#041B44] border border-slate-200';

              const isDark = idx === 0;
              const isBottomRow = idx >= 2;

              return (
                <article
                  key={item.number}
                  className={`${colClass} rounded-xl p-5 xl:p-6 flex flex-col justify-between`}
                >
                  <div>
                    <div
                      className={`text-sm font-extrabold tabular-nums tracking-[-0.01em] mb-3 ${
                        isDark ? 'text-[#22C3F0]' : 'text-[#0052B4]'
                      }`}
                    >
                      {item.number}.
                    </div>
                    <h4
                      className={`font-bold tracking-[-0.018em] leading-[1.3] mb-2.5 ${
                        isBottomRow ? 'text-[15.5px] xl:text-[17px]' : 'text-lg sm:text-[20px]'
                      } ${isDark ? 'text-white' : 'text-[#041B44]'}`}
                    >
                      {item.title}
                    </h4>
                    <p
                      className={`text-sm font-normal leading-[1.62] ${
                        isDark ? 'text-sky-100/90 tracking-[0.005em]' : 'text-slate-600'
                      }`}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-3.5 border-t text-xs italic font-medium leading-relaxed ${
                      isDark
                        ? 'border-white/15 text-sky-200'
                        : idx === 1
                          ? 'border-[#B6D7F5] text-[#004699]'
                          : 'border-slate-100 text-slate-500'
                    }`}
                  >
                    {item.outcome}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
