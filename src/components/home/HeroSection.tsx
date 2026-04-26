'use client';

import Link from 'next/link';
import { ArrowRight, Battery, Recycle, Leaf } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden isolate">
      {/* Ambient backdrop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-700" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute -z-10 top-[15%] left-[5%] w-[500px] h-[500px] rounded-full bg-accent-500/20 blur-[160px] animate-pulse-soft" />
      <div
        className="absolute -z-10 bottom-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-primary-500/20 blur-[180px] animate-pulse-soft"
        style={{ animationDelay: '1.4s' }}
      />

      <div className="relative max-w-8xl mx-auto px-6 lg:px-12 py-12 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-7">
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-7 text-[11px] font-mono tracking-[0.18em] text-accent-400 uppercase border border-accent-500/30 rounded-full bg-accent-500/10 backdrop-blur-sm animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse-soft" />
              EST. 2017 · 배터리 재활용 전문기업
            </div>

            {/* Headline */}
            <h1 className="text-display-2xl text-white mb-7 animate-fade-up">
              자원 순환의<br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-br from-accent-300 to-accent-500 bg-clip-text text-transparent">
                  새로운 기준
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8C50 4 100 4 150 6C200 8 250 6 298 4" stroke="rgb(132 204 22)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              을 만듭니다
            </h1>

            <p
              className="text-lg text-primary-100 leading-relaxed mb-9 max-w-2xl animate-fade-up"
              style={{ animationDelay: '0.15s' }}
            >
              주식회사 비알피는 지게차 및 자동차 폐배터리의 수거부터 재활용까지<br className="hidden md:block" />
              전 과정을 책임지는 친환경 자원순환 기업입니다.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link
                href="/business"
                className="group inline-flex items-center gap-2 px-7 py-4 bg-accent-500 hover:bg-accent-400 text-primary-950 font-semibold rounded-full transition-all hover:shadow-2xl hover:shadow-accent-500/30 hover:-translate-y-0.5"
              >
                사업분야 보기
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/community/contact"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full backdrop-blur-sm border border-white/20 hover:border-white/30 transition-all"
              >
                매입 문의
              </Link>
            </div>

            {/* Quick badges */}
            <div className="flex flex-wrap gap-7 mt-12 animate-fade-up" style={{ animationDelay: '0.55s' }}>
              {[
                { Icon: Battery, top: '처리 공정', val: '9단계 시스템' },
                { Icon: Recycle, top: '보유 인증', val: 'ISO 9001·14001·45001' },
                { Icon: Leaf, top: '중소기업 인증', val: '이노비즈 · MAIN-BIZ' },
              ].map(({ Icon, top, val }) => (
                <div key={top} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-white/[0.06] border border-accent-500/20 flex items-center justify-center">
                    <Icon size={18} className="text-accent-400" />
                  </div>
                  <div>
                    <div className="text-[11px] text-primary-300">{top}</div>
                    <div className="text-[13px] font-semibold text-white">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual — orbital */}
          <div
            className="lg:col-span-5 relative animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="relative aspect-square max-w-[460px] mx-auto">
              {/* Outer rings */}
              <div className="absolute inset-0 rounded-full border-2 border-accent-500/30 animate-pulse-soft" />
              <div className="absolute inset-9 rounded-full border border-accent-500/20" />
              <div className="absolute inset-[72px] rounded-full border border-accent-500/10" />

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div
                    className="font-display font-extrabold tracking-[-0.06em] leading-[0.85] bg-gradient-to-b from-accent-300 to-accent-500 bg-clip-text text-transparent"
                    style={{ fontSize: 'clamp(72px, 9vw, 128px)' }}
                  >
                    BRP
                  </div>
                  <div className="mt-2 text-[11px] tracking-[0.32em] text-accent-400 font-mono">
                    BATTERY RECYCLING
                  </div>
                  <div className="mt-[22px] text-[13px] text-primary-200">
                    Since 2017
                  </div>
                </div>
              </div>

              {/* Orbiting dots */}
              <div className="absolute inset-0 animate-spin-slow">
                <div
                  className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-500"
                  style={{ boxShadow: '0 0 24px rgba(132,204,22,0.9)' }}
                />
              </div>
              <div className="absolute inset-9 animate-spin-rev">
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary-300" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2.5 font-mono text-[10px] tracking-[0.28em] text-primary-300">
        <span>SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary-300 to-transparent" />
      </div>
    </section>
  );
}
