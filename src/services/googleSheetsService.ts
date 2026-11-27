import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const WORKSPACE_SCOPES = [
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/drive.file',
] as const;

// Strictly restrict Google Sheet creation & sync to the landing page creator (Organizer)
export const ORGANIZER_EMAIL = 'son.ht69@gmail.com';

export interface RegistrationRowRecord {
  referenceCode: string;
  submittedAt: string;
  fullName: string;
  phone: string;
  highSchool: string;
  email: string;
  role: string;
  companions: string;
  major: string;
  question: string;
  syncedToSheet?: boolean;
}

export interface SheetMetadata {
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
  sheetName: string;
}

const SHEET_META_STORAGE_KEY = 'cfad_greenwich_2026_sheet_meta';
export const LATEST_REGISTRATION_KEY = 'cfad_greenwich_2026_registration';
export const ALL_REGISTRATIONS_KEY = 'cfad_greenwich_2026_all_registrations';
const DEFAULT_SPREADSHEET_TITLE = 'Danh sách đăng ký CEO FOR A DAY — Greenwich Việt Nam';
const DEFAULT_TAB_TITLE = 'Danh sách đăng ký';

const HEADER_COLUMNS = [
  'Mã đăng ký',
  'Thời gian đăng ký',
  'Họ và tên',
  'Số điện thoại',
  'Trường THPT',
  'Email',
  'Đối tượng',
  'Số người đi cùng',
  'Chuyên ngành lớp học thử BIZ',
  'Câu hỏi / Thắc mắc',
];

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of WORKSPACE_SCOPES) {
  provider.addScope(scope);
}
provider.setCustomParameters({
  login_hint: ORGANIZER_EMAIL,
  prompt: 'select_account',
});

// Keep OAuth access token strictly in memory (never localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function isAuthorizedOrganizer(user: User | null): boolean {
  return Boolean(user?.email && user.email.toLowerCase() === ORGANIZER_EMAIL.toLowerCase());
}

export function loadAllRegistrations(): RegistrationRowRecord[] {
  try {
    const raw = window.localStorage.getItem(ALL_REGISTRATIONS_KEY);
    if (raw) return JSON.parse(raw) as RegistrationRowRecord[];
    const single = window.localStorage.getItem(LATEST_REGISTRATION_KEY);
    return single ? [JSON.parse(single) as RegistrationRowRecord] : [];
  } catch {
    return [];
  }
}

export function saveAllRegistrations(records: RegistrationRowRecord[]): void {
  try {
    window.localStorage.setItem(ALL_REGISTRATIONS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

export function initGoogleWorkspaceAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void,
) {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user && isAuthorizedOrganizer(user)) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.();
      }
    } else {
      if (user && !isAuthorizedOrganizer(user)) {
        await auth.signOut();
      }
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
}

export async function signInWithGoogleWorkspace(): Promise<{
  user: User;
  accessToken: string;
}> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);

    if (!isAuthorizedOrganizer(result.user)) {
      await auth.signOut();
      cachedAccessToken = null;
      throw new Error(
        `Tài khoản ${result.user.email || 'này'} không có quyền Ban tổ chức. Chỉ tài khoản tạo landing page (${ORGANIZER_EMAIL}) mới được phép tạo và quản lý file Google Sheet.`,
      );
    }

    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Không thể lấy quyền truy cập Google Sheets/Drive. Vui lòng thử lại.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export function getWorkspaceAccessToken(): string | null {
  return cachedAccessToken;
}

export async function signOutGoogleWorkspace(): Promise<void> {
  await auth.signOut();
  cachedAccessToken = null;
}

export function loadSavedSheetMetadata(): SheetMetadata | null {
  try {
    const raw = window.localStorage.getItem(SHEET_META_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SheetMetadata) : null;
  } catch {
    return null;
  }
}

export function saveSheetMetadata(meta: SheetMetadata | null): void {
  try {
    if (meta) {
      window.localStorage.setItem(SHEET_META_STORAGE_KEY, JSON.stringify(meta));
    } else {
      window.localStorage.removeItem(SHEET_META_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function recordToRow(record: RegistrationRowRecord): string[] {
  return [
    record.referenceCode,
    record.submittedAt,
    record.fullName,
    record.phone,
    record.highSchool,
    record.email,
    record.role,
    record.companions,
    record.major,
    record.question || '',
  ];
}

async function fetchFirstSheetName(spreadsheetId: string, accessToken: string): Promise<string> {
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets.properties.title`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Không thể đọc cấu trúc Google Sheet (${res.status}): ${text}`);
  }
  const data = (await res.json()) as {
    sheets?: { properties?: { title?: string } }[];
  };
  const firstTitle = data.sheets?.[0]?.properties?.title;
  return firstTitle || DEFAULT_TAB_TITLE;
}

export async function findExistingRegistrationSheet(
  accessToken: string,
): Promise<SheetMetadata | null> {
  const query = encodeURIComponent(
    `name = '${DEFAULT_SPREADSHEET_TITLE.replace(/'/g, "\\'")}' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`,
  );
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name,webViewLink)&pageSize=1`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as {
    files?: { id: string; name: string; webViewLink?: string }[];
  };
  const file = data.files?.[0];
  if (!file) return null;

  const sheetName = await fetchFirstSheetName(file.id, accessToken);
  const meta: SheetMetadata = {
    spreadsheetId: file.id,
    spreadsheetUrl:
      file.webViewLink || `https://docs.google.com/spreadsheets/d/${file.id}/edit`,
    title: file.name,
    sheetName,
  };
  saveSheetMetadata(meta);
  return meta;
}

export async function createRegistrationSpreadsheet(
  accessToken: string,
  initialRows: RegistrationRowRecord[] = [],
): Promise<SheetMetadata> {
  const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: DEFAULT_SPREADSHEET_TITLE,
        locale: 'vi_VN',
      },
      sheets: [
        {
          properties: {
            title: DEFAULT_TAB_TITLE,
            gridProperties: {
              frozenRowCount: 1,
            },
          },
        },
      ],
    }),
  });

  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Không thể tạo Google Sheet trên Drive (${createRes.status}): ${errText}`);
  }

  const created = (await createRes.json()) as {
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties?: { title?: string };
    sheets?: { properties?: { sheetId?: number; title?: string } }[];
  };

  const spreadsheetId = created.spreadsheetId;
  const sheetId = created.sheets?.[0]?.properties?.sheetId ?? 0;
  const sheetName = created.sheets?.[0]?.properties?.title || DEFAULT_TAB_TITLE;

  const values: string[][] = [HEADER_COLUMNS, ...initialRows.map(recordToRow)];
  const range = encodeURIComponent(`'${sheetName}'!A1`);

  const writeRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values }),
    },
  );

  if (!writeRes.ok) {
    const errText = await writeRes.text();
    throw new Error(`Đã tạo tệp nhưng chưa ghi được tiêu đề cột (${writeRes.status}): ${errText}`);
  }

  // Format header row cleanly with Greenwich navy fill & white bold text
  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: 0,
                endRowIndex: 1,
                startColumnIndex: 0,
                endColumnIndex: HEADER_COLUMNS.length,
              },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 0.016, green: 0.106, blue: 0.267 },
                  textFormat: {
                    foregroundColor: { red: 1, green: 1, blue: 1 },
                    bold: true,
                  },
                },
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat)',
            },
          },
          {
            autoResizeDimensions: {
              dimensions: {
                sheetId,
                dimension: 'COLUMNS',
                startIndex: 0,
                endIndex: HEADER_COLUMNS.length,
              },
            },
          },
        ],
      }),
    },
  );

  const meta: SheetMetadata = {
    spreadsheetId,
    spreadsheetUrl:
      created.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`,
    title: created.properties?.title || DEFAULT_SPREADSHEET_TITLE,
    sheetName,
  };
  saveSheetMetadata(meta);
  return meta;
}

export async function appendRegistrationRowsToSheet(
  accessToken: string,
  meta: SheetMetadata,
  records: RegistrationRowRecord[],
): Promise<number> {
  if (records.length === 0) return 0;

  const actualSheetName = await fetchFirstSheetName(meta.spreadsheetId, accessToken);
  const range = encodeURIComponent(`'${actualSheetName}'!A:J`);

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(meta.spreadsheetId)}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: records.map(recordToRow),
      }),
    },
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Không thể ghi dữ liệu đăng ký vào Google Sheet (${res.status}): ${errText}`);
  }

  return records.length;
}
