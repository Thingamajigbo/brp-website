# 주식회사 비알피 (BRP) 홈페이지

> **기존 사이트(brp3360.co.kr)의 전면 리뉴얼 코드베이스**
> Next.js 14 + TypeScript + Tailwind CSS 기반의 모던 웹사이트

---

## 🎯 프로젝트 개요

### 기존 사이트 대비 주요 개선점

| 영역 | 기존 사이트 | 신규 코드베이스 |
|------|------------|----------------|
| **404 오류** | 책임경영(sub10) 페이지 없음 | ✅ 신규 페이지 구축 |
| **SEO** | 모든 페이지 동일한 title | ✅ 페이지별 고유 metadata |
| **URL 구조** | sub01, sub07, sub10 등 의미 없음 | ✅ `/sustainability/quality` 등 시맨틱 URL |
| **모바일** | 그누보드 기본 테마 한계 | ✅ Tailwind 기반 완전 반응형 |
| **온라인 견적** | 부재 | ✅ 풀-펑션 문의 폼 |
| **디자인 톤** | 일반 B2B 템플릿 | ✅ 친환경+테크 (Forest Green + Electric Lime) |
| **인증서 표시** | 게시판 썸네일만 | ✅ 카테고리화된 카드 그리드 |
| **지도** | 텍스트 주소만 | ✅ Google Maps 임베드 |

---

## 🚀 빠른 시작

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 http://localhost:3000 접속
```

### 빌드 및 배포

```bash
npm run build      # 프로덕션 빌드
npm run start      # 프로덕션 서버 실행
npm run type-check # 타입스크립트 검증
npm run lint       # ESLint 검사
```

---

## 🛠 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Animation**: Framer Motion (옵션)
- **Font**: Pretendard (한글 최적화)

---

## 📁 프로젝트 구조

```
brp-website/
├── src/
│   ├── app/                    # 페이지 (App Router)
│   │   ├── layout.tsx          # 루트 레이아웃
│   │   ├── page.tsx            # 메인 페이지
│   │   ├── about/              # 기업소개 (7개 페이지)
│   │   ├── business/           # 사업분야
│   │   ├── purchase/           # 배터리 매입 (2개 페이지)
│   │   ├── sustainability/     # 지속가능경영 (4개 페이지)
│   │   └── community/          # 커뮤니티 (3개 페이지)
│   ├── components/
│   │   ├── layout/             # Header, Footer, PageHero
│   │   ├── home/               # 홈 페이지 섹션
│   │   └── shared/             # 공용 컴포넌트
│   ├── lib/
│   │   ├── constants.ts        # 회사 정보, 메뉴 데이터
│   │   └── utils.ts            # 유틸리티 함수
│   └── styles/
│       └── globals.css         # 글로벌 CSS
├── public/                     # 정적 파일
├── tailwind.config.ts          # Tailwind 설정
├── DESIGN_SYSTEM.md            # 디자인 시스템 문서
└── SITEMAP.md                  # 사이트맵 문서
```

---

## 📄 페이지 목록 (총 17개)

### 🏠 메인
- `/` - 홈페이지

### 🏢 기업소개 (7)
- `/about/company` - 기업소개
- `/about/ceo` - CEO 인사말
- `/about/history` - 연혁
- `/about/organization` - 조직도
- `/about/certificates` - 보유역량
- `/about/partners` - 협력사
- `/about/location` - 오시는 길

### 💼 사업분야 (1)
- `/business` - 배터리 처리업

### 🔋 배터리 매입 (2)
- `/purchase/industrial` - 산업용 배터리
- `/purchase/forklift` - 지게차용 배터리

### 🌱 지속가능경영 (4)
- `/sustainability/ethics` - 윤리경영
- `/sustainability/safety` - 안전환경경영
- `/sustainability/quality` - 품질경영
- `/sustainability/responsibility` - **책임경영 (404였던 페이지 신규 구축)** ✨

### 💬 커뮤니티 (3)
- `/community/notice` - 공지사항
- `/community/contact` - 문의하기 (온라인 견적 폼 포함)
- `/community/gallery` - 갤러리

---

## 🎨 디자인 시스템

자세한 내용은 [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) 참조

**주요 색상**:
- Primary (Forest Green): `#205c41`
- Accent (Electric Lime): `#84cc16`
- Background: `#fafaf9`

---

## 🔧 추후 작업 권장 사항

### Phase 1 - 즉시 적용 가능
- [ ] 회사 로고 이미지 (`/public/logos/brp-logo.svg`)
- [ ] CEO 사진 (`/public/images/ceo-portrait.jpg`)
- [ ] 공장 시설 사진 (`/public/images/factory/`)
- [ ] 협력사 로고 이미지 (`/public/logos/partners/`)
- [ ] 인증서 PDF/이미지 (`/public/certificates/`)

### Phase 2 - 백엔드 연동
- [ ] 문의 폼 API (`/api/contact`) - 이메일 발송 또는 DB 저장
- [ ] 공지사항 CMS 연동 (Sanity/Strapi/Contentful 추천)
- [ ] 갤러리 이미지 관리

### Phase 3 - 마케팅 강화
- [ ] Google Analytics 4 설정
- [ ] 네이버 서치어드바이저 등록
- [ ] sitemap.xml 자동 생성
- [ ] robots.txt 추가
- [ ] OG 이미지 (`/public/og-image.png`)

### Phase 4 - 추가 기능
- [ ] 영문 페이지 (`/en/...`)
- [ ] ESG 보고서 다운로드 섹션
- [ ] 블로그 / 뉴스룸
- [ ] 실적 데이터 시각화 (연간 처리량, 재활용률, CO₂ 저감량)

---

## 📞 회사 정보

- **회사명**: 주식회사 비알피 (BRP Co., Ltd.)
- **대표이사**: 황상용
- **주소**: 경상남도 김해시 주촌면 서부로1541번안길 10-1
- **대표전화**: 055-723-3360
- **이메일**: brp3360@naver.com

---

## 📝 라이선스

이 코드베이스는 주식회사 비알피의 자산입니다.
