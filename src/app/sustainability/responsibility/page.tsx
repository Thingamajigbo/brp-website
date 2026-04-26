import { PageHero } from '@/components/layout/PageHero';
import { Heart, GraduationCap, Recycle, Users, TreePine, HandHeart } from 'lucide-react';

export const metadata = {
  title: '책임경영',
  description: '주식회사 비알피의 사회적 책임과 ESG 경영 활동을 소개합니다.',
};

const responsibilities = [
  {
    icon: TreePine,
    category: '환경 책임',
    title: 'Environmental',
    items: [
      '연간 폐배터리 처리량 확대를 통한 환경오염 저감',
      '온실가스 배출량 감축 및 에너지 사용 효율화',
      '친환경 처리 공정의 지속적 R&D 투자',
      '협력사와의 친환경 공급망 구축',
    ],
  },
  {
    icon: HandHeart,
    category: '사회적 책임',
    title: 'Social',
    items: [
      '지역사회 일자리 창출 및 고용 안정',
      '임직원 안전 보건 강화',
      '협력사와의 상생 경영',
      '지역 환경 캠페인 후원 및 참여',
    ],
  },
  {
    icon: Users,
    category: '거버넌스',
    title: 'Governance',
    items: [
      '투명한 의사결정 구조 확립',
      '윤리경영 강화 및 컴플라이언스 준수',
      '이해관계자와의 적극적 소통',
      'ESG 보고서 정기 발간 (예정)',
    ],
  },
];

const initiatives = [
  { icon: Recycle, title: '자원순환 캠페인', desc: '지역사회에 자원순환의 중요성을 알리는 캠페인 진행' },
  { icon: GraduationCap, title: '미래 인재 양성', desc: '대학·연구소와의 산학협력으로 차세대 환경 인재 양성' },
  { icon: Heart, title: '지역 사회공헌', desc: '김해 지역 사회공헌 활동 및 환경 보호 활동 참여' },
];

export default function ResponsibilityPage() {
  return (
    <>
      <PageHero
        category="RESPONSIBILITY"
        title="책임경영"
        description="환경(E), 사회(S), 지배구조(G)를 균형 있게 고려하는 ESG 경영을 실천합니다."
        breadcrumbs={[
          { label: '지속가능경영', href: '/sustainability/ethics' },
          { label: '책임경영', href: '/sustainability/responsibility' },
        ]}
      />

      {/* Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
            <span className="w-8 h-px bg-accent-500" />
            ESG VISION
            <span className="w-8 h-px bg-accent-500" />
          </div>
          <h2 className="text-display-md text-neutral-900 mb-6">
            기업의 사회적 책임을<br />다하는 비알피
          </h2>
          <p className="text-lg text-neutral-700 leading-relaxed">
            주식회사 비알피는 단순한 폐기물 처리 기업을 넘어,
            환경 보호와 사회 발전, 투명한 지배구조를 모두 추구하는
            지속가능한 기업으로 성장하고 있습니다.
          </p>
        </div>
      </section>

      {/* ESG Pillars */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-display-md text-neutral-900 mb-4">
              ESG 3대 축
            </h2>
            <p className="text-lg text-neutral-600">
              환경·사회·거버넌스의 균형있는 책임경영을 실천합니다.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {responsibilities.map((r, i) => (
              <div
                key={r.category}
                className="p-8 bg-white rounded-2xl border border-neutral-200 hover:border-primary-700 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary-900 text-white flex items-center justify-center">
                    <r.icon size={24} />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-accent-600">0{i + 1}</div>
                    <div className="text-2xl font-display font-bold text-primary-900">
                      {r.title.charAt(0)}
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold text-neutral-900 mb-1">
                  {r.category}
                </h3>
                <div className="text-xs font-mono tracking-widest text-neutral-500 mb-6">
                  {r.title.toUpperCase()}
                </div>
                <ul className="space-y-3">
                  {r.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-neutral-700 leading-relaxed">
                      <span className="text-accent-600 mt-1.5 shrink-0">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              INITIATIVES
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-neutral-900 mb-4">
              주요 사회공헌 활동
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {initiatives.map((init, i) => (
              <div
                key={init.title}
                className="group p-8 bg-gradient-to-br from-primary-50 to-white rounded-2xl border border-primary-100 hover:border-primary-700 transition-all"
              >
                <div className="text-xs font-mono text-accent-600 mb-3">
                  ACTIVITY 0{i + 1}
                </div>
                <div className="w-14 h-14 rounded-xl bg-accent-500 text-primary-950 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <init.icon size={26} />
                </div>
                <h3 className="text-xl font-display font-bold text-neutral-900 mb-3">
                  {init.title}
                </h3>
                <p className="text-neutral-700 leading-relaxed">
                  {init.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-primary-50 border-l-4 border-primary-700 rounded-2xl">
            <p className="text-neutral-700 leading-relaxed">
              <strong className="text-primary-900">※ ESG 보고서 발간 예정:</strong>{' '}
              주식회사 비알피는 향후 정기 ESG 보고서를 발간하여 환경·사회·거버넌스 측면의
              실적과 지표를 투명하게 공개할 예정입니다.
              이해관계자 여러분의 많은 관심과 지원 부탁드립니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
