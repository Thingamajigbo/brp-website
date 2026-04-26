import { PageHero } from '@/components/layout/PageHero';
import { Award, FileCheck, Lightbulb } from 'lucide-react';

export const metadata = {
  title: '보유역량',
  description: '주식회사 비알피의 인증, 특허, 허가 현황을 확인하세요.',
};

const certifications = [
  { category: 'ISO 인증', name: 'ISO 9001:2015', desc: '품질경영시스템', year: '2019', icon: Award },
  { category: 'ISO 인증', name: 'ISO 14001:2015', desc: '환경경영시스템', year: '2020/2025', icon: Award },
  { category: 'ISO 인증', name: 'ISO 45001:2018', desc: '안전보건경영시스템', year: '2025', icon: Award },
  { category: '중소기업 인증', name: '이노비즈(Inno-Biz)', desc: '기술혁신형 중소기업', year: '2025', icon: Lightbulb },
  { category: '중소기업 인증', name: 'MAIN-BIZ', desc: '경영혁신형 중소기업', year: '2024', icon: Lightbulb },
  { category: '특허', name: '특허 제10-2252527호', desc: '지게차의 배터리셀 분리', year: '2021', icon: FileCheck },
  { category: '인허가', name: '종합 재활용업 허가', desc: '폐기물처리업 (종합재활용업)', year: '2023', icon: FileCheck },
  { category: '인허가', name: '중간재활용업 허가', desc: '폐기물처리업 (중간재활용업)', year: '2017', icon: FileCheck },
];

const categories = ['ISO 인증', '중소기업 인증', '특허', '인허가'];

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        category="CERTIFICATIONS"
        title="검증된 기술과 신뢰의 증거"
        description="국제 표준 인증, 중소기업 인증, 특허 및 정부 인허가를 모두 보유한 검증된 기업입니다."
        breadcrumbs={[
          { label: '기업소개', href: '/about/company' },
          { label: '보유역량', href: '/about/certificates' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { num: '3', label: 'ISO 인증' },
              { num: '2', label: '중소기업 인증' },
              { num: '1', label: '등록 특허' },
              { num: '2', label: '정부 인허가' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-2xl border border-primary-100"
              >
                <div className="text-4xl font-display font-bold text-primary-900 tabular-nums mb-1">
                  {stat.num}
                </div>
                <div className="text-sm text-neutral-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Categories */}
          {categories.map((cat) => {
            const items = certifications.filter((c) => c.category === cat);
            return (
              <div key={cat} className="mb-12 last:mb-0">
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-2xl font-display font-bold text-neutral-900">
                    {cat}
                  </h2>
                  <span className="text-xs font-mono text-neutral-400">
                    {items.length} ITEMS
                  </span>
                  <span className="h-px flex-1 bg-neutral-200" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => (
                    <div
                      key={item.name}
                      className="group p-6 bg-neutral-50 hover:bg-white rounded-2xl border border-neutral-200 hover:border-primary-300 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-white border border-primary-200 flex items-center justify-center text-primary-700 group-hover:bg-primary-700 group-hover:text-white group-hover:border-primary-700 transition-all shrink-0">
                          <item.icon size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-mono text-accent-600 mb-1">
                            {item.year}
                          </div>
                          <h3 className="font-display font-bold text-neutral-900 mb-1 leading-tight">
                            {item.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Note */}
          <div className="mt-16 p-6 bg-primary-50 border-l-4 border-primary-700 rounded-2xl">
            <p className="text-sm text-neutral-700 leading-relaxed">
              <strong className="text-primary-900">※ 인증서 원본 보기:</strong> 각 인증서의 원본 이미지는
              관련 부서에 별도 요청 시 제공해 드립니다.
              <br />
              실제 인증서 갤러리는 추후 별도 서브페이지에서 PDF/이미지 형태로 공개될 예정입니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
