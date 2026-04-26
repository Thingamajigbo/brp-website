import { TrendingUp, Award, Users, Recycle } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: '8+',
    unit: 'YEARS',
    label: '운영 경력',
    description: '2017년 설립 이래 축적된 노하우',
  },
  {
    icon: Award,
    value: '5',
    unit: 'CERTS',
    label: 'ISO·인증 보유',
    description: 'ISO 9001·14001·45001 외',
  },
  {
    icon: Recycle,
    value: '9',
    unit: 'STEPS',
    label: '처리 공정',
    description: '입고부터 출하까지 체계적 시스템',
  },
  {
    icon: Users,
    value: '17',
    unit: 'STAFF',
    label: '전문 인력',
    description: '배터리 처리 분야 전문가',
  },
];

export function ImpactStats() {
  return (
    <section className="relative py-24 bg-neutral-50">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-3.5 text-[11px] font-mono tracking-[0.18em] uppercase text-primary-700">
              <span className="w-8 h-px bg-accent-500" />
              IMPACT
            </div>
            <h2 className="text-display-md text-neutral-900">
              숫자로 보는<br />
              비알피의 발자취
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-[17px] text-neutral-600 leading-relaxed">
              친환경 자원순환을 위한 끊임없는 노력의 결과입니다.<br />
              지속가능한 미래를 위해 BRP가 만들어가는 변화를 확인해보세요.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group relative bg-white p-[30px] rounded-[18px] border border-neutral-200 hover:border-primary-300 hover:shadow-[0_24px_48px_-16px_rgba(32,92,65,0.18)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute top-[22px] right-[22px] text-[11px] font-mono text-neutral-400">
                0{i + 1}
              </div>

              <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-6 text-primary-700 group-hover:bg-primary-100 transition-colors">
                <stat.icon size={22} />
              </div>

              <div className="flex items-baseline gap-2 mb-1.5">
                <span className="text-[52px] font-display font-bold text-neutral-900 tabular-nums leading-none tracking-[-0.04em]">
                  {stat.value}
                </span>
                <span className="text-[11px] font-mono tracking-[0.18em] text-accent-600">
                  {stat.unit}
                </span>
              </div>

              <div className="text-[15px] font-semibold text-neutral-900 mb-1">
                {stat.label}
              </div>
              <div className="text-[13px] text-neutral-500 leading-relaxed">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center text-xs text-neutral-400 italic">
          ※ 향후 연간 처리량·재활용률·CO₂ 저감량 등 정량 데이터를 추가 예정입니다.
        </div>
      </div>
    </section>
  );
}
