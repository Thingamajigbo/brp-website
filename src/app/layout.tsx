import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: '주식회사 비알피 | 배터리 재활용산업의 선두주자',
    template: '%s | 주식회사 비알피',
  },
  description: '주식회사 비알피는 지게차 및 자동차 폐배터리의 수거, 분류, 재활용을 전문으로 하는 친환경 자원순환 기업입니다.',
  keywords: ['배터리 재활용', '폐배터리 처리', '지게차 배터리', '자동차 배터리', '리튬이온 배터리', 'ESG', '자원순환', '비알피', 'BRP'],
  authors: [{ name: 'BRP Co., Ltd.' }],
  openGraph: {
    title: '주식회사 비알피 | 배터리 재활용산업의 선두주자',
    description: '배터리 처리업의 선두주자, 친환경 자원순환을 실현합니다.',
    locale: 'ko_KR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
