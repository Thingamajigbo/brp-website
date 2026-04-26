import { PageHero } from '@/components/layout/PageHero';
import { Recycle, Lightbulb, ShieldCheck, Compass } from 'lucide-react';

export const metadata = {
  title: 'CEO 인사말',
  description: '주식회사 비알피 CEO 인사말과 경영이념을 소개합니다.',
};

const philosophies = [
  {
    icon: Recycle,
    title: '순환',
    description: '지속가능한 자원순환을 통해 환경보호에 기여한다',
  },
  {
    icon: Lightbulb,
    title: '혁신',
    description: 'AI 및 빅데이터 기술을 활용한 새로운 제품 출시',
  },
  {
    icon: ShieldCheck,
    title: '신뢰',
    description: '정직하고 투명한 경영으로 신뢰받는 기업이 된다',
  },
  {
    icon: Compass,
    title: '선도',
    description: '미래 친환경 에너지 산업을 선도하는 기업이 된다',
  },
];

export default function CeoPage() {
  return (
    <>
      <PageHero
        category="CEO MESSAGE"
        title="미래 에너지 산업을 선도하는 핵심 파트너"
        description="자원순환 경제와 ESG 경영 실현을 위한 끊임없는 혁신을 약속드립니다."
        breadcrumbs={[
          { label: '기업소개', href: '/about/company' },
          { label: 'CEO 인사말', href: '/about/ceo' },
        ]}
      />

      {/* Greeting */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          {/* Quote mark */}
          <div className="text-9xl font-display font-bold text-accent-500/20 leading-none mb-4">
            &ldquo;
          </div>

          <div className="prose prose-lg max-w-none text-neutral-700 leading-relaxed space-y-6 mb-16">
            <p className="text-xl">
              주식회사 비알피의 웹사이트를 방문해주셔서 진심으로 감사드립니다.
            </p>
            <p>
              전기차 시장의 급속한 성장과 함께 자동차 폐배터리의 발생량 또한 빠르게 증가하고 있습니다.
              주식회사 비알피는 이러한 환경 변화에 대응하여 자동차 폐배터리의 수거, 분류, 재생 및 재활용을
              전문으로 하는 친환경 에너지 자원화 기업입니다.
            </p>
            <p>
              당사는 사용이 종료된 리튬이온 배터리 등을 고도화된 기술로 분석하고,
              유가금속 회수 및 재제조 공정을 통해 자원순환 경제에 기여하고 있습니다.
            </p>
            <p>
              특히 전기차 배터리의 대용량화, 고성능화에 따라 더욱 정밀하고 안전한 처리 기술이
              요구되고 있는 가운데, 비알피는 자체 기술력과 설비를 바탕으로 효율적이고 안정적인
              배터리 재활용 체계를 구축하고 있습니다.
            </p>
          </div>

          <div className="p-8 bg-gradient-to-br from-primary-50 to-accent-50/30 rounded-2xl border-l-4 border-accent-500 mb-16">
            <div className="text-sm font-semibold text-primary-700 mb-3">
              앞으로도 주식회사 비알피는
            </div>
            <p className="text-neutral-700 leading-relaxed">
              관련 법규와 환경 규제를 철저히 준수하며, ESG 경영 실현과 지속가능한 미래를 위해
              끊임없는 기술개발과 투자에 힘쓰도록 하겠으며, 단순한 폐기물 처리 기업이 아닌,
              미래 에너지 산업을 선도하는 핵심 파트너로 자리매김하도록 하겠습니다.
            </p>
          </div>

          {/* Signature */}
          <div className="flex justify-end">
            <div className="text-right">
              <div className="text-sm text-neutral-500 mb-1">주식회사 비알피 대표이사</div>
              <div className="text-2xl font-display font-bold text-neutral-900">
                황 상 용
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              PHILOSOPHY
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-neutral-900 mb-4">
              주식회사 비알피의 경영이념
            </h2>
            <p className="text-lg text-neutral-600">
              네 가지 핵심 가치로 지속가능한 미래를 만들어갑니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {philosophies.map((p, i) => (
              <div
                key={p.title}
                className="group relative p-8 bg-white rounded-2xl border border-neutral-200 hover:border-primary-700 hover:shadow-xl transition-all"
              >
                <div className="absolute top-6 right-6 text-xs font-mono text-neutral-400">
                  0{i + 1}
                </div>
                <div className="w-14 h-14 rounded-xl bg-primary-900 group-hover:bg-accent-500 text-white group-hover:text-primary-950 flex items-center justify-center mb-6 transition-all">
                  <p.icon size={26} />
                </div>
                <div className="text-3xl font-display font-bold text-neutral-900 mb-3">
                  {p.title}
                </div>
                <p className="text-neutral-600 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
