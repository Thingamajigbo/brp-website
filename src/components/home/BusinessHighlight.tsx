import Link from 'next/link';
import { ArrowUpRight, Battery, Truck, FlaskConical } from 'lucide-react';

const businesses = [
  {
    icon: Battery,
    title: '폐배터리 처리업',
    description: '지게차·자동차 폐배터리의 안전한 수거, 분류, 재활용 전 과정을 책임지는 핵심 사업입니다.',
    link: '/business',
    tags: ['수거', '분류', '재활용'],
  },
  {
    icon: Truck,
    title: '배터리 매입',
    description: '산업용·지게차용 폐배터리를 합리적인 가격으로 매입합니다. 빠른 견적과 안전한 운반을 약속드립니다.',
    link: '/purchase/industrial',
    tags: ['산업용', '지게차용'],
  },
  {
    icon: FlaskConical,
    title: '자원 회수 및 재제조',
    description: '고도화된 기술로 유가금속을 회수하고 재제조 공정을 통해 자원순환 경제에 기여합니다.',
    link: '/business',
    tags: ['유가금속', 'R&D'],
  },
];

export function BusinessHighlight() {
  return (
    <section id="business" className="py-24 bg-white">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-3.5 text-[11px] font-mono tracking-[0.18em] uppercase text-primary-700">
              <span className="w-8 h-px bg-accent-500" />
              BUSINESS
            </div>
            <h2 className="text-display-md text-neutral-900 mb-6">
              배터리 자원순환,<br />
              비알피가 답입니다
            </h2>
            <p className="text-[17px] text-neutral-600 leading-relaxed max-w-2xl">
              각종 산업 현장에서 발생하는 배터리는 중금속과 유해화학물질을 포함하고 있어
              고도의 기술과 안전한 시스템이 요구됩니다.
              저희는 이러한 기준에 부합하는 설비와 전문 인력을 갖추고 있습니다.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {businesses.map((biz, i) => (
            <Link
              key={biz.title}
              href={biz.link}
              className="group relative p-8 bg-gradient-to-b from-neutral-50 to-white rounded-[20px] border border-neutral-200 hover:border-primary-700 hover:shadow-[0_32px_64px_-16px_rgba(32,92,65,0.22)] hover:-translate-y-1.5 transition-all duration-500 overflow-hidden block"
            >
              {/* Hover accent */}
              <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-accent-500/10 blur-[40px]" />

              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-[14px] bg-primary-900 flex items-center justify-center text-white group-hover:bg-accent-500 group-hover:text-primary-950 transition-all">
                    <biz.icon size={26} />
                  </div>
                  <ArrowUpRight size={20} className="text-neutral-400 group-hover:text-primary-700 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </div>

                <div className="text-[11px] font-mono text-neutral-400 mb-2">0{i + 1}</div>
                <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3 tracking-[-0.02em]">
                  {biz.title}
                </h3>
                <p className="text-[14.5px] text-neutral-600 leading-relaxed mb-5">
                  {biz.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {biz.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-[5px] text-xs font-medium text-primary-700 bg-primary-50 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
