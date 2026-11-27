import { useEffect, useState } from 'react';
import { EVENT_CONFIG } from '../data/eventData';

interface CountdownState {
  status: 'upcoming' | 'live' | 'ended';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): CountdownState {
  const now = Date.now();
  const start = new Date(EVENT_CONFIG.startIso).getTime();
  const end = new Date(EVENT_CONFIG.endIso).getTime();

  if (now >= end) {
    return { status: 'ended', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (now >= start) {
    return { status: 'live', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = start - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { status: 'upcoming', days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

interface CountdownTimerProps {
  variant?: 'hero' | 'compact' | 'analog';
}

export function CountdownTimer({ variant = 'hero' }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => calculateTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Ngày', value: padTwo(timeLeft.days) },
    { label: 'Giờ', value: padTwo(timeLeft.hours) },
    { label: 'Phút', value: padTwo(timeLeft.minutes) },
    { label: 'Giây', value: padTwo(timeLeft.seconds) },
  ];

  if (timeLeft.status === 'live') {
    return (
      <div
        className={
          variant === 'hero'
            ? 'border border-[#22C3F0]/40 bg-white/10 rounded-xl px-5 py-4 text-white'
            : 'border border-[#0052B4]/20 bg-[#EBF5FC] rounded-xl px-4 py-3 text-[#041B44]'
        }
      >
        <p className="text-sm font-semibold">Sự kiện đang diễn ra tại Tòa nhà Golden Park, Hà Nội</p>
        <p className={`text-xs mt-1 ${variant === 'hero' ? 'text-sky-100/90' : 'text-slate-600'}`}>
          13:30 – 16:00 · Bạn vẫn có thể check-in trực tiếp tại sảnh sự kiện.
        </p>
      </div>
    );
  }

  if (timeLeft.status === 'ended') {
    return (
      <div
        className={
          variant === 'hero'
            ? 'border border-white/20 bg-white/10 rounded-xl px-5 py-4 text-white'
            : 'border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-slate-800'
        }
      >
        <p className="text-sm font-semibold">Đợt sự kiện 05/12/2026 đã khép lại</p>
        <p className={`text-xs mt-1 ${variant === 'hero' ? 'text-sky-100/85' : 'text-slate-600'}`}>
          Để lại thông tin bên dưới để nhận lịch trải nghiệm CEO FOR A DAY tiếp theo từ Greenwich Việt Nam.
        </p>
      </div>
    );
  }

  if (variant === 'analog') {
    return (
      <div
        aria-label="Đếm ngược tới sự kiện"
        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5"
      >
        <p className="text-xs font-bold text-[#0052B4] tracking-[0.01em] mb-2.5">
          Đếm ngược tới sự kiện · 13:30 ngày 05/12/2026
        </p>
        <div className="grid grid-cols-4 divide-x divide-slate-200 bg-white border border-slate-200 rounded-lg py-2.5 text-center">
          {units.map((unit) => (
            <div key={unit.label} className="px-1.5">
              <div className="text-lg sm:text-2xl font-extrabold text-[#041B44] tabular-nums leading-none tracking-[-0.03em]">
                {unit.value}
              </div>
              <div className="text-[11px] font-medium text-slate-500 mt-1">{unit.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="border border-slate-200 rounded-xl bg-white p-4">
        <p className="text-xs font-medium text-slate-500 mb-3">
          Đếm ngược tới sự kiện · 13:30 ngày 05/12/2026
        </p>
        <div className="grid grid-cols-4 divide-x divide-slate-200 text-center">
          {units.map((unit) => (
            <div key={unit.label} className="px-1">
              <div className="text-xl sm:text-2xl font-extrabold text-[#041B44] tabular-nums leading-none tracking-[-0.03em]">
                {unit.value}
              </div>
              <div className="text-[11px] font-medium text-slate-500 mt-1.5">{unit.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div aria-label="Đếm ngược tới sự kiện" className="w-full max-w-md">
      <p className="text-xs font-medium text-sky-200/95 tracking-[0.01em] mb-3">
        Đếm ngược tới sự kiện · 13:30 ngày 05/12/2026
      </p>
      <div className="grid grid-cols-4 border border-white/20 bg-white/[0.07] backdrop-blur-sm rounded-xl divide-x divide-white/15">
        {units.map((unit) => (
          <div key={unit.label} className="py-3.5 px-2 text-center">
            <div className="text-2xl sm:text-[32px] font-extrabold text-white tabular-nums leading-none tracking-[-0.03em]">
              {unit.value}
            </div>
            <div className="text-xs text-sky-200/90 mt-1.5 font-medium">{unit.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
