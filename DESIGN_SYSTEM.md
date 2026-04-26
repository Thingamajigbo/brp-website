# BRP 디자인 시스템

> 친환경 + 미래지향 (Green + Tech) 톤앤매너로 설계된 디자인 시스템

---

## 🎨 컬러 시스템

### Primary - Forest Green (신뢰·환경)
배터리 재활용·자원순환 기업의 친환경 정체성을 표현합니다.

| Token | HEX | 사용처 |
|-------|-----|--------|
| `primary-50` | `#f0f9f4` | 매우 옅은 배경 |
| `primary-100` | `#dcf0e3` | 카드 배경, 호버 |
| `primary-200` | `#bbe1cb` | 부드러운 강조 |
| `primary-700` | `#205c41` | **메인 컬러** (CTA, 링크) |
| `primary-800` | `#1c4936` | 호버 시 어두운 톤 |
| `primary-900` | `#183d2e` | 다크 섹션 배경 |
| `primary-950` | `#0c2218` | 가장 어두운 배경 |

### Accent - Electric Lime (테크·에너지)
혁신과 미래 에너지 산업의 역동성을 표현하는 포인트 컬러입니다.

| Token | HEX | 사용처 |
|-------|-----|--------|
| `accent-300` | `#bef264` | 호버 그라디언트 |
| `accent-400` | `#a3e635` | 텍스트 강조 (어두운 배경) |
| `accent-500` | `#84cc16` | **포인트 컬러** (버튼, 강조선) |
| `accent-600` | `#65a30d` | 텍스트 강조 (밝은 배경) |
| `accent-700` | `#4d7c0f` | 카테고리 라벨 |

### Neutral - Warm Gray
본문 텍스트와 배경에 사용되는 따뜻한 무채색입니다.

| Token | HEX | 사용처 |
|-------|-----|--------|
| `neutral-50` | `#fafaf9` | **기본 배경** |
| `neutral-100` | `#f5f5f4` | 보조 배경 |
| `neutral-200` | `#e7e5e4` | 보더 라인 |
| `neutral-500` | `#78716c` | 메타 정보 텍스트 |
| `neutral-600` | `#57534e` | 본문 보조 텍스트 |
| `neutral-700` | `#44403c` | 본문 텍스트 |
| `neutral-900` | `#1c1917` | **헤드라인** |

### 사용 원칙
- ✅ Primary 70% + Neutral 25% + Accent 5%의 비율 권장
- ✅ Accent는 절대 본문에 사용하지 않고 강조 포인트로만 활용
- ✅ 다크 섹션(primary-900/950)에서는 accent-400 사용
- ❌ 보라색·파란색 그라디언트 사용 금지 (전형적 AI 디자인 회피)

---

## 🔤 타이포그래피

### Font Family
- **Display & Body**: Pretendard (한글 최적화 폰트)
- **Mono**: JetBrains Mono (영문 코드·숫자)

### 타입 스케일

| Token | Clamp 범위 | 사용처 |
|-------|-----------|--------|
| `text-display-2xl` | 3rem ~ 5.5rem | 메인 히어로 H1 |
| `text-display-xl` | 2.5rem ~ 4.5rem | 큰 CTA 헤드라인 |
| `text-display-lg` | 2rem ~ 3.5rem | 페이지 히어로 H1 |
| `text-display-md` | 1.75rem ~ 2.5rem | 섹션 H2 |
| `text-2xl` | 1.5rem | 카드 제목 H3 |
| `text-lg` | 1.125rem | 강조 본문 |
| `text-base` | 1rem | 본문 |
| `text-sm` | 0.875rem | 보조 텍스트 |
| `text-xs` | 0.75rem | 라벨, 메타 |

### Letter Spacing 규칙
- Display 헤드라인: `-0.02em ~ -0.04em` (시각적 응집감)
- 본문: `0` (기본값)
- 라벨/카테고리: `tracking-widest` (`0.1em`) - uppercase와 함께

---

## 📐 레이아웃 시스템

### 컨테이너 너비
- 최대: `max-w-8xl` (88rem = 1408px)
- 본문 페이지: `max-w-7xl` (80rem = 1280px)
- 텍스트 중심 페이지: `max-w-5xl` (64rem = 1024px)

### 패딩 (좌우 여백)
```
px-6 lg:px-12
모바일: 24px / 데스크탑: 48px
```

### 섹션 간격
- 큰 섹션: `py-24` (96px)
- 중간 섹션: `py-20` (80px)
- 작은 섹션: `py-16` (64px)

### 그리드 시스템
- 기본 12 컬럼 그리드 사용
- 비대칭 레이아웃 권장 (5:7, 4:8 등)

---

## 🎬 애니메이션

### 키프레임
```css
fade-in      // 0.6s ease-out
fade-up      // 0.8s ease-out (translateY 30px)
slide-in-right // 0.6s ease-out (translateX 40px)
pulse-soft   // 3s ease-in-out infinite (opacity 0.6 ↔ 1)
marquee      // 40s linear infinite (translateX 0 → -50%)
```

### Stagger 패턴
```jsx
<div className="animate-fade-up">First</div>
<div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>Second</div>
<div className="animate-fade-up" style={{ animationDelay: '0.4s' }}>Third</div>
```

### 트랜지션
- 호버: `transition-all duration-300`
- 컬러 변화: `transition-colors`
- 변형: `transition-transform`

---

## 🧩 컴포넌트 패턴

### 1. Eyebrow (카테고리 라벨)
```tsx
<div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700">
  <span className="w-8 h-px bg-accent-500" />
  CATEGORY
</div>
```

### 2. CTA 버튼

**Primary (Accent)**:
```tsx
<button className="px-7 py-4 bg-accent-500 hover:bg-accent-400 text-primary-950 font-semibold rounded-full transition-all hover:shadow-2xl hover:shadow-accent-500/30">
  Action
</button>
```

**Secondary (Outline on Dark)**:
```tsx
<button className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full backdrop-blur-sm border border-white/20 transition-all">
  Action
</button>
```

**Tertiary (Solid on Light)**:
```tsx
<button className="px-5 py-2.5 bg-primary-900 hover:bg-primary-800 text-white text-sm font-medium rounded-full transition-colors">
  Action
</button>
```

### 3. 카드 컴포넌트
```tsx
<div className="group p-8 bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200 hover:border-primary-700 hover:shadow-2xl transition-all duration-500">
  {/* content */}
</div>
```

### 4. 다크 섹션 배경
```tsx
<section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 relative overflow-hidden">
  {/* Glow effect */}
  <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-accent-500/20 rounded-full blur-[120px]" />
  {/* Grid overlay */}
  <div className="absolute inset-0 opacity-10">
    <svg>...</svg>
  </div>
</section>
```

### 5. 번호 카드 (Stat / Step)
```tsx
<div className="relative p-8 rounded-2xl border border-neutral-200">
  <div className="absolute top-6 right-6 text-xs font-mono text-neutral-400">
    01
  </div>
  {/* content */}
</div>
```

---

## ✨ 디자인 원칙

### 1. **Bold + Restrained 균형**
- 메인 헤드라인은 크고 굵게 (display-2xl, font-bold)
- 본문과 보조 정보는 차분하게

### 2. **Mono Font 활용**
- 카테고리 라벨, 인증 연도, 번호 등에 `font-mono tracking-widest`
- B2B 신뢰성과 테크 감성 동시 표현

### 3. **Negative Space의 가치**
- 카드 내부 패딩 최소 `p-6`, 핵심 요소는 `p-8` 이상
- 섹션 간 충분한 여백 (`py-24`)

### 4. **Subtle Texture & Glow**
- 다크 섹션에는 그리드 패턴 + 컬러 글로우
- `backdrop-blur-sm` 으로 깊이감 표현

### 5. **포인트는 Accent만**
- 그라디언트 텍스트 사용 시: `from-accent-300 to-accent-500`
- 액센트 컬러 글로우: `shadow-accent-500/30`

### 6. **반응형 우선**
- 모바일: 스택 레이아웃, 폰트 크기 자동 축소 (clamp)
- 데스크탑: 비대칭 그리드, 풍부한 디테일

---

## 🚫 피해야 할 디자인

❌ 보라색 → 파란색 그라디언트 (AI 디자인 클리셰)
❌ Inter, Roboto 등 일반 폰트 (Pretendard 권장)
❌ 모든 헤딩이 같은 크기 (위계 부재)
❌ 카드 모두 동일한 호버 효과
❌ 컬러 비율이 균등 (primary 비중 70% 이상 유지)
❌ 라이트 모드 배경에 흰색 카드 + 흰색 그림자 (보더 활용)

---

## 📱 반응형 브레이크포인트

| 이름 | 최소 너비 | 사용처 |
|------|----------|--------|
| `sm` | 640px | 작은 태블릿 |
| `md` | 768px | 태블릿 |
| `lg` | 1024px | 데스크탑 (메인 분기점) |
| `xl` | 1280px | 큰 데스크탑 |
| `2xl` | 1536px | 와이드 스크린 |

### 일반 패턴
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
className="text-base lg:text-lg"
className="px-6 lg:px-12"
```

---

## 🎯 접근성 가이드

- ✅ 본문 명도 대비 최소 4.5:1 (`text-neutral-700` on white)
- ✅ Primary on White: `primary-700` 사용 (대비 충분)
- ✅ Accent on Dark: `accent-400` 또는 `accent-500` 사용
- ✅ 포커스 링: `focus:ring-2 focus:ring-primary-100`
- ✅ 모든 인터랙티브 요소에 `aria-label` 또는 명확한 텍스트
