import { PageHero } from '@/components/layout/PageHero';
import Link from 'next/link';
import { Battery, CheckCircle2, Phone, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';

export const metadata = {
  title: '산업용 배터리 매입',
  description: '주식회사 비알피는 산업용 폐배터리를 합리적인 가격에 매입합니다.',
};

const types = [
  { title: '차량용 배터리', desc: '승용·상용차에서 사용된 배터리' },
  { title: '산업기계용 배터리', desc: '건설·산업 장비용 배터리' },
  { title: '비상발전기 배터리', desc: '데이터센터, 통신시설용' },
  { title: '태양광 ESS 배터리', desc: '재생에너지 저장장치 배터리' },
];

const process = [
  { num: '01', title: '매입 문의', desc: '전화 또는 온라인 폼으로 문의 접수' },
  { num: '02', title: '견적 제공', desc: '품목·수량 확인 후 합리적 견적 제공' },
  { num: '03', title: '수거 및 운반', desc: '안전한 수거 차량으로 회수' },
  { num: '04', title: '대금 정산', desc: '검수 후 신속한 정산 처리' },
];

export default function IndustrialBatteryPage() {
  return (
    <>
      <PageHero
        category="BATTERY PURCHASE"
        title="산업용 배터리 매입"
        description="합리적인 가격과 신속한 처리로 산업용 폐배터리를 매입해 드립니다."
        breadcrumbs={[
          { label: '배터리매입', href: '/purchase/industrial' },
          { label: '산업용 배터리', href: '/purchase/industrial' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Types */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
                <span className="w-8 h-px bg-accent-500" />
                BATTERY TYPES
              </div>
              <h2 className="text-display-md text-neutral-900 mb-4">
                매입 가능 배터리
              </h2>
              <p className="text-neutral-600 text-lg">
                다양한 산업용 폐배터리를 매입합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {types.map((t, i) => (
                <div
                  key={t.title}
                  className="group p-6 bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200 hover:border-primary-700 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-900 text-white group-hover:bg-accent-500 group-hover:text-primary-950 flex items-center justify-center transition-all">
                      <Battery size={20} />
                    </div>
                    <span className="text-xs font-mono text-neutral-400">0{i + 1}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-neutral-900 mb-2">
                    {t.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {t.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Why BRP */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700">
                <span className="w-8 h-px bg-accent-500" />
                WHY BRP
              </div>
              <h2 className="text-display-md text-neutral-900 mb-6">
                BRP를 선택해야 하는 이유
              </h2>
              <ul className="space-y-4">
                {[
                  '관련 법령에 따른 모든 인허가 보유',
                  '신속하고 합리적인 견적 제공',
                  '안전한 수거 차량 및 운반 시스템',
                  '환경규제 대응 및 처리 증빙 발급',
                  '장기 거래 시 우대 조건 적용',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-accent-600 shrink-0 mt-0.5" />
                    <span className="text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="p-8 bg-gradient-to-br from-primary-900 to-primary-950 rounded-2xl text-white">
              <div className="text-xs font-mono tracking-widest text-accent-400 mb-3">
                PURCHASE PROCESS
              </div>
              <h3 className="text-2xl font-display font-bold mb-8">매입 절차</h3>
              <div className="space-y-4">
                {process.map((step) => (
                  <div key={step.num} className="flex items-start gap-4 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                    <div className="text-2xl font-display font-bold text-accent-400 tabular-nums shrink-0">
                      {step.num}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white mb-1">{step.title}</div>
                      <div className="text-sm text-primary-200 leading-relaxed">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="p-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl text-center text-primary-950">
            <h3 className="text-3xl font-display font-bold mb-4">
              지금 바로 매입 견적을 받아보세요
            </h3>
            <p className="text-primary-900 mb-8 max-w-xl mx-auto">
              전화 또는 온라인 문의로 빠른 견적을 제공해 드립니다.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-950 hover:bg-primary-900 text-white rounded-full font-semibold transition-colors"
              >
                <Phone size={18} />
                {COMPANY_INFO.phoneFormatted}
              </a>
              <Link
                href="/community/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-neutral-100 text-primary-950 rounded-full font-semibold transition-colors"
              >
                온라인 견적 문의
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
