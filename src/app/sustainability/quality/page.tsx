import { PageHero } from '@/components/layout/PageHero';
import { Award, CheckCircle2, Target, Users, Workflow, TrendingUp, BarChart3, Network, Star } from 'lucide-react';

export const metadata = {
  title: '품질경영',
  description: '주식회사 비알피의 품질경영시스템과 ISO 9001 인증 현황을 소개합니다.',
};

const principles = [
  { icon: Star, label: '고객 중심', desc: 'Customer Focus' },
  { icon: Users, label: '리더십', desc: 'Leadership' },
  { icon: Target, label: '인원의 적극참여', desc: 'Engagement of People' },
  { icon: Workflow, label: '프로세스 접근법', desc: 'Process Approach' },
  { icon: TrendingUp, label: '개선', desc: 'Improvement' },
  { icon: BarChart3, label: '증거기반 의사결정', desc: 'Evidence-based Decision' },
  { icon: Network, label: '관계관리/관계경영', desc: 'Relationship Management' },
];

const policies = [
  '고객 감동 품질 시스템 구축 및 실현',
  '체계적인 품질 관리를 통한 제품 신뢰성 확보',
  '품질 목표 설정 및 이행을 통한 품질 관리의 지속적 개선 추구',
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        category="QUALITY"
        title="품질경영"
        description="고객 중심의 품질 향상과 지속적 개선을 위한 품질경영시스템을 운영하고 있습니다."
        breadcrumbs={[
          { label: '지속가능경영', href: '/sustainability/ethics' },
          { label: '품질경영', href: '/sustainability/quality' },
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
            품질경영 개요 및 방침
          </h2>
          <p className="text-lg text-neutral-700 leading-relaxed">
            주식회사 비알피는 품질경영시스템을 토대로 품질경영체제의 기반을 구축하고,
            시스템의 효율적인 운영과 발전을 위해 노력하고 있습니다.
          </p>
        </div>
      </section>

      {/* Quality Policy */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700">
                <span className="w-8 h-px bg-accent-500" />
                QUALITY POLICY
              </div>
              <h2 className="text-display-md text-neutral-900 mb-6">
                품질방침
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed">
                BRP는 고객 신뢰를 최우선으로 생각하며,
                체계적인 품질 관리 시스템으로 제품의 신뢰성을 확보합니다.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-4">
                {policies.map((policy, i) => (
                  <div
                    key={policy}
                    className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-neutral-200"
                  >
                    <div className="text-3xl font-display font-bold text-accent-500 tabular-nums shrink-0">
                      0{i + 1}
                    </div>
                    <p className="text-neutral-700 leading-relaxed pt-1">
                      {policy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ISO 9001 */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="p-12 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white rounded-2xl mb-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-accent-400">
                  <Award size={14} />
                  CERTIFICATION
                </div>
                <h3 className="text-display-md mb-6">
                  ISO 9001 인증
                </h3>
                <p className="text-primary-100 leading-relaxed mb-6">
                  주식회사 비알피는 고객 중심의 품질 향상 및 지속적 개선을 위해
                  2012년 ISO 9001:2008을 도입하였으며, 이후 인증 전환 및 유지 중에 있습니다.
                </p>
                <p className="text-primary-100 leading-relaxed">
                  더 나아가 당사의 제품 품질에 대한 의지와 고객별 요구사항에 대한 적합성을 입증하기 위해
                  2025년 ISO 9001 기반의 전지(축전지)재생, 제조 및 배터리 재활용을 도입하였습니다.
                </p>
              </div>
              <div className="text-center lg:text-right">
                <div className="inline-block p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                  <Award size={64} className="text-accent-400 mx-auto mb-4" />
                  <div className="text-xs font-mono text-accent-400 mb-1">SINCE 2012</div>
                  <div className="text-3xl font-display font-bold mb-1">ISO 9001</div>
                  <div className="text-sm text-primary-200">품질경영시스템</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Principles */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              7 PRINCIPLES
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-neutral-900 mb-4">
              품질경영 7원칙
            </h2>
            <p className="text-lg text-neutral-600">
              Quality Management System의 핵심 원칙입니다.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {principles.map((p, i) => (
              <div
                key={p.label}
                className="group p-6 bg-white rounded-2xl border border-neutral-200 hover:border-primary-700 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 group-hover:bg-primary-900 group-hover:text-white text-primary-700 flex items-center justify-center transition-all">
                    <p.icon size={20} />
                  </div>
                  <span className="text-xs font-mono text-neutral-400">0{i + 1}</span>
                </div>
                <div className="font-display font-bold text-neutral-900 mb-1">
                  {p.label}
                </div>
                <div className="text-xs font-mono text-neutral-500">
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
