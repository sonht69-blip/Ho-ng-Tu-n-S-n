export const EVENT_CONFIG = {
  title: 'CEO for a Day',
  subtitle: 'Từ ghế giảng đường đến bàn điều hành',
  // Official event start & end in Vietnam timezone (GMT+7)
  startIso: '2026-12-05T13:30:00+07:00',
  endIso: '2026-12-05T16:00:00+07:00',
  dateDisplay: 'Thứ Bảy, 05/12/2026',
  timeDisplay: '13:30 – 16:00',
  campusName: 'Greenwich Việt Nam — Cơ sở Hà Nội',
  address: 'Tòa nhà Golden Park, Số 2 Phạm Văn Bạch, Phường Cầu Giấy, Thành phố Hà Nội',
  shortAddress: 'Tòa nhà Golden Park, Số 2 Phạm Văn Bạch, Cầu Giấy, Hà Nội',
  incentiveAmount: '5.000.000đ',
  incentiveNote: 'Ưu đãi học phí trị giá 5.000.000 VNĐ dành cho học sinh đăng ký và tham gia sự kiện.',
  facebookUrl: 'https://www.facebook.com/share/p/1FP5ybWQv8/',
  officialFacebookUrl: 'https://www.facebook.com/GreenwichVietnam',
  officialTikTokUrl: 'https://www.tiktok.com/@greenwichvietnam',
  googleFormUrl: 'https://forms.gle/83xamJzzfj1AoF99A',
  googleFormActionUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeMwjbzC31gcp8Iqv0aDGnkLRSMg9L3yxK8Q8xDxCjsNq8nzQ/formResponse',
  privacyPolicyUrl: 'https://fpt.edu.vn/thu-vien-anh/11140',
  greenwichHomepageUrl: 'https://greenwich.edu.vn/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=T%C3%B2a+nh%C3%A0+Golden+Park+S%E1%BB%91+2+Ph%E1%BA%A1m+V%C4%83n+B%E1%BA%A1ch+C%E1%BA%A7u+Gi%E1%BA%A5y+H%C3%A0+N%E1%BB%99i',
  kvSquareAsset: '/assets/aistudio/KV_CFAD_129f1613.png',
  kvHeaderAsset: '/assets/aistudio/Header_Form_26c431f6.png',
  logoGreenwichWhite: '/assets/aistudio/Logo_Greenwich_Vietnam_white_a30eeef7.png',
  logoSuperUniWhite: '/assets/aistudio/super_uniArtboard_13_3dc313c8.png',
} as const;

export interface CampusInfo {
  id: string;
  name: string;
  address: string;
  phone: string;
  hotline: string;
}

export const GREENWICH_CAMPUSES: CampusInfo[] = [
  {
    id: 'hanoi',
    name: 'Cơ sở Hà Nội',
    address: 'Tòa nhà Golden Park, Số 2 Phạm Văn Bạch, Phường Cầu Giấy, TP. Hà Nội',
    phone: '024.7300.2266',
    hotline: '0971.274.545 | 0981.558.080',
  },
  {
    id: 'hcm',
    name: 'Cơ sở TP. Hồ Chí Minh',
    address: 'Tòa nhà Cộng Hòa Garden, Số 20 Cộng Hòa, Phường Bảy Hiền, TP. Hồ Chí Minh',
    phone: '028.7300.2266',
    hotline: '0933.108.554 | 0971.294.545',
  },
  {
    id: 'danang',
    name: 'Cơ sở Đà Nẵng',
    address: 'Số 658 Ngô Quyền, Phường An Hải, TP. Đà Nẵng',
    phone: '0236.730.2266',
    hotline: '0934.892.687',
  },
  {
    id: 'cantho',
    name: 'Cơ sở Cần Thơ',
    address: 'Tòa Gamma, Trường Đại học FPT Cần Thơ, Số 600 Nguyễn Văn Cừ, Phường An Bình, TP. Cần Thơ',
    phone: '0292.730.0068',
    hotline: '0936.600.861 | 0968.670.804',
  },
];

export const GOOGLE_FORM_ENTRIES = {
  fullName: 'entry.958269025',
  phone: 'entry.1938673636',
  highSchool: 'entry.1940034457',
  email: 'entry.1069706060',
  role: 'entry.321248907',
  companions: 'entry.983953408',
  major: 'entry.599622850',
  question: 'entry.952453709',
} as const;

export const ATTENDEE_ROLES = [
  'Học sinh lớp 12',
  'Phụ huynh tìm hiểu thông tin',
  'Thí sinh tự do',
] as const;

export const COMPANION_OPTIONS = [
  { value: 'Tôi chỉ đi một mình', label: 'Đi một mình' },
  { value: '1', label: '+1 người' },
  { value: '2', label: '+2 người' },
  { value: '3', label: '+3 người' },
] as const;

export interface ExperienceItem {
  number: string;
  title: string;
  summary: string;
  outcome: string;
}

export const CORE_EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    title: 'Gặp gỡ nhà quản lý doanh nghiệp',
    summary:
      'Lắng nghe câu chuyện thực tế về công việc điều hành, những quyết định quan trọng và trách nhiệm của người dẫn dắt doanh nghiệp.',
    outcome: 'Hiểu đúng công việc quản trị từ người trong nghề.',
  },
  {
    number: '02',
    title: 'Trải nghiệm lớp học BIZ thực tế',
    summary:
      'Cùng giảng viên Greenwich Việt Nam phân tích tình huống kinh doanh, làm việc nhóm, ra quyết định và bảo vệ phương án của mình.',
    outcome: 'Trực tiếp đóng vai nhà quản lý giải quyết tình huống giả định, học từ thực tế.',
  },
  {
    number: '03',
    title: 'Khám phá 6 chuyên ngành Quản trị',
    summary:
      'Tìm hiểu cấu trúc khối ngành BIZ, nội dung học tập và cơ hội nghề nghiệp thực tế tương ứng với từng chuyên ngành.',
    outcome: 'Chọn ngành dựa trên hiểu biết và trải nghiệm thực thay vì theo cảm tính.',
  },
  {
    number: '04',
    title: 'Khám phá năng lực bản thân',
    summary:
      'Nhận diện sở thích, thế mạnh cá nhân và những tố chất cần thiết để theo đuổi lĩnh vực kinh doanh, quản trị.',
    outcome: 'Kiểm chứng mức độ phù hợp của bản thân với ngành học.',
  },
  {
    number: '05',
    title: 'Hướng nghiệp 1:1 cùng chuyên gia',
    summary:
      'Trao đổi trực tiếp với giảng viên và chuyên gia tuyển sinh Greenwich Việt Nam về lộ trình học tập, học bổng và cơ hội nghề nghiệp.',
    outcome: 'Xây dựng lộ trình học đại học rõ ràng và định hướng học quốc tế.',
  },
];

export interface BusinessMajor {
  id: string;
  name: string;
  englishName: string;
  shortDesc: string;
  trialChallenge: string;
  focusAreas: string[];
  careerPaths: string[];
}

export const BUSINESS_MAJORS: BusinessMajor[] = [
  {
    id: 'qtkd',
    name: 'Quản trị Kinh doanh',
    englishName: 'Business Management',
    shortDesc:
      'Xây dựng tư duy chiến lược toàn diện từ vận hành doanh nghiệp, quản trị tài chính đến lãnh đạo đội ngũ trong môi trường kinh doanh toàn cầu.',
    trialChallenge:
      'Nhập vai Giám đốc điều hành cân đối ngân sách, tái cấu trúc mô hình kinh doanh và quyết định chiến lược mở rộng thị trường cho một thương hiệu đang tăng trưởng.',
    focusAreas: [
      'Hoạch định chiến lược doanh nghiệp',
      'Quản trị vận hành & nhân sự',
      'Phân tích tài chính và ra quyết định',
    ],
    careerPaths: [
      'Chuyên viên hoạch định chiến lược',
      'Quản lý phát triển kinh doanh',
      'Nhà sáng lập / Điều hành doanh nghiệp',
    ],
  },
  {
    id: 'marketing',
    name: 'Quản trị Marketing',
    englishName: 'Marketing Management',
    shortDesc:
      'Nắm bắt tâm lý khách hàng, xây dựng định vị thương hiệu và triển khai các chiến dịch tăng trưởng tích hợp trên nền tảng số và thương mại hiện đại.',
    trialChallenge:
      'Xây dựng kế hoạch tung sản phẩm mới trong 90 ngày với ngân sách giới hạn: xác định chân dung khách hàng mục tiêu, thông điệp chủ đạo và kênh chuyển đổi hiệu quả.',
    focusAreas: [
      'Chiến lược thương hiệu & hành vi khách hàng',
      'Digital Marketing & phân tích dữ liệu',
      'Truyền thông tiếp thị tích hợp (IMC)',
    ],
    careerPaths: [
      'Brand Manager',
      'Digital Marketing Specialist',
      'Growth & Performance Marketer',
    ],
  },
  {
    id: 'su-kien',
    name: 'Quản trị Sự kiện',
    englishName: 'Events Management',
    shortDesc:
      'Làm chủ quy trình thiết kế ý tưởng, điều phối nguồn lực, kiểm soát rủi ro và kiến tạo những trải nghiệm thương hiệu, hội nghị và lễ hội quy mô lớn.',
    trialChallenge:
      'Điều phối kịch bản khủng hoảng phút chót cho một lễ ra mắt sản phẩm 1.000 khách mời: phân bổ nguồn lực, xử lý vận hành và đảm bảo trải nghiệm khách tham dự.',
    focusAreas: [
      'Thiết kế trải nghiệm & kịch bản sự kiện',
      'Quản trị ngân sách, tài trợ & đối tác',
      'Điều phối vận hành và quản trị rủi ro',
    ],
    careerPaths: [
      'Event Manager / Producer',
      'Chuyên viên tổ chức sự kiện thương hiệu',
      'Quản lý hội nghị & triển lãm quốc tế',
    ],
  },
  {
    id: 'pr-truyen-thong',
    name: 'Quan hệ công chúng và Truyền thông',
    englishName: 'PR & Communications',
    shortDesc:
      'Quản trị danh tiếng tổ chức, hoạch định chiến lược nội dung đa kênh, kết nối báo chí — công chúng và xử lý khủng hoảng truyền thông chuyên nghiệp.',
    trialChallenge:
      'Soạn thảo thông cáo phản hồi và điều hướng dư luận khi doanh nghiệp đối mặt sự cố truyền thông trên mạng xã hội trong khung giờ vàng 24 giờ đầu tiên.',
    focusAreas: [
      'Chiến lược PR & quản trị khủng hoảng',
      'Quan hệ báo chí & truyền thông nội bộ',
      'Sáng tạo nội dung đa nền tảng',
    ],
    careerPaths: [
      'PR Account Executive / Manager',
      'Chuyên viên Truyền thông doanh nghiệp',
      'Content & Media Strategist',
    ],
  },
  {
    id: 'kinh-doanh-quoc-te',
    name: 'Kinh doanh quốc tế',
    englishName: 'International Business',
    shortDesc:
      'Trang bị kiến thức thương mại xuyên biên giới, đàm phán đa văn hóa, xuất nhập khẩu và chiến lược mở rộng doanh nghiệp ra thị trường quốc tế.',
    trialChallenge:
      'Đánh giá rủi ro tỷ giá, rào cản thuế quan và lựa chọn phương thức thâm nhập thị trường châu Âu cho một doanh nghiệp xuất khẩu Việt Nam.',
    focusAreas: [
      'Thương mại & đầu tư quốc tế',
      'Đàm phán kinh doanh đa văn hóa',
      'Quản trị xuất nhập khẩu & thanh toán quốc tế',
    ],
    careerPaths: [
      'Chuyên viên Xuất nhập khẩu',
      'Quản lý phát triển thị trường quốc tế',
      'Chuyên viên tư vấn thương mại toàn cầu',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics và Quản trị Chuỗi cung ứng',
    englishName: 'Logistics & Supply Chain Management',
    shortDesc:
      'Tối ưu hóa dòng chảy hàng hóa, vận tải đa phương thức, quản trị kho vận và mua hàng thông minh giúp doanh nghiệp nâng cao lợi thế cạnh tranh.',
    trialChallenge:
      'Tái thiết kế tuyến cung ứng khi cảng biển chính bị gián đoạn: cân bằng giữa chi phí vận chuyển, thời gian giao hàng và mức tồn kho an toàn.',
    focusAreas: [
      'Quản trị chuỗi cung ứng toàn cầu',
      'Vận tải đa phương thức & hải quan',
      'Tối ưu kho bãi và quản trị mua hàng',
    ],
    careerPaths: [
      'Supply Chain Planner',
      'Logistics Operations Specialist',
      'Chuyên viên Mua hàng & Điều phối vận tải',
    ],
  },
];

export interface GuestExecutiveSpeaker {
  id: string;
  honorific: string;
  name: string;
  position: string;
  secondaryPosition: string;
  organization: string;
  photoUrl: string;
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
}

export const GUEST_EXECUTIVE_SPEAKER: GuestExecutiveSpeaker = {
  id: 'nguyen-thi-thu-hang',
  honorific: 'Bà',
  name: 'NGUYỄN THỊ THU HẰNG',
  position: 'Giám đốc Trải nghiệm KH TPBank',
  secondaryPosition: 'Phó chủ tịch Mạng lưới trải nghiệm toàn cầu XMGlobal tại Việt Nam',
  organization: 'TPBank',
  photoUrl: '/assets/aistudio/Nguyen_Thi_Thu_Hang_2_277b2eda.jpg',
  summary:
    'Hơn 17 năm kinh nghiệm lãnh đạo Trải nghiệm Khách hàng (CX), Chất lượng Dịch vụ và Chuyển đổi số tại TPBank — trực tiếp dẫn dắt chiến lược trải nghiệm toàn hàng và chuyển hóa dữ liệu khách hàng thành tăng trưởng bền vững.',
  highlights: [
    {
      label: 'Chuẩn quốc tế ICXS2024',
      detail: 'Tiên phong đưa TPBank đạt chứng nhận BSI & ICXI đầu tiên tại Việt Nam.',
    },
    {
      label: 'Giải thưởng 2026',
      detail: 'CX Innovator of the Year (WFIS) & Bằng khen Thống đốc NHNN về Chuyển đổi số.',
    },
    {
      label: 'Chuyên gia & Cố vấn CX',
      detail: 'Chứng chỉ CX quốc tế từ Đại học bang Michigan (Hoa Kỳ) & ICXI (Anh Quốc).',
    },
  ],
};

export interface FacultyExpert {
  id: string;
  academicTitle: string;
  name: string;
  role: string;
  specialty: string;
  photoUrl: string;
  profileUrl?: string;
  summary: string;
  highlights: string[];
}

export const FACULTY_EXPERTS: FacultyExpert[] = [
  {
    id: 'diem-thi-thanh-hai',
    academicTitle: 'Tiến sĩ',
    name: 'Diêm Thị Thanh Hải',
    role: 'Chủ nhiệm Bộ môn Quản trị Kinh doanh · Greenwich Việt Nam',
    specialty: 'Tài chính doanh nghiệp & Quản trị rủi ro',
    photoUrl:
      'https://greenwich.edu.vn/wp-content/uploads/2023/10/Diem-Thi-Thanh-Hai-0982-e1704185124863.jpg',
    profileUrl: 'https://greenwich.edu.vn/personnel/ts-diem-thi-thanh-hai/',
    summary:
      'Tiến sĩ Kinh tế và Quản trị tại Đại học Macerata (Italia), giàu kinh nghiệm quản lý đào tạo đại học và tư vấn doanh nghiệp Việt Nam – Italia.',
    highlights: [
      'Từng là Nghiên cứu sinh trao đổi tại Nanyang Business School (ĐH Công nghệ Nanyang, Singapore).',
      'Nguyên Phó Trưởng khoa Kinh tế và Kinh doanh – ĐH Phenikaa; giảng dạy tại Học viện Tài chính, ĐHQGHN.',
      'Chuyên sâu quản trị tài chính doanh nghiệp, quản trị rủi ro và đổi mới sáng tạo.',
    ],
  },
  {
    id: 'bui-khac-linh',
    academicTitle: 'Tiến sĩ',
    name: 'Bùi Khắc Linh',
    role: 'Giảng viên Bộ môn Quản trị Kinh doanh · Greenwich Việt Nam',
    specialty: 'Quản trị chiến lược, Đổi mới sáng tạo & Khởi nghiệp',
    photoUrl: '/assets/aistudio/Bui_Khac_Linh_95f116c5.png',
    profileUrl: 'https://greenwich.edu.vn/personnel/ts-bui-khac-linh/',
    summary:
      'Tiến sĩ Chính sách Công Quốc tế tại Đại học Osaka (Nhật Bản), có bề dày giảng dạy và nghiên cứu quốc tế tại Úc, Nhật Bản và Hà Lan.',
    highlights: [
      'Thạc sĩ Kinh tế Quốc tế & Phát triển (ĐH Quốc gia Úc); Cử nhân Thương mại – Marketing (Hà Lan).',
      'Từng giảng dạy tại UNSW Business School (Úc); tham gia nhiều dự án quốc tế với SDC và ERIA.',
      'Đạt Giải thưởng Luận án Tiến sĩ xuất sắc và Giải Nhất "Tài năng Khoa học Trẻ Việt Nam".',
    ],
  },
  {
    id: 'nguyen-thu-huyen',
    academicTitle: 'ThS. Nghiên cứu sinh',
    name: 'Nguyễn Thu Huyền',
    role: 'Giảng viên & Course Leader · Bộ môn Quản trị Kinh doanh',
    specialty: 'Marketing, PR & Truyền thông thương hiệu',
    photoUrl:
      'https://greenwich.edu.vn/wp-content/uploads/2025/08/NguyenThuHuyen-e1754023847858.webp',
    profileUrl: 'https://greenwich.edu.vn/personnel/ncs-nguyen-thu-huyen/',
    summary:
      'Thạc sĩ Marketing tại Đại học Nottingham Trent (Vương quốc Anh), kết hợp nền tảng học thuật chuẩn Anh Quốc với kinh nghiệm thực chiến tại tập đoàn đa quốc gia.',
    highlights: [
      'Hiện là Nghiên cứu sinh Quản trị Kinh doanh tại Trường Đại học Kinh tế – ĐHQGHN.',
      'Hơn 5 năm kinh nghiệm làm việc thực tế về PR và Truyền thông tại các tập đoàn đa quốc gia.',
      'Nghiên cứu chuyên sâu hành vi tiêu dùng, tâm lý khách hàng và văn hóa tổ chức.',
    ],
  },
  {
    id: 'bui-le-thuy-trang',
    academicTitle: 'ThS. Nghiên cứu sinh',
    name: 'Bùi Lê Thùy Trang',
    role: 'Giảng viên Bộ môn Quản trị Kinh doanh · Greenwich Việt Nam',
    specialty: 'Quản lý dự án, Logistics & Chuỗi cung ứng',
    photoUrl: '/assets/aistudio/Bui_Le_Thuy_Trang_2e16ad1d.png',
    summary:
      'Hơn 8 năm kinh nghiệm giảng dạy Quản trị Kinh doanh, phát triển chương trình đào tạo mô phỏng và quản lý dự án; từng nhận danh hiệu "Giảng viên xuất sắc".',
    highlights: [
      'NCS Quản lý Kinh tế (ĐH Công nghệ GTVT); Thạc sĩ Quản lý Dự án (ĐH Ngoại thương & ĐH Nantes, Pháp); Chứng chỉ quốc tế FIATA về Quản trị Giao nhận Vận tải.',
      'Nguyên Trưởng bộ môn Quản trị Kinh doanh (FPT Polytechnic Quốc tế); từng phụ trách Pháp chế & Quản lý Dự án tại PVEP Sông Hồng.',
      'Tiên phong phát triển chương trình mô phỏng Logistics & SCM; Hội viên Hiệp hội Phát triển Nhân lực Logistics Việt Nam (VALOMA).',
    ],
  },
];

export interface ScheduleSlot {
  time: string;
  duration: string;
  title: string;
  detail: string;
  audience?: 'Học sinh' | 'Phụ huynh';
}

export const EVENT_SCHEDULE: ScheduleSlot[] = [
  {
    time: '13:30 – 14:00',
    duration: "30'",
    title: 'Check-in',
    detail: 'Đón tiếp phụ huynh và học sinh, hướng dẫn thông tin sự kiện.',
  },
  {
    time: '14:00 – 14:15',
    duration: "15'",
    title: 'Greenwich & BIZ Discovery',
    detail:
      'Giới thiệu Greenwich Việt Nam, cấu trúc khối BIZ, 06 chuyên ngành và cách học gắn với tình huống thực tiễn.',
  },
  {
    time: '14:15 – 14:35',
    duration: "20'",
    title: 'Góc nhìn nhà quản lý',
    detail: 'Chia sẻ trải nghiệm ra quyết định thực tế và trách nhiệm của nhà quản trị.',
  },
  {
    time: '14:35 – 14:40',
    duration: "5'",
    title: 'Chuyển khu vực',
    detail:
      'Hướng dẫn học sinh về các lớp học, phụ huynh campus tour & sang phòng Parent Discovery.',
  },
  {
    time: '14:40 – 15:20',
    duration: "40'",
    title: 'BIZ Experience Classes',
    detail:
      'Lớp học trải nghiệm tình huống kinh doanh thực tế, học sinh làm việc theo nhóm, phân tích case, lựa chọn và trình bày phương án.',
    audience: 'Học sinh',
  },
  {
    time: '14:40 – 15:20',
    duration: "45'",
    title: 'Parent Discovery Session',
    detail:
      'Chia sẻ về lựa chọn ngành, cách nhìn nghề nghiệp, lộ trình học tập và phần hỏi đáp phụ huynh.',
    audience: 'Phụ huynh',
  },
  {
    time: '15:20 – 15:30',
    duration: "10'",
    title: 'Nghỉ / di chuyển',
    detail: 'Học sinh và phụ huynh đến khu tư vấn.',
  },
  {
    time: '15:30 – 16:00',
    duration: "30'",
    title: '1:1 Career & Admissions Talk',
    detail:
      'Học sinh và phụ huynh gặp tư vấn viên & giảng viên để nghe tư vấn, teabreak tự do.',
  },
];

export function buildGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'CEO for a Day — Từ ghế giảng đường đến bàn điều hành (Greenwich Việt Nam)',
    dates: '20261205T063000Z/20261205T090000Z',
    details:
      'Chương trình trải nghiệm thực tế dành cho học sinh THPT tại Greenwich Việt Nam - Cơ sở Hà Nội. Đăng ký và tham gia để nhận ưu đãi 5.000.000 VNĐ.',
    location: EVENT_CONFIG.address,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadEventIcs(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Greenwich Vietnam//CEO for a Day 2026//VI',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'DTSTART:20261205T063000Z',
    'DTEND:20261205T090000Z',
    'SUMMARY:CEO for a Day — Từ ghế giảng đường đến bàn điều hành',
    'DESCRIPTION:Chương trình trải nghiệm thực tế dành cho học sinh THPT tại Greenwich Việt Nam - Cơ sở Hà Nội. Tham gia để trải nghiệm lớp học BIZ và nhận ưu đãi 5.000.000 VNĐ.',
    `LOCATION:${EVENT_CONFIG.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'ceo-for-a-day-greenwich-05-12-2026.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
