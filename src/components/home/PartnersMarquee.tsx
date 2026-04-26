'use client';

const partners = [
  'HYUNDAI MOBIS',
  'POSCO',
  'SK ON',
  'LG ENERGY',
  'SAMSUNG SDI',
  'HANWHA',
  'DOOSAN',
  'GS',
  'LOTTE',
  'KCC',
  'HD HYUNDAI',
  'LS',
  'HANJIN',
  'CJ',
  'KIA',
];

export function PartnersMarquee() {
  return (
    <section
      id="partners"
      className="py-20 bg-white border-y border-neutral-200 overflow-hidden"
    >
      <div className="max-w-8xl mx-auto px-6 lg:px-12 mb-10">
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-3.5 text-[11px] font-mono tracking-[0.18em] uppercase text-primary-700">
            <span className="w-8 h-px bg-accent-500" />
            PARTNERS
            <span className="w-8 h-px bg-accent-500" />
          </div>
          <h2 className="text-display-md text-neutral-900 mb-3.5">
            함께하는 파트너사
          </h2>
          <p className="text-base text-neutral-600">
            신뢰와 전문성을 바탕으로 다양한 분야의 협력사들과 동반 성장하고 있습니다.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-[140px] bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-[140px] bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {[...partners, ...partners].map((partner, i) => (
            <div
              key={i}
              className="shrink-0 w-[200px] h-[88px] mx-3 flex items-center justify-center bg-neutral-50 rounded-[14px] border border-neutral-200"
            >
              <span className="font-mono text-neutral-500 font-semibold text-xs tracking-[0.12em]">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
