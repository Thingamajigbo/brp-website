import { PageHero } from '@/components/layout/PageHero';
import { Shield, Leaf, CheckCircle2, Award } from 'lucide-react';

export const metadata = {
  title: '안전환경경영',
  description: '주식회사 비알피의 안전보건 및 환경 경영 시스템을 소개합니다.',
};

const safetyPolicies = [
  'ISO 45001:2018 해당 요건에 따른 경영시스템 구축',
  '안전보건 개선 및 예방 관리체계 구축을 위한 필요한 조직과 자원의 적극적 지원',
  '전 임직원의 참여 및 의사소통 체계를 확립하여 안전 최우선의 경영 문화 조성',
  '안전보건 관계법령, 국제기준 및 협약의 철저한 준수',
];

const envPolicies = [
  'ISO 14001:2015 해당 요건에 따른 경영시스템 구축',
  '지속적인 법률 모니터링을 통한 환경 관계 법령 준수',
  '환경 오염물질 및 에너지 사용량 저감을 통한 국가적 온실가스 저감 이바지',
  '배출 폐기물의 재활용 가능 유형 발굴',
];

export default function SafetyPage() {
  return (
    <>
      <PageHero
        category="SAFETY & ENVIRONMENT"
        title="안전환경경영"
        description="안전환경경영이 모든 경영 활동의 최우선 가치임을 선언하고, 안전하고 친환경적인 일터를 만들어갑니다."
        breadcrumbs={[
          { label: '지속가능경영', href: '/sustainability/ethics' },
          { label: '안전환경경영', href: '/sustainability/safety' },
        ]}
      />

      {/* Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
            <span className="w-8 h-px bg-accent-500" />
            OVERVIEW
            <span className="w-8 h-px bg-accent-500" />
          </div>
          <h2 className="text-display-md text-neutral-900 mb-6">
            안전환경경영 개요 및 방침
          </h2>
          <p className="text-lg text-neutral-700 leading-relaxed">
            주식회사 비알피는 안전환경경영시스템을 토대로 안전환경경영체제의 기반을 구축하고,
            시스템의 효율적인 운영과 발전을 위해 노력하고 있습니다.
          </p>
        </div>
      </section>

      {/* Two Policies */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Safety Policy */}
            <div className="p-8 bg-white rounded-2xl border border-neutral-200">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-neutral-200">
                <div className="w-14 h-14 rounded-xl bg-primary-900 text-white flex items-center justify-center">
                  <Shield size={24} />
                </div>
                <div>
                  <div className="text-xs font-mono text-accent-600 mb-1">POLICY 01</div>
                  <h3 className="text-2xl font-display font-bold text-neutral-900">
                    안전보건 경영방침
                  </h3>
                </div>
              </div>
              <ul className="space-y-3">
                {safetyPolicies.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-neutral-700 leading-relaxed">
                    <CheckCircle2 size={18} className="text-accent-600 shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Environmental Policy */}
            <div className="p-8 bg-white rounded-2xl border border-neutral-200">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-neutral-200">
                <div className="w-14 h-14 rounded-xl bg-accent-500 text-primary-950 flex items-center justify-center">
                  <Leaf size={24} />
                </div>
                <div>
                  <div className="text-xs font-mono text-accent-600 mb-1">POLICY 02</div>
                  <h3 className="text-2xl font-display font-bold text-neutral-900">
                    환경 경영방침
                  </h3>
                </div>
              </div>
              <ul className="space-y-3">
                {envPolicies.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-neutral-700 leading-relaxed">
                    <CheckCircle2 size={18} className="text-accent-600 shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              CERTIFICATIONS
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-neutral-900 mb-4">
              인증 현황
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 bg-gradient-to-br from-primary-900 to-primary-950 text-white rounded-2xl">
              <Award size={32} className="text-accent-400 mb-4" />
              <div className="text-xs font-mono text-accent-400 mb-2">
                CERT 01 · 2025
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">
                ISO 45001:2018
              </h3>
              <div className="text-accent-300 font-medium mb-4">
                안전보건경영시스템
              </div>
              <p className="text-sm text-primary-100 leading-relaxed">
                주식회사 비알피는 산업재해를 예방하고 최적의 작업환경을 조성하기 위해
                안전보건경영시스템을 도입 및 운영하고 있습니다.
                안전보건체제 구축을 위해 2025년 국제 표준인 ISO 45001:2018로 인증을 받았습니다.
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-accent-500 to-accent-700 text-primary-950 rounded-2xl">
              <Award size={32} className="text-primary-950 mb-4" />
              <div className="text-xs font-mono text-primary-900 mb-2">
                CERT 02 · 2025
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">
                ISO 14001:2015
              </h3>
              <div className="text-primary-900 font-medium mb-4">
                환경경영시스템
              </div>
              <p className="text-sm text-primary-900 leading-relaxed">
                주식회사 비알피는 2025년 ISO 14001:2015 인증을 시작으로 친환경적인 사업장 구현을 위해 노력하고 있으며,
                앞으로도 환경 관리 사항을 지속적으로 발굴 및 개선하여
                친환경경영에 대한 이해관계자의 기대에 부응하고자 합니다.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center text-neutral-600 italic">
            안전하고 친환경적인 기업문화를 위하여 최선을 다하겠습니다.
          </div>
        </div>
      </section>
    </>
  );
}
