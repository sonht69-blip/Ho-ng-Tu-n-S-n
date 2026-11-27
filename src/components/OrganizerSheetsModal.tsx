import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Lock,
  LogOut,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  ORGANIZER_EMAIL,
  appendRegistrationRowsToSheet,
  createRegistrationSpreadsheet,
  findExistingRegistrationSheet,
  getWorkspaceAccessToken,
  initGoogleWorkspaceAuth,
  loadAllRegistrations,
  loadSavedSheetMetadata,
  saveAllRegistrations,
  signInWithGoogleWorkspace,
  signOutGoogleWorkspace,
  type RegistrationRowRecord,
  type SheetMetadata,
} from '../services/googleSheetsService';

interface OrganizerSheetsModalProps {
  open: boolean;
  onClose: () => void;
}

type PendingAction =
  | { type: 'create'; recordsToWrite: RegistrationRowRecord[] }
  | { type: 'append'; recordsToWrite: RegistrationRowRecord[] };

function GoogleLogoSvg() {
  return (
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className="w-[18px] h-[18px] shrink-0 block"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  );
}

export function OrganizerSheetsModal({ open, onClose }: OrganizerSheetsModalProps) {
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [sheetMeta, setSheetMeta] = useState<SheetMetadata | null>(() => loadSavedSheetMetadata());
  const [registrations, setRegistrations] = useState<RegistrationRowRecord[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  useEffect(() => {
    const unsubscribe = initGoogleWorkspaceAuth(
      (user) => {
        setGoogleUser(user);
        setNeedsAuth(false);
      },
      () => {
        setGoogleUser(null);
        setNeedsAuth(true);
      },
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (open) {
      setRegistrations(loadAllRegistrations());
      setSheetMeta(loadSavedSheetMetadata());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) {
        if (pendingAction) {
          setPendingAction(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, busy, pendingAction, onClose]);

  if (!open) return null;

  const unsyncedRecords = registrations.filter((item) => !item.syncedToSheet);

  const handleSignIn = async () => {
    setIsLoggingIn(true);
    setNotice(null);
    try {
      const { user, accessToken } = await signInWithGoogleWorkspace();
      setGoogleUser(user);
      setNeedsAuth(false);

      const existing = await findExistingRegistrationSheet(accessToken);
      if (existing) {
        setSheetMeta(existing);
      }
    } catch (err) {
      setNotice({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Đăng nhập Google chưa hoàn tất. Vui lòng thử lại.',
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutGoogleWorkspace();
    setGoogleUser(null);
    setNeedsAuth(true);
    setNotice(null);
  };

  const requestCreateSheet = () => {
    const token = getWorkspaceAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setNotice({
        type: 'error',
        text: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại bằng tài khoản Ban tổ chức.',
      });
      return;
    }
    setPendingAction({
      type: 'create',
      recordsToWrite: unsyncedRecords.length > 0 ? unsyncedRecords : registrations,
    });
  };

  const requestSyncRows = () => {
    const token = getWorkspaceAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setNotice({
        type: 'error',
        text: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại bằng tài khoản Ban tổ chức.',
      });
      return;
    }
    if (!sheetMeta) {
      setPendingAction({
        type: 'create',
        recordsToWrite: registrations,
      });
      return;
    }
    if (unsyncedRecords.length === 0) {
      setNotice({
        type: 'success',
        text: 'Toàn bộ lượt đăng ký hiện tại đã được đồng bộ về Google Sheet.',
      });
      return;
    }
    setPendingAction({
      type: 'append',
      recordsToWrite: unsyncedRecords,
    });
  };

  const executeConfirmedAction = async () => {
    if (!pendingAction) return;
    const token = getWorkspaceAccessToken();
    if (!token) {
      setPendingAction(null);
      setNeedsAuth(true);
      setNotice({
        type: 'error',
        text: 'Vui lòng đăng nhập lại bằng tài khoản Ban tổ chức.',
      });
      return;
    }

    setBusy(true);
    setNotice(null);

    try {
      if (pendingAction.type === 'create') {
        const created = await createRegistrationSpreadsheet(token, pendingAction.recordsToWrite);
        setSheetMeta(created);
        if (pendingAction.recordsToWrite.length > 0) {
          const syncedCodes = new Set(pendingAction.recordsToWrite.map((r) => r.referenceCode));
          const updated = registrations.map((item) =>
            syncedCodes.has(item.referenceCode) ? { ...item, syncedToSheet: true } : item,
          );
          saveAllRegistrations(updated);
          setRegistrations(updated);
        }
        setNotice({
          type: 'success',
          text:
            pendingAction.recordsToWrite.length > 0
              ? `Đã tạo tệp Google Sheet trên Drive và ghi ${pendingAction.recordsToWrite.length} lượt đăng ký.`
              : 'Đã tạo tệp Google Sheet mới trên Google Drive của Ban tổ chức.',
        });
      } else if (pendingAction.type === 'append' && sheetMeta) {
        const count = await appendRegistrationRowsToSheet(
          token,
          sheetMeta,
          pendingAction.recordsToWrite,
        );
        const syncedCodes = new Set(pendingAction.recordsToWrite.map((r) => r.referenceCode));
        const updated = registrations.map((item) =>
          syncedCodes.has(item.referenceCode) ? { ...item, syncedToSheet: true } : item,
        );
        saveAllRegistrations(updated);
        setRegistrations(updated);
        setNotice({
          type: 'success',
          text: `Đã cập nhật thêm ${count} lượt đăng ký vào Google Sheet trên Drive.`,
        });
      }
      setPendingAction(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Không thể kết nối Google Sheets. Vui lòng thử lại.',
      });
      setPendingAction(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="organizer-sheets-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041B44]/60 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#EBF5FC] text-[#0052B4] flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 id="organizer-sheets-title" className="text-base font-extrabold text-[#041B44]">
                Quản trị Ban tổ chức · Google Sheet đăng ký
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Chỉ dành riêng cho tài khoản tạo landing page ({ORGANIZER_EMAIL})
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            aria-label="Đóng cửa sổ quản trị"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-[#041B44] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {needsAuth ? (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Vui lòng đăng nhập bằng tài khoản Google của Ban tổ chức để tạo tệp Google Sheet trên
              Google Drive và đồng bộ danh sách khách đăng ký tham dự sự kiện.
            </p>
            <button
              type="button"
              onClick={handleSignIn}
              disabled={isLoggingIn}
              className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-[#1F1F1F] text-sm font-medium shadow-xs transition-colors cursor-pointer disabled:opacity-60"
            >
              <GoogleLogoSvg />
              <span>{isLoggingIn ? 'Đang xác thực Ban tổ chức...' : 'Sign in with Google'}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold text-[#041B44] truncate">
                  {googleUser?.email || ORGANIZER_EMAIL}
                </span>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-rose-600 cursor-pointer shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Đăng xuất</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                <p className="text-xs text-slate-500">Lượt đăng ký ghi nhận</p>
                <p className="text-xl font-extrabold text-[#041B44] tabular-nums mt-0.5">
                  {registrations.length}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                <p className="text-xs text-slate-500">Chờ đồng bộ lên Sheet</p>
                <p className="text-xl font-extrabold text-[#0052B4] tabular-nums mt-0.5">
                  {unsyncedRecords.length}
                </p>
              </div>
            </div>

            {!sheetMeta ? (
              <button
                type="button"
                onClick={requestCreateSheet}
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                <FileSpreadsheet className="w-4 h-4 shrink-0" />
                <span>Tạo file Google Sheet trên Drive của tôi</span>
              </button>
            ) : (
              <div className="space-y-2.5">
                <a
                  href={sheetMeta.spreadsheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between gap-2 px-4 py-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-sm font-semibold transition-colors"
                >
                  <span className="truncate">Mở file Google Sheet trên Drive</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={requestSyncRows}
                  disabled={busy || unsyncedRecords.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0052B4] hover:bg-[#003F8C] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4 shrink-0" />
                  <span>
                    {unsyncedRecords.length > 0
                      ? `Đồng bộ ${unsyncedRecords.length} lượt đăng ký về Google Sheet`
                      : 'Tất cả lượt đăng ký đã được đồng bộ'}
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        {notice && (
          <p
            className={`text-xs leading-relaxed rounded-lg px-3.5 py-2.5 border ${
              notice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}
          >
            {notice.text}
          </p>
        )}

        {/* Confirmation overlay inside modal before mutating Google Drive/Sheets */}
        {pendingAction && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
            <p className="text-xs sm:text-sm font-bold text-[#041B44]">
              {pendingAction.type === 'create'
                ? 'Xác nhận tạo tệp Google Sheet mới trên Google Drive?'
                : `Xác nhận ghi ${pendingAction.recordsToWrite.length} lượt đăng ký vào Google Sheet?`}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              {pendingAction.type === 'create'
                ? 'Hệ thống sẽ tạo bảng tính "Danh sách đăng ký CEO FOR A DAY — Greenwich Việt Nam" trên Google Drive của bạn kèm đầy đủ các cột thông tin đăng ký.'
                : `Dữ liệu sẽ được thêm vào bảng tính "${sheetMeta?.title}".`}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => setPendingAction(null)}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={executeConfirmedAction}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer disabled:opacity-60"
              >
                {busy ? 'Đang xử lý...' : 'Xác nhận'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
