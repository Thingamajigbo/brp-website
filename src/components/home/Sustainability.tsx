import Link from 'next/link';
import { Shield, Leaf, Award, Globe } from 'lucide-react';

const pillars = [
  {
    icon: Shield,
    title: '윤리경영',
    desc: '투명하고 공정한 기업 운영',
    href: '/sustainability/ethics',
  },
  {
    icon: Leaf,
    title: '안전환경경영',
    desc: 'ISO 45001 / 14001 기반',
    href: '/sustainability/safety',
  },
  {
    icon: Award,
    title: '품질경영',
    desc: 'ISO 9001 인증 시스템',
    href: '/sustainability/quality',
  },
  {
    icon: Globe,
    title: '책임경영',
    desc: '사회적 책임과 ESG',
    href: '/sustainability/responsibility',
  },
];

export function Sustainability() {
  return (
    <section id="sustainability" className="py-24 bg-white">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-3.5 text-[11px] font-mono tracking-[0.18em] uppercase text-primary-700">
              <span className="w-8 h-px bg-accent-500" />
              SUSTAINABILITY
            </div>
            <h2 className="text-display-md text-neutral-900">
              지속가능경영,<br />
              원칙 위에 세웁니다
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-[17px] text-neutral-600 leading-relaxed">
              자원순환은 단지 사업이 아닌 책임입니다. BRP는 네 가지 축의 경영을 통해
              지역사회와 지구환경에 신뢰받는 기업이 되고자 합니다.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p, i) => (
            <Link
              key={p.title}
              href={p.href}
              className={`group relative p-[30px] rounded-[18px] text-white overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                i % 2 === 0 ? 'bg-primary-950' : 'bg-primary-900'
              }`}
            >
              <div className="absolute -top-5 -right-5 w-[120px] h-[120px] rounded-full bg-accent-500/15 blur-[40px] group-hover:bg-accent-500/25 transition-colors" />
              <div className="relative">
                <div className="text-[11px] font-mono text-accent-400 tracking-[0.2em] mb-4">
                  0{i + 1}
                </div>
                <div className="w-11 h-11 rounded-xl bg-accent-500/15 border border-accent-500/30 flex items-center justify-center text-accent-400 mb-[22px]">
                  <p.icon size={20} />
                </div>
                <div className="text-[19px] font-bold mb-1.5">{p.title}</div>
                <div className="text-[13px] text-white/65 leading-relaxed">{p.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
