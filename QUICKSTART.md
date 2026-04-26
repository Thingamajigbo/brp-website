# 🚀 빠른 시작 가이드

## 1️⃣ 의존성 설치

```bash
cd brp-website
npm install
```

## 2️⃣ 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 3️⃣ 페이지 확인

총 17개 페이지가 모두 작동하는지 확인:

- [메인](http://localhost:3000)
- [기업소개](http://localhost:3000/about/company)
- [CEO 인사말](http://localhost:3000/about/ceo)
- [연혁](http://localhost:3000/about/history)
- [조직도](http://localhost:3000/about/organization)
- [보유역량](http://localhost:3000/about/certificates)
- [협력사](http://localhost:3000/about/partners)
- [오시는 길](http://localhost:3000/about/location)
- [사업분야](http://localhost:3000/business)
- [산업용 배터리 매입](http://localhost:3000/purchase/industrial)
- [지게차 배터리 매입](http://localhost:3000/purchase/forklift)
- [윤리경영](http://localhost:3000/sustainability/ethics)
- [안전환경경영](http://localhost:3000/sustainability/safety)
- [품질경영](http://localhost:3000/sustainability/quality)
- [책임경영](http://localhost:3000/sustainability/responsibility) ✨ 신규
- [공지사항](http://localhost:3000/community/notice)
- [문의하기](http://localhost:3000/community/contact)
- [갤러리](http://localhost:3000/community/gallery)

## 4️⃣ 프로덕션 빌드

```bash
npm run build
npm run start
```

## 5️⃣ 배포 추천

### Vercel (가장 간편)
```bash
npm i -g vercel
vercel
```

### 기타 옵션
- Netlify
- AWS Amplify
- 자체 서버 (Node.js 18+ 필요)

## 🐛 트러블슈팅

### "Module not found" 오류
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### 폰트가 안 보일 때
- `src/styles/globals.css`에 Pretendard CDN이 import되어 있음
- 인터넷 연결 확인

### 타입 오류
```bash
npm run type-check
```

