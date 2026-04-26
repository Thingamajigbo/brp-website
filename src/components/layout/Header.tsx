'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAV_ITEMS, COMPANY_INFO } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-primary-950/80 backdrop-blur-lg border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-[76px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-[38px] h-[38px] rounded-[10px] bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-primary-950 font-display font-extrabold text-lg shadow-[0_6px_24px_-6px_rgba(132,204,22,0.6)]">
              B
            </div>
            <div>
              <div className="font-display font-extrabold text-[17px] leading-none text-white tracking-[-0.02em]">
                BRP
              </div>
              <div className="text-[9px] font-mono tracking-[0.22em] text-accent-400 uppercase mt-0.5">
                Battery Recycling
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={item.href}
                  className="px-3.5 py-2.5 text-sm font-medium text-white/85 hover:text-accent-400 transition-colors flex items-center gap-1"
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} className="opacity-60" />}
                </Link>
                {item.children && openMenu === item.label && (
                  <div className="absolute top-full left-0 pt-2 min-w-[200px]">
                    <div className="bg-primary-950/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 p-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3.5 py-2.5 text-sm text-white/85 hover:bg-accent-500/10 hover:text-accent-400 transition-colors rounded-lg"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="text-[13px] font-mono text-white/85 hover:text-accent-400 transition-colors"
            >
              {COMPANY_INFO.phoneFormatted}
            </a>
            <Link
              href="/community/contact"
              className="px-5 py-2.5 bg-accent-500 hover:bg-accent-400 text-primary-950 text-[13px] font-semibold rounded-full transition-all hover:shadow-lg hover:shadow-accent-500/30"
            >
              문의하기
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-white/85"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="메뉴 열기"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary-950/95 backdrop-blur-xl border-t border-white/10 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav className="px-6 py-4">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-white/10 last:border-0">
                <Link
                  href={item.href}
                  className="block py-3 font-medium text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pb-2 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block py-2 text-sm text-white/65"
                        onClick={() => setMobileOpen(false)}
                      >
                        — {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/community/contact"
              className="block mt-4 py-3 text-center bg-accent-500 text-primary-950 rounded-full font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              문의하기
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
