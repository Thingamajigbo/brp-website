import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-primary-950 text-neutral-300">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent-500 flex items-center justify-center text-primary-950 font-display font-bold text-lg">
                B
              </div>
              <div>
                <div className="font-display font-bold text-lg leading-none text-white">
                  BRP
                </div>
                <div className="text-[10px] font-medium tracking-widest text-accent-400 uppercase">
                  Battery Recycling
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400 mb-6 max-w-sm">
              {COMPANY_INFO.tagline}
              <br />
              자원순환을 통해 지속가능한 미래를 만들어갑니다.
            </p>
            <div className="space-y-3 text-sm">
              <a href={`tel:${COMPANY_INFO.phone}`} className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone size={14} className="text-accent-500" />
                <span className="font-mono">{COMPANY_INFO.phoneFormatted}</span>
              </a>
              <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail size={14} className="text-accent-500" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-accent-500 mt-1 shrink-0" />
                <span className="leading-relaxed">{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>

          {/* Sitemap */}
          <div className="lg:col-span-7 lg:col-start-6 grid grid-cols-2 md:grid-cols-3 gap-8">
            {NAV_ITEMS.slice(0, 3).map((item) => (
              <div key={item.label}>
                <h4 className="font-display font-semibold text-white text-sm mb-4">
                  {item.label}
                </h4>
                <ul className="space-y-2.5">
                  {item.children?.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="text-sm text-neutral-400 hover:text-accent-400 transition-colors"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Allbaro Link */}
        <div className="mt-12 pt-8 border-t border-primary-800">
          <a
            href="https://www.allbaro.or.kr/01_wsi/wsi_system_intro.vm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-accent-400 hover:text-accent-300 transition-colors"
          >
            올바로시스템 바로가기
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-primary-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>상호: {COMPANY_INFO.name}</span>
            <span>대표이사: {COMPANY_INFO.ceo}</span>
            <span>개인정보관리책임자: {COMPANY_INFO.privacyManager}</span>
          </div>
          <div className="flex gap-6">
            <Link href="/legal/terms" className="hover:text-white transition-colors">
              이용약관
            </Link>
            <Link href="/legal/privacy" className="hover:text-white transition-colors">
              개인정보 처리방침
            </Link>
          </div>
        </div>
        <div className="mt-4 text-xs text-neutral-600">
          © 2025 BRP CO., Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
