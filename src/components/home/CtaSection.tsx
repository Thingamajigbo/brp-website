import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';

export function CtaSection() {
  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-500/15 rounded-full blur-[180px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-400/20 rounded-full blur-[150px]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.06]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="cta-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12 text-center">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 text-xs font-mono tracking-widest text-accent-400 uppercase border border-accent-500/30 rounded-full bg-accent-500/10 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
          READY TO START
        </div>

        <h2 className="text-display-xl text-white mb-6">
          폐배터리 처리,<br />
          BRP에 맡기세요
        </h2>
        <p className="text-lg lg:text-xl text-primary-100 mb-12 max-w-2xl mx-auto leading-relaxed">
          전문 인력과 첨단 설비로 안전하고 효율적인 처리 서비스를 제공합니다.
          지금 바로 문의해 보세요.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link
            href="/community/contact"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-400 text-primary-950 font-semibold rounded-full transition-all hover:shadow-2xl hover:shadow-accent-500/30"
          >
            온라인 견적 문의
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full backdrop-blur-sm border border-white/20 transition-all"
          >
            <Phone size={18} />
            {COMPANY_INFO.phoneFormatted}
          </a>
        </div>

        {/* Contact info grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto pt-12 border-t border-white/10">
          <div className="text-left md:text-center">
            <div className="text-xs font-mono tracking-widest text-accent-400 mb-2">
              CALL
            </div>
            <a href={`tel:${COMPANY_INFO.phone}`} className="text-white hover:text-accent-300 transition-colors font-medium">
              {COMPANY_INFO.phoneFormatted}
            </a>
            <div className="text-xs text-primary-300 mt-1">
              {COMPANY_INFO.workingHours}
            </div>
          </div>
          <div className="text-left md:text-center">
            <div className="text-xs font-mono tracking-widest text-accent-400 mb-2">
              EMAIL
            </div>
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:text-accent-300 transition-colors font-medium">
              {COMPANY_INFO.email}
            </a>
            <div className="text-xs text-primary-300 mt-1">
              24시간 접수 가능
            </div>
          </div>
          <div className="text-left md:text-center">
            <div className="text-xs font-mono tracking-widest text-accent-400 mb-2">
              VISIT
            </div>
            <div className="text-white font-medium text-sm">
              {COMPANY_INFO.address}
            </div>
            <Link href="/about/location" className="text-xs text-primary-300 hover:text-accent-300 transition-colors mt-1 inline-block">
              찾아오시는 길 →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
