# BRP 사이트맵

> 전체 페이지 라우팅 구조와 메뉴 계층을 정리한 문서

---

## 🗺 전체 페이지 (총 17개)

```
brp-website/
│
├── /                                      🏠 메인 페이지
│
├── /about                                  🏢 기업소개
│   ├── /about/company                      ├─ 기업소개 (Company)
│   ├── /about/ceo                          ├─ CEO 인사말 (Greeting)
│   ├── /about/history                      ├─ 연혁 (History)
│   ├── /about/organization                 ├─ 조직도 (Organization)
│   ├── /about/certificates                 ├─ 보유역량 (Certificates)
│   ├── /about/partners                     ├─ 협력사 (Partners)
│   └── /about/location                     └─ 오시는 길 (Location)
│
├── /business                               💼 사업분야
│   └── (배터리 처리업)
│
├── /purchase                               🔋 배터리 매입
│   ├── /purchase/industrial                ├─ 산업용 배터리
│   └── /purchase/forklift                  └─ 지게차용 배터리
│
├── /sustainability                         🌱 지속가능경영
│   ├── /sustainability/ethics              ├─ 윤리경영 (Ethics)
│   ├── /sustainability/safety              ├─ 안전환경경영 (Safety & Env)
│   ├── /sustainability/quality             ├─ 품질경영 (Quality)
│   └── /sustainability/responsibility      └─ 책임경영 (Responsibility) ✨ NEW
│
└── /community                              💬 커뮤니티
    ├── /community/notice                   ├─ 공지사항
    ├── /community/contact                  ├─ 문의하기 (온라인 견적)
    └── /community/gallery                  └─ 갤러리

🔗 외부 링크
└── 올바로시스템 → https://www.allbaro.or.kr/
```

---

## 📊 기존 사이트 vs 신규 사이트 URL 매핑

| 기존 URL | 신규 URL | 비고 |
|---------|---------|------|
| `/theme/sample135/html/company_intro.php` | `/about/company` | ✅ 시맨틱 URL |
| `/theme/sample135/html/greeting.php` | `/about/ceo` | ✅ 의미 명확화 |
| `/theme/sample135/html/history.php` | `/about/history` | - |
| `/theme/sample135/html/organization.php` | `/about/organization` | - |
| `/bbs/board.php?bo_table=tl_certificate` | `/about/certificates` | ✅ 게시판→정적페이지 |
| `/theme/sample135/html/ci.php` | `/about/partners` | ✅ 명확한 경로 |
| `/theme/sample135/html/location.php` | `/about/location` | - |
| `/theme/sample135/html/sub01.php` | `/business` | ✅ 의미 부여 |
| `/bbs/board.php?bo_table=tl_product01` | `/purchase/industrial` | ✅ 시맨틱 URL |
| `/bbs/board.php?bo_table=tl_product02` | `/purchase/forklift` | ✅ 시맨틱 URL |
| `/theme/sample135/html/sub02.php` | `/sustainability/ethics` | ✅ 의미 명확화 |
| `/theme/sample135/html/sub07.php` | `/sustainability/safety` | ✅ 의미 명확화 |
| `/theme/sample135/html/sub08.php` | `/sustainability/quality` | ✅ 의미 명확화 |
| `/theme/sample135/html/sub10.php` | `/sustainability/responsibility` | ✨ **404 → 신규 구축** |
| `/bbs/board.php?bo_table=notice` | `/community/notice` | - |
| `/bbs/board.php?bo_table=tl_qa` | `/community/contact` | ✅ 견적 폼 추가 |
| `/bbs/board.php?bo_table=tl_gallery` | `/community/gallery` | - |

---

## 🎯 메뉴 계층 구조

### 데스크탑 헤더 (Hover Mega Menu)
```
[ BRP 로고 ]    기업소개 ▾   사업분야 ▾   배터리매입 ▾   지속가능경영 ▾   커뮤니티 ▾    📞 055-723-3360   [ 문의하기 ]
                  │              │              │                │                  │
                  ├─ 기업소개      ├─ 배터리      ├─ 산업용         ├─ 윤리경영          ├─ 공지사항
                  ├─ CEO인사말       처리업          배터리         ├─ 안전환경경영      ├─ 문의하기
                  ├─ 연혁                      └─ 지게차용        ├─ 품질경영          └─ 갤러리
                  ├─ 조직도                       배터리         └─ 책임경영
                  ├─ 보유역량
                  ├─ 협력사
                  └─ 오시는 길
```

### 모바일 메뉴 (Drawer)
- 햄버거 버튼 클릭 시 전체 화면 드로어
- 각 메뉴 클릭 시 하위 메뉴 펼침

---

## 🔍 SEO 최적화

### 페이지별 메타데이터 (각 page.tsx에 정의됨)

| 페이지 | Title | Description |
|--------|-------|-------------|
| `/` | 주식회사 비알피 \| 배터리 재활용산업의 선두주자 | 지게차 및 자동차 폐배터리의 수거, 분류, 재활용을 전문으로 하는 친환경 자원순환 기업 |
| `/about/company` | 기업소개 | 주식회사 비알피는 지게차 및 자동차 폐배터리 처리 전문 기업입니다 |
| `/about/ceo` | CEO 인사말 | 주식회사 비알피 CEO 인사말과 경영이념을 소개합니다 |
| `/about/history` | 연혁 | 주식회사 비알피의 발자취와 주요 마일스톤을 소개합니다 |
| `/about/organization` | 조직도 | 주식회사 비알피의 조직 구조를 소개합니다 |
| `/about/certificates` | 보유역량 | 주식회사 비알피의 인증, 특허, 허가 현황을 확인하세요 |
| `/about/partners` | 협력사 | 주식회사 비알피의 신뢰할 수 있는 협력사 네트워크 |
| `/about/location` | 오시는 길 | 주식회사 비알피 본사 위치 및 교통 안내 |
| `/business` | 사업분야 - 배터리 처리업 | 배터리 처리업 전반과 처리 공정을 소개 |
| `/purchase/industrial` | 산업용 배터리 매입 | 산업용 폐배터리를 합리적인 가격에 매입 |
| `/purchase/forklift` | 지게차용 배터리 매입 | 특허 보유 기술로 안전하게 처리 |
| `/sustainability/ethics` | 윤리경영 | 윤리경영 철학과 윤리규정을 소개 |
| `/sustainability/safety` | 안전환경경영 | 안전보건 및 환경 경영 시스템 |
| `/sustainability/quality` | 품질경영 | 품질경영시스템과 ISO 9001 인증 |
| `/sustainability/responsibility` | 책임경영 | 사회적 책임과 ESG 경영 활동 |
| `/community/notice` | 공지사항 | 비알피의 공지사항을 확인하세요 |
| `/community/contact` | 문의하기 | 배터리 매입, 사업 제휴 문의 |
| `/community/gallery` | 갤러리 | 시설, 공정, 활동 사진 |

### 구조화 데이터 (추후 추가 권장)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "주식회사 비알피",
  "alternateName": "BRP Co., Ltd.",
  "url": "https://brp3360.co.kr",
  "telephone": "+82-55-723-3360",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "주촌면 서부로1541번안길 10-1",
    "addressLocality": "김해시",
    "addressRegion": "경상남도",
    "addressCountry": "KR"
  }
}
```

---

## 🔐 향후 추가 페이지 (Phase 2~)

### Phase 2: 법적 페이지
- `/legal/terms` - 이용약관
- `/legal/privacy` - 개인정보 처리방침

### Phase 3: 콘텐츠 마케팅
- `/blog` - 블로그 / 뉴스룸
- `/blog/[slug]` - 블로그 상세
- `/insights` - 산업 인사이트

### Phase 4: 글로벌
- `/en` - 영문 메인
- `/en/about` - 영문 기업소개
- `/en/business` - 영문 사업소개

### Phase 5: 고객 포털
- `/portal/login` - 로그인
- `/portal/dashboard` - 고객 대시보드
- `/portal/quote` - 매입 신청
- `/portal/history` - 거래 이력

### Phase 6: ESG
- `/esg` - ESG 허브 페이지
- `/esg/reports` - ESG 보고서 다운로드
- `/esg/data` - 환경 영향 데이터 시각화
