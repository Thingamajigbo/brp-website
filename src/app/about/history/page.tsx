import { PageHero } from '@/components/layout/PageHero';

export const metadata = {
  title: '연혁',
  description: '주식회사 비알피의 발자취와 주요 마일스톤을 소개합니다.',
};

const history = [
  {
    period: '2023 - 현재',
    items: [
      { year: '2025', title: '이노비즈 인증', desc: '기술혁신형 중소기업' },
      { year: '2024', title: 'MAIN-BIZ 인증', desc: '경영혁신형 중소기업 인증 획득' },
      { year: '2023', title: '종합 재활용업 허가 획득', desc: '폐기물처리업(종합재활용업) 최초 허가' },
    ],
  },
  {
    period: '2020 - 2022',
    items: [
      { year: '2022', title: '공장 설립', desc: '경상남도 김해시' },
      { year: '2021', title: '특허등록 (제10-2252527호)', desc: '지게차의 배터리셀 분리' },
      { year: '2020', title: '연구전담부서 설립 / ISO 14001 인증', desc: '연구 전담부서 설립 및 환경경영시스템 인증' },
    ],
  },
  {
    period: '2017 - 2019',
    items: [
      { year: '2019', title: 'ISO 9001 인증', desc: '품질경영시스템 인증' },
      { year: '2018', title: '기술개발', desc: '배터리 셀 분리기술 / 배터리 절단장치 개발' },
      { year: '2017', title: '법인 설립 / 중간재활용업 허가 획득', desc: '폐기물 처리업(중간재활용업) 최초 허가' },
    ],
  },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        category="HISTORY"
        title="비알피의 발자취"
        description="2017년 설립 이후 끊임없는 도전과 혁신으로 만들어온 의미 있는 순간들입니다."
        breadcrumbs={[
          { label: '기업소개', href: '/about/company' },
          { label: '연혁', href: '/about/history' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          {history.map((era, eraIdx) => (
            <div key={era.period} className="mb-16 last:mb-0">
              <div className="flex items-center gap-4 mb-10">
                <div className="text-xs font-mono tracking-widest text-accent-600 uppercase">
                  CHAPTER 0{history.length - eraIdx}
                </div>
                <span className="h-px flex-1 bg-neutral-200" />
              </div>
              <h2 className="text-display-md font-display font-bold text-neutral-900 mb-12">
                {era.period}
              </h2>

              <div className="relative pl-8 md:pl-12">
                {/* Vertical line */}
                <div className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary-700 via-primary-300 to-transparent" />

                <div className="space-y-8">
                  {era.items.map((item, idx) => (
                    <div key={idx} className="relative">
                      {/* Dot */}
                      <div className="absolute -left-8 md:-left-12 top-2">
                        <div className="w-6 h-6 md:w-10 md:h-10 rounded-full bg-white border-4 border-primary-700 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-accent-500" />
                        </div>
                      </div>

                      <div className="group bg-neutral-50 hover:bg-primary-50 p-6 rounded-2xl border border-neutral-200 hover:border-primary-300 transition-all">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <div className="text-3xl font-display font-bold text-primary-900 tabular-nums">
                            {item.year}
                          </div>
                          <div className="px-3 py-1 text-xs font-medium text-accent-700 bg-accent-100 rounded-full">
                            {item.title}
                          </div>
                        </div>
                        <p className="text-neutral-700 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
