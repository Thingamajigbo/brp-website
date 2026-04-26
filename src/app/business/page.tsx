import { PageHero } from '@/components/layout/PageHero';
import { ArrowRight, Recycle, Shield, Leaf, TrendingUp } from 'lucide-react';

export const metadata = {
  title: '사업분야 - 배터리 처리업',
  description: '주식회사 비알피의 핵심 사업인 배터리 처리업 전반과 처리 공정을 소개합니다.',
};

const features = [
  { icon: Recycle, title: '순환경제 실현', desc: '유해 폐기물 속 재활용 물질을 회수해 순환경제를 실현하는 핵심 산업입니다.' },
  { icon: Leaf, title: '환경오염 저감', desc: '환경오염을 줄이고 자원 의존도를 낮춰 탄소 저감과 국가 자원 안보에 기여합니다.' },
  { icon: Shield, title: '고도화된 전처리', desc: '고도화된 전처리 기술은 후속 재활용 공정의 효율과 품질을 결정짓는 기반이 됩니다.' },
  { icon: TrendingUp, title: 'ESG 가치 선도', desc: '친환경 기술과 ESG 가치를 선도하는 미래형 산업으로서 높은 성장성과 공익성을 갖습니다.' },
];

const processSteps = [
  { num: '01', label: '입고', desc: '폐배터리를 안전하게 입고하고 입고 검수를 진행합니다.' },
  { num: '02', label: '선별', desc: '배터리 종류와 상태에 따라 분류 및 선별합니다.' },
  { num: '03', label: '절단', desc: '안전한 1차 절단으로 후속 공정을 준비합니다.' },
  { num: '04', label: '파쇄', desc: '구조물을 효과적으로 파쇄하여 처리합니다.' },
  { num: '05', label: '분쇄', desc: '미세 분쇄 처리로 자원 회수율을 극대화합니다.' },
  { num: '06', label: '가공', desc: '재활용을 위한 정밀 가공 작업을 수행합니다.' },
  { num: '07', label: '세척', desc: '오염물 제거 및 정밀 세척을 진행합니다.' },
  { num: '08', label: '포장', desc: '품목별로 안전하게 포장합니다.' },
  { num: '09', label: '제품출하', desc: '최종 제품을 검수 후 출하합니다.' },
];

const bmc = [
  { num: 1, title: 'Key Partnerships', items: ['배터리 제조사·통신업체', '공공기관·산업체·발전소', '정련소 및 재활용업체', '대학·연구소(공동개발)'] },
  { num: 2, title: 'Key Activities', items: ['배터리 수거·분류·분해', '회수 자원 품질 보증·유통', '기술 R&D, 인증·규제 대응'] },
  { num: 3, title: 'Key Resources', items: ['금속 정제 기술 및 노하우', '친환경 인증·품질관리 체계', '배터리 물류·수거망 인프라'] },
  { num: 4, title: 'Value Propositions', items: ['자원순환을 통한 재활용', '고품질 원자재 공급', '친환경 인증 제품 공급', '탄소 저감·ESG 대응 기여'] },
  { num: 5, title: 'Customer Relationships', items: ['장기 공급계약 파트너십', '납품 이력 투명 관리', '기술 자문, ESG 보고 등'] },
  { num: 6, title: 'Channels', items: ['B2B 직거래 (소재·제조사)', '유통 파트너·정련소 계약', '온라인 견적 및 공급 플랫폼'] },
  { num: 7, title: 'Customer Segments', items: ['2차전지·납배터리 제조업체', '제련소 (납·재활용 구매처)'] },
  { num: 8, title: 'Cost Structure', items: ['수거·물류 비용', '설비 유지보수·인건비', '기술 개발·인증 비용', '환경안전 처리 비용'] },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero
        category="BUSINESS"
        title="배터리 처리업"
        description="배터리 내부 자원을 안전하고 효율적으로 회수하기 위한 매우 중요한 과정입니다."
        breadcrumbs={[
          { label: '사업분야', href: '/business' },
          { label: '배터리 처리업', href: '/business' },
        ]}
      />

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700">
                <span className="w-8 h-px bg-accent-500" />
                WHAT WE DO
              </div>
              <h2 className="text-display-md text-neutral-900 mb-6">
                배터리 처리란<br />무엇인가요?
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed">
                배터리 처리는 배터리 내부 자원을 안전하고 효율적으로 회수하기 위한 매우 중요한 과정입니다.
                BRP는 폐배터리의 위해성을 제거하면서 동시에 재활용 가치를 극대화하는 전문 기업입니다.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200 hover:border-primary-300 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-700">
                      <f.icon size={18} />
                    </div>
                    <span className="text-xs font-mono text-neutral-400">0{i + 1}</span>
                  </div>
                  <h3 className="font-display font-bold text-neutral-900 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gradient-to-b from-primary-950 to-primary-900 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-500/10 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-accent-400 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              PROCESS FLOW
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-white mb-4">
              체계적인 9단계 처리 공정
            </h2>
            <p className="text-lg text-primary-200">
              입고부터 제품 출하까지 안전하고 효율적으로 운영합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                className="group relative p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl font-display font-bold text-accent-500 tabular-nums">
                    {step.num}
                  </div>
                  {i < processSteps.length - 1 && (
                    <ArrowRight size={20} className="text-accent-500/40 mt-3" />
                  )}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">
                  {step.label}
                </h3>
                <p className="text-sm text-primary-200 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BMC */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              BUSINESS MODEL
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-neutral-900 mb-4">
              비즈니스 모델
            </h2>
            <p className="text-lg text-neutral-600">
              주식회사 비알피의 사업 구조를 한눈에 보여드립니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {bmc.map((item) => (
              <div
                key={item.num}
                className="p-6 bg-white rounded-2xl border border-neutral-200 hover:border-primary-300 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-neutral-200">
                  <div className="w-8 h-8 rounded-lg bg-primary-900 text-white flex items-center justify-center text-sm font-bold tabular-nums">
                    {item.num}
                  </div>
                  <h3 className="font-display font-bold text-neutral-900 text-sm">
                    {item.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {item.items.map((li, i) => (
                    <li key={i} className="text-sm text-neutral-700 flex items-start gap-2">
                      <span className="text-accent-600 mt-1">•</span>
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
