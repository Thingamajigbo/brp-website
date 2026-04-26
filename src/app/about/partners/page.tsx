import { PageHero } from '@/components/layout/PageHero';
import { Building2, Handshake } from 'lucide-react';

export const metadata = {
  title: '협력사',
  description: '주식회사 비알피의 신뢰할 수 있는 협력사 네트워크를 소개합니다.',
};

const partnerCategories = [
  {
    title: '배터리 제조사',
    desc: '국내외 주요 배터리 제조 기업',
    count: 5,
  },
  {
    title: '제련소 및 정련소',
    desc: '유가금속 회수 및 재활용 파트너',
    count: 3,
  },
  {
    title: '공공기관 및 산업체',
    desc: '발전소 및 통신업체 등',
    count: 4,
  },
  {
    title: '대학·연구소',
    desc: '기술 공동개발 및 연구 협력',
    count: 3,
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        category="PARTNERS"
        title="동반 성장하는 파트너십"
        description="주식회사 비알피는 신뢰와 전문성을 바탕으로 다양한 분야의 협력사들과 함께 지속가능한 미래를 만들어갑니다."
        breadcrumbs={[
          { label: '기업소개', href: '/about/company' },
          { label: '협력사', href: '/about/partners' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {partnerCategories.map((cat, i) => (
              <div
                key={cat.title}
                className="group p-8 bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200 hover:border-primary-700 transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary-900 group-hover:bg-accent-500 text-white group-hover:text-primary-950 flex items-center justify-center transition-all">
                    <Building2 size={20} />
                  </div>
                  <div className="text-xs font-mono text-neutral-400">0{i + 1}</div>
                </div>
                <div className="text-3xl font-display font-bold text-primary-900 mb-1 tabular-nums">
                  {cat.count}+
                </div>
                <h3 className="font-display font-bold text-neutral-900 mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Logo Grid */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              PARTNER COMPANY
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-neutral-900 mb-4">
              우리와 함께하는 기업들
            </h2>
            <p className="text-neutral-600">
              동반 성장의 길을 걷기 위해 최선을 다하겠습니다.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/2] bg-neutral-50 rounded-xl border border-neutral-200 flex items-center justify-center hover:border-primary-300 hover:bg-white transition-all"
              >
                <span className="text-neutral-400 text-sm font-medium">
                  Partner {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 p-12 bg-gradient-to-br from-primary-900 to-primary-950 rounded-2xl text-center text-white">
            <Handshake size={32} className="text-accent-400 mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold mb-3">
              파트너십 문의
            </h3>
            <p className="text-primary-100 mb-6 max-w-xl mx-auto">
              비알피와 함께할 새로운 파트너를 찾고 있습니다.
              협력 제안이나 비즈니스 문의를 환영합니다.
            </p>
            <a
              href="/community/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent-500 hover:bg-accent-400 text-primary-950 font-semibold rounded-full transition-all"
            >
              제휴 문의하기
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
