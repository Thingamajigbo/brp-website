export const COMPANY_INFO = {
  name: '주식회사 비알피',
  nameEn: 'BRP Co., Ltd.',
  ceo: '황상용',
  founded: '2017.03.24',
  capital: '50백만원',
  business: '폐기물처리, 원료재생업',
  category: '배터리 재활용/수정',
  employees: '17명',
  address: '경상남도 김해시 주촌면 서부로1541번안길 10-1',
  phone: '055-723-3360',
  phoneFormatted: '055)723-3360',
  email: 'brp3360@naver.com',
  privacyManager: '박경일',
  workingHours: 'AM 08:00 - PM 18:00',
  website: 'brp3360.co.kr',
  tagline: '기술을 통한 미래의 발전을 완성하는 기업',
  subTagline: '배터리 재활용산업의 선두주자',
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: '기업소개',
    href: '/about/company',
    children: [
      { label: '기업소개', href: '/about/company' },
      { label: 'CEO 인사말', href: '/about/ceo' },
      { label: '연혁', href: '/about/history' },
      { label: '조직도', href: '/about/organization' },
      { label: '보유역량', href: '/about/certificates' },
      { label: '협력사', href: '/about/partners' },
      { label: '오시는 길', href: '/about/location' },
    ],
  },
  {
    label: '사업분야',
    href: '/business',
    children: [
      { label: '배터리 처리업', href: '/business' },
    ],
  },
  {
    label: '배터리매입',
    href: '/purchase/industrial',
    children: [
      { label: '산업용 배터리', href: '/purchase/industrial' },
      { label: '지게차용 배터리', href: '/purchase/forklift' },
    ],
  },
  {
    label: '지속가능경영',
    href: '/sustainability/ethics',
    children: [
      { label: '윤리경영', href: '/sustainability/ethics' },
      { label: '안전환경경영', href: '/sustainability/safety' },
      { label: '품질경영', href: '/sustainability/quality' },
      { label: '책임경영', href: '/sustainability/responsibility' },
    ],
  },
  {
    label: '커뮤니티',
    href: '/community/notice',
    children: [
      { label: '공지사항', href: '/community/notice' },
      { label: '문의하기', href: '/community/contact' },
      { label: '갤러리', href: '/community/gallery' },
    ],
  },
];
