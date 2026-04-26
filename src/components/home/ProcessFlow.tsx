'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const steps = [
  { num: '01', label: '입고', desc: '폐배터리 입고 및 검수' },
  { num: '02', label: '선별', desc: '종류별 분류 및 선별' },
  { num: '03', label: '절단', desc: '안전한 1차 절단' },
  { num: '04', label: '파쇄', desc: '구조물 파쇄 작업' },
  { num: '05', label: '분쇄', desc: '미세 분쇄 처리' },
  { num: '06', label: '가공', desc: '재활용을 위한 가공' },
  { num: '07', label: '세척', desc: '오염물 제거 세척' },
  { num: '08', label: '포장', desc: '품목별 포장' },
  { num: '09', label: '제품출하', desc: '최종 제품 출하' },
];

export function ProcessFlow() {
  return (
    <section id="process" className="py-24 bg-gradient-to-b from-primary-950 to-primary-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="process-dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#process-dots)" />
        </svg>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-500/10 rounded-full blur-[150px]" />

      <div className="relative max-w-8xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <div className="inline-flex items-center justify-center gap-3 mb-3.5 text-[11px] font-mono tracking-[0.18em] uppercase text-accent-400">
            <span className="w-8 h-px bg-accent-500" />
            PROCESS
            <span className="w-8 h-px bg-accent-500" />
          </div>
          <h2 className="text-display-md text-white mb-5">
            체계적인 9단계 처리 공정
          </h2>
          <p className="text-[17px] text-primary-200 max-w-2xl mx-auto leading-relaxed">
            입고부터 제품 출하까지, 모든 단계를 안전하고 효율적으로 운영합니다.
          </p>
        </div>

        {/* Process Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="group relative p-[22px] bg-white/[0.04] backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/[0.08] hover:border-accent-500/40 transition-all"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 text-accent-500/45">
                  <ArrowRight size={16} />
                </div>
              )}

              <div className="text-[28px] font-display font-bold text-accent-500 mb-3 tabular-nums tracking-[-0.03em]">
                {step.num}
              </div>
              <div className="text-[17px] font-semibold text-white mb-1">
                {step.label}
              </div>
              <div className="text-xs text-primary-300 leading-relaxed">
                {step.desc}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/business"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/20 hover:border-white/30 rounded-full text-sm font-medium backdrop-blur-sm transition-all group"
          >
            전체 공정 자세히 보기
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
