import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarPlus,
  CheckCircle2,
  Download,
  ExternalLink,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ATTENDEE_ROLES,
  BUSINESS_MAJORS,
  COMPANION_OPTIONS,
  EVENT_CONFIG,
  GOOGLE_FORM_ENTRIES,
  buildGoogleCalendarUrl,
  downloadEventIcs,
} from '../data/eventData';
import {
  LATEST_REGISTRATION_KEY,
  loadAllRegistrations,
  saveAllRegistrations,
  type RegistrationRowRecord,
} from '../services/googleSheetsService';
import { CountdownTimer } from './CountdownTimer';

interface RegistrationFormValues {
  fullName: string;
  phone: string;
  highSchool: string;
  email: string;
  role: string;
  companions: string;
  major: string;
  question: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  highSchool?: string;
  email?: string;
  role?: string;
  companions?: string;
  major?: string;
  consent?: string;
}

function validateVietnamesePhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s.-]/g, '');
  return /^(\+84|84|0)(3|5|7|8|9)[0-9]{8}$/.test(cleaned);
}

function validateEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CFAD-HN-${randomDigits}`;
}

export function RegistrationSection() {
  const [bannerError, setBannerError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const [savedReceipt, setSavedReceipt] = useState<RegistrationRowRecord | null>(() => {
    try {
      const raw = window.localStorage.getItem(LATEST_REGISTRATION_KEY);
      return raw ? (JSON.parse(raw) as RegistrationRowRecord) : null;
    } catch {
      return null;
    }
  });

  const [values, setValues] = useState<RegistrationFormValues>({
    fullName: '',
    phone: '',
    highSchool: '',
    email: '',
    role: ATTENDEE_ROLES[0],
    companions: COMPANION_OPTIONS[0].value,
    major: BUSINESS_MAJORS[0].name,
    question: '',
    consent: true,
  });

  useEffect(() => {
    if (!showSuccessPopup) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowSuccessPopup(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSuccessPopup]);

  const updateField = <K extends keyof RegistrationFormValues>(
    field: K,
    value: RegistrationFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Vui lòng nhập đầy đủ họ và tên của bạn.';
    }

    if (!values.phone.trim()) {
      nextErrors.phone = 'Vui lòng nhập số điện thoại liên hệ.';
    } else if (!validateVietnamesePhone(values.phone)) {
      nextErrors.phone = 'Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0912 345 678).';
    }

    if (!values.highSchool.trim()) {
      nextErrors.highSchool = 'Vui lòng nhập tên trường THPT của bạn (hoặc ghi "Tự do").';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Vui lòng nhập địa chỉ email để nhận vé xác nhận.';
    } else if (!validateEmail(values.email)) {
      nextErrors.email = 'Địa chỉ email không hợp lệ, vui lòng kiểm tra lại.';
    }

    if (!values.role) {
      nextErrors.role = 'Vui lòng chọn đối tượng tham dự.';
    }

    if (!values.companions) {
      nextErrors.companions = 'Vui lòng chọn số lượng người đi cùng.';
    }

    if (!values.major) {
      nextErrors.major = 'Vui lòng chọn 1 chuyên ngành bạn muốn trải nghiệm.';
    }

    if (!values.consent) {
      nextErrors.consent =
        'Vui lòng xác nhận đồng ý với Quy định bảo vệ dữ liệu cá nhân của Trường Đại học FPT.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitWarning(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    const payload = new URLSearchParams();
    payload.append(GOOGLE_FORM_ENTRIES.fullName, values.fullName.trim());
    payload.append(GOOGLE_FORM_ENTRIES.phone, values.phone.trim());
    payload.append(GOOGLE_FORM_ENTRIES.highSchool, values.highSchool.trim());
    payload.append(GOOGLE_FORM_ENTRIES.email, values.email.trim());
    payload.append(GOOGLE_FORM_ENTRIES.role, values.role);
    payload.append(GOOGLE_FORM_ENTRIES.companions, values.companions);
    payload.append(GOOGLE_FORM_ENTRIES.major, values.major);
    if (values.question.trim()) {
      payload.append(GOOGLE_FORM_ENTRIES.question, values.question.trim());
    }

    try {
      await fetch(EVENT_CONFIG.googleFormActionUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: payload.toString(),
      });
    } catch {
      setSubmitWarning(
        'Không thể kết nối trực tiếp tới máy chủ biểu mẫu do mạng cục bộ. Vui lòng thử lại hoặc nhắn tin qua Fanpage Greenwich Việt Nam để được hỗ trợ.',
      );
    }

    const receipt: RegistrationRowRecord = {
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      highSchool: values.highSchool.trim(),
      role: values.role,
      companions: values.companions,
      major: values.major,
      question: values.question.trim(),
      submittedAt: new Date().toLocaleString('vi-VN'),
      referenceCode: generateReferenceCode(),
      syncedToSheet: false,
    };

    try {
      window.localStorage.setItem(LATEST_REGISTRATION_KEY, JSON.stringify(receipt));
    } catch {
      // Ignore storage quota errors
    }

    const existing = loadAllRegistrations();
    saveAllRegistrations([receipt, ...existing]);

    setSavedReceipt(receipt);
    setSubmitting(false);
    setShowSuccessPopup(true);
  };

  const handleRegisterAnother = () => {
    try {
      window.localStorage.removeItem(LATEST_REGISTRATION_KEY);
    } catch {
      // Ignore
    }
    setShowSuccessPopup(false);
    setSavedReceipt(null);
    setSubmitWarning(null);
    setValues((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      highSchool: '',
      email: '',
      question: '',
    }));
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 text-sm text-[#041B44] bg-white border rounded-lg transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0052B4]/20 focus:border-[#0052B4]';

  return (
    <section
      id="dang-ky"
      className="py-10 sm:py-14 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Registration Frame crowned by the official Header Banner */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          {/* Official Panoramic Form Header Image */}
          <div className="w-full bg-[#041B44] border-b border-slate-200">
            {!bannerError ? (
              <img
                src={EVENT_CONFIG.kvHeaderAsset}
                alt="Banner đăng ký sự kiện CEO FOR A DAY — Từ ghế giảng đường đến bàn điều hành, 13:30 - 16:00 Thứ Bảy 05/12/2026"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="w-full h-auto block object-cover"
              />
            ) : (
              <div className="px-6 py-8 text-center text-white bg-gradient-to-r from-[#041B44] via-[#0052B4] to-[#041B44]">
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  Đăng ký CEO FOR A DAY — {EVENT_CONFIG.subtitle}
                </h2>
                <p className="text-sm text-sky-100 mt-2">
                  {EVENT_CONFIG.timeDisplay} · {EVENT_CONFIG.dateDisplay} · {EVENT_CONFIG.campusName}
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Left Event Summary Column */}
            <aside className="lg:col-span-4 p-5 sm:p-6 lg:p-7 space-y-5 bg-[#F1F6FC]/65">
              <div>
                <p className="text-xs font-bold text-[#0052B4] mb-1.5">
                  Biểu mẫu đăng ký chính thức
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-[#041B44] leading-[1.22]">
                  Đăng ký tham dự sự kiện
                </h2>
                <p className="text-sm font-normal text-slate-600 mt-2 leading-[1.6]">
                  Hoàn tất thông tin và sẵn sàng cho buổi trải nghiệm thú vị sắp tới nhé
                </p>
              </div>

              <dl className="space-y-3 text-sm border-t border-slate-200 pt-4">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Thời gian</dt>
                  <dd className="font-bold text-[#041B44] mt-0.5 tabular-nums">
                    {EVENT_CONFIG.timeDisplay}, {EVENT_CONFIG.dateDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Địa điểm</dt>
                  <dd className="font-medium text-[#041B44] mt-0.5 leading-snug">
                    {EVENT_CONFIG.shortAddress}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Chi phí tham dự</dt>
                  <dd className="font-semibold text-[#0052B4] mt-0.5">Miễn phí</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-slate-200 space-y-2 text-xs">
                <p className="text-slate-500">Thông tin sự kiện trên kênh chính thức:</p>
                <a
                  href={EVENT_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0052B4] hover:underline"
                >
                  <span>Xem bài đăng sự kiện trên Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </aside>

            {/* Right Interactive Registration Column — Countdown directly above Personal Info */}
            <div
              id="form-ho-va-ten"
              className="lg:col-span-8 p-5 sm:p-6 lg:p-8 bg-white scroll-mt-20 space-y-6"
            >
              {/* Event Countdown directly above Personal Registration Info */}
              <CountdownTimer variant="analog" />

              {savedReceipt ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5 pb-5 border-b border-slate-200">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-emerald-700">
                        Đăng ký thành công · Mã tham dự {savedReceipt.referenceCode}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#041B44] mt-1">
                        Thông tin đăng ký của bạn đã được ghi nhận
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5">
                        Hẹn gặp bạn tại Greenwich Việt Nam — Cơ sở Hà Nội vào lúc 13:30, Thứ Bảy
                        ngày 05/12/2026.
                      </p>
                    </div>
                  </div>

                  {submitWarning && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                      <p>{submitWarning}</p>
                    </div>
                  )}

                  {/* Clean Attendee Confirmation Summary */}
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-200">
                      <span className="text-sm font-bold tracking-[-0.01em] text-[#041B44]">
                        Phiếu xác nhận tham dự CEO FOR A DAY
                      </span>
                      <span className="text-xs font-bold text-[#0052B4] tabular-nums">
                        {savedReceipt.referenceCode}
                      </span>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                      <div>
                        <dt className="text-xs text-slate-500">Họ và tên</dt>
                        <dd className="font-semibold text-[#041B44] mt-0.5">
                          {savedReceipt.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Số điện thoại</dt>
                        <dd className="font-semibold text-[#041B44] tabular-nums mt-0.5">
                          {savedReceipt.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Email</dt>
                        <dd className="font-medium text-[#041B44] mt-0.5 break-all">
                          {savedReceipt.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Trường THPT</dt>
                        <dd className="font-medium text-[#041B44] mt-0.5">
                          {savedReceipt.highSchool}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Đối tượng &amp; Đi cùng</dt>
                        <dd className="font-medium text-[#041B44] mt-0.5">
                          {savedReceipt.role} ·{' '}
                          {savedReceipt.companions === 'Tôi chỉ đi một mình'
                            ? 'Đi một mình'
                            : `Đi cùng ${savedReceipt.companions} người`}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Chuyên ngành lớp học thử BIZ</dt>
                        <dd className="font-semibold text-[#0052B4] mt-0.5">
                          {savedReceipt.major}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Action Buttons for Calendar & Re-register */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildGoogleCalendarUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0052B4] hover:bg-[#003F8C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>Thêm vào Google Calendar</span>
                    </a>

                    <button
                      type="button"
                      onClick={downloadEventIcs}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#041B44] bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      <span>Tải lịch (.ics)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRegisterAnother}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-[#041B44] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Đăng ký lại</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                  {/* Personal Info 2x2 Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cfad-fullName"
                        className="block text-sm font-semibold text-[#041B44] mb-1.5"
                      >
                        Họ và tên <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="cfad-fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Nguyễn Minh Anh"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cfad-phone"
                        className="block text-sm font-semibold text-[#041B44] mb-1.5"
                      >
                        Số điện thoại <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="cfad-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="0912 345 678"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.phone ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cfad-highSchool"
                        className="block text-sm font-semibold text-[#041B44] mb-1.5"
                      >
                        Trường THPT của bạn <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="cfad-highSchool"
                        type="text"
                        placeholder="Ví dụ: THPT Yên Hòa, Hà Nội"
                        value={values.highSchool}
                        onChange={(e) => updateField('highSchool', e.target.value)}
                        aria-invalid={Boolean(errors.highSchool)}
                        className={`${inputBaseClass} ${
                          errors.highSchool ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.highSchool && (
                        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.highSchool}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cfad-email"
                        className="block text-sm font-semibold text-[#041B44] mb-1.5"
                      >
                        Email <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="cfad-email"
                        type="email"
                        autoComplete="email"
                        placeholder="minhanh@email.com"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Role & Companions Fieldsets */}
                  <div className="space-y-5 pt-1">
                    <fieldset>
                      <legend className="text-sm font-semibold text-[#041B44] mb-2">
                        Bạn / Anh Chị là <span className="text-rose-600">*</span>
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {ATTENDEE_ROLES.map((role) => {
                          const active = values.role === role;
                          return (
                            <button
                              key={role}
                              type="button"
                              onClick={() => updateField('role', role)}
                              aria-pressed={active}
                              className={`px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold rounded-lg border text-center transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4] ${
                                active
                                  ? 'bg-[#041B44] text-white border-[#041B44]'
                                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#0052B4]'
                              }`}
                            >
                              {role}
                            </button>
                          );
                        })}
                      </div>
                      {errors.role && (
                        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.role}</span>
                        </p>
                      )}
                    </fieldset>

                    <fieldset>
                      <legend className="text-sm font-semibold text-[#041B44] mb-2">
                        Số người đi cùng bạn <span className="text-rose-600">*</span>
                      </legend>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {COMPANION_OPTIONS.map((opt) => {
                          const active = values.companions === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => updateField('companions', opt.value)}
                              aria-pressed={active}
                              className={`px-3 py-2.5 text-xs sm:text-[13px] font-semibold rounded-lg border text-center transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4] ${
                                active
                                  ? 'bg-[#041B44] text-white border-[#041B44]'
                                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#0052B4]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </div>

                  {/* Trial Class Major Selector */}
                  <fieldset className="pt-1">
                    <legend className="text-sm font-semibold text-[#041B44] mb-2">
                      Chuyên ngành bạn mong muốn trải nghiệm NHẤT tại lớp học thử{' '}
                      <span className="text-rose-600">*</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {BUSINESS_MAJORS.map((major) => {
                        const active = values.major === major.name;
                        return (
                          <button
                            key={major.id}
                            type="button"
                            onClick={() => updateField('major', major.name)}
                            aria-pressed={active}
                            className={`px-4 py-3 text-left rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4] ${
                              active
                                ? 'bg-[#EBF5FC] border-[#0052B4] text-[#041B44]'
                                : 'bg-white border-slate-300 text-slate-700 hover:border-[#0052B4]/60'
                            }`}
                          >
                            <span className="text-sm font-semibold leading-snug">{major.name}</span>
                            <span
                              aria-hidden="true"
                              className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                                active ? 'border-[#0052B4] bg-[#0052B4]' : 'border-slate-300'
                              }`}
                            >
                              {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.major && (
                      <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.major}</span>
                      </p>
                    )}
                  </fieldset>

                  {/* Optional Question */}
                  <div>
                    <label
                      htmlFor="cfad-question"
                      className="block text-sm font-semibold text-[#041B44] mb-1.5"
                    >
                      Bạn có câu hỏi hoặc thắc mắc nào dành cho Greenwich Việt Nam không?{' '}
                      <span className="font-normal text-slate-400">(Không bắt buộc)</span>
                    </label>
                    <textarea
                      id="cfad-question"
                      rows={3}
                      placeholder="Ví dụ: Em muốn hỏi thêm về học bổng, yêu cầu tiếng Anh đầu vào hoặc lộ trình học ngành Marketing..."
                      value={values.question}
                      onChange={(e) => updateField('question', e.target.value)}
                      className={`${inputBaseClass} border-slate-300 resize-y`}
                    />
                  </div>

                  {/* Privacy Consent Checkbox */}
                  <div className="pt-1">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) => updateField('consent', e.target.checked)}
                        className="mt-1 w-4 h-4 rounded border-slate-300 text-[#0052B4] focus:ring-[#0052B4] shrink-0"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        Bằng việc hoàn tất đăng ký, bạn đồng ý cho phép Greenwich Việt Nam{' '}
                        <em>
                          (đơn vị thành viên của Công ty TNHH Giáo dục FPT hay còn gọi là Trường Đại
                          học FPT)
                        </em>{' '}
                        lưu trữ thông tin cá nhân theo{' '}
                        <a
                          href={EVENT_CONFIG.privacyPolicyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0052B4] underline underline-offset-2"
                        >
                          Quy định bảo vệ dữ liệu cá nhân của Trường Đại học FPT
                        </a>{' '}
                        và sử dụng hình ảnh, tư liệu ghi nhận tại sự kiện cho mục đích truyền thông
                        giáo dục trên các kênh chính thức của nhà trường.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.consent}</span>
                      </p>
                    )}
                  </div>

                  {/* Primary Submit Action */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
                    <p className="text-xs text-slate-500">
                      Thông tin được gửi trực tiếp về hệ thống đăng ký Greenwich Việt Nam.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-[#0052B4] hover:bg-[#003F8C] disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052B4]"
                    >
                      {submitting ? 'Đang gửi đăng ký...' : 'Đăng ký tham dự'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Registration Success Popup Modal with Blurred Backdrop */}
      {showSuccessPopup && savedReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cfad-success-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041B44]/55 backdrop-blur-md"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 text-center">
            <button
              type="button"
              onClick={() => setShowSuccessPopup(false)}
              aria-label="Đóng thông báo"
              className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-[#041B44] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>

            <h3
              id="cfad-success-popup-title"
              className="text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[#041B44] leading-snug"
            >
              Chúc mừng bạn đăng ký thành công, rất mong chờ gặp bạn tại sự kiện
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
              Mã tham dự của bạn:{' '}
              <strong className="font-bold text-[#0052B4] tabular-nums">
                {savedReceipt.referenceCode}
              </strong>
              {' · '}13:30, Thứ Bảy 05/12/2026 tại Greenwich Việt Nam — Tòa nhà Golden Park.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowSuccessPopup(false)}
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0052B4] hover:bg-[#003F8C] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Xem lại thông tin đã đăng ký
              </button>

              <button
                type="button"
                onClick={handleRegisterAnother}
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#041B44] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Đăng ký lại
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
