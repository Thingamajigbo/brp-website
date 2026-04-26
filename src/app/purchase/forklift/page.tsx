import { PageHero } from '@/components/layout/PageHero';
import Link from 'next/link';
import { Truck, CheckCircle2, Phone, ArrowRight, Award } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';

export const metadata = {
  title: '지게차용 배터리 매입',
  description: '지게차용 폐배터리 매입 전문, 특허 보유 기술로 안전하게 처리합니다.',
};

const features = [
  { title: '특허 기술 보유', desc: '제10-2252527호 - 지게차의 배터리셀 분리 기술' },
  { title: '8년+ 전문 경력', desc: '2017년부터 지게차 배터리 처리 노하우 축적' },
  { title: '대용량 처리 가능', desc: '대형 산업용 지게차 배터리도 안전하게 처리' },
  { title: '운반 차량 보유', desc: '지게차 배터리 전용 안전 운반 시스템' },
];

export default function ForkliftBatteryPage() {
  return (
    <>
      <PageHero
        category="BATTERY PURCHASE"
        title="지게차용 배터리 매입"
        description="특허 기술 기반의 안전한 처리, 지게차용 폐배터리 매입의 선두주자입니다."
        breadcrumbs={[
          { label: '배터리매입', href: '/purchase/industrial' },
          { label: '지게차용 배터리', href: '/purchase/forklift' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Hero feature */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-accent-600">
                <Award size={14} />
                특허 보유 기술
              </div>
              <h2 className="text-display-md text-neutral-900 mb-6">
                지게차 배터리,<br />BRP가 더 잘합니다
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed mb-8">
                BRP는 지게차 배터리셀 분리 기술 특허 (제10-2252527호)를 보유한
                지게차 배터리 처리 전문 기업입니다.
                안전하고 효율적인 처리로 합리적인 매입가를 제공합니다.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {features.map((f) => (
                  <div
                    key={f.title}
                    className="p-4 bg-neutral-50 rounded-xl border border-neutral-200"
                  >
                    <div className="font-semibold text-sm text-neutral-900 mb-1">
                      {f.title}
                    </div>
                    <div className="text-xs text-neutral-600 leading-relaxed">
                      {f.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-900 to-primary-950 rounded-2xl p-12 flex items-center justify-center text-white relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl" />
                <div className="relative text-center">
                  <Truck size={80} className="text-accent-400 mx-auto mb-6" />
                  <div className="text-xs font-mono tracking-widest text-accent-400 mb-2">
                    PATENT NO.
                  </div>
                  <div className="text-3xl font-display font-bold mb-2">
                    제10-2252527호
                  </div>
                  <div className="text-primary-200">
                    지게차의 배터리셀 분리
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What we accept */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
                <span className="w-8 h-px bg-accent-500" />
                ACCEPTED TYPES
              </div>
              <h2 className="text-display-md text-neutral-900 mb-4">
                매입 가능한 지게차 배터리
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: '전동 지게차 배터리', desc: '납축전지, 리튬이온 모두 처리' },
                { title: '대형 산업용 지게차', desc: '24V/36V/48V/80V 전압대 지원' },
                { title: '리프트 트럭 배터리', desc: '창고형 리프트 배터리 매입' },
              ].map((item, i) => (
                <div
                  key={item.title}
                  className="p-8 bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200 hover:border-primary-700 hover:shadow-xl transition-all"
                >
                  <div className="text-xs font-mono text-accent-600 mb-3">
                    TYPE 0{i + 1}
                  </div>
                  <h3 className="text-xl font-display font-bold text-neutral-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Empty state notice */}
          <div className="p-8 bg-primary-50 border border-primary-200 rounded-2xl text-center mb-12">
            <p className="text-neutral-700 leading-relaxed">
              현재 매입 진행 중인 사례를 정리 중입니다.
              지게차 배터리 매입을 원하시면 아래 채널로 직접 문의해 주세요.
            </p>
          </div>

          {/* CTA */}
          <div className="p-12 bg-gradient-to-br from-primary-900 to-primary-950 rounded-2xl text-center text-white">
            <h3 className="text-3xl font-display font-bold mb-4">
              지게차 배터리 견적, 지금 받아보세요
            </h3>
            <p className="text-primary-100 mb-8 max-w-xl mx-auto">
              현장 사진 또는 모델명만 알려주시면 빠르게 견적을 제공해 드립니다.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent-500 hover:bg-accent-400 text-primary-950 rounded-full font-semibold transition-colors"
              >
                <Phone size={18} />
                {COMPANY_INFO.phoneFormatted}
              </a>
              <Link
                href="/community/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-semibold backdrop-blur-sm transition-colors"
              >
                온라인 문의
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
