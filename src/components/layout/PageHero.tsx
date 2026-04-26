import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface PageHeroProps {
  category: string;
  title: string;
  description?: string;
  breadcrumbs: { label: string; href: string }[];
}

export function PageHero({ category, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Glow */}
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-accent-500/20 rounded-full blur-[120px]" />

      <div className="relative max-w-8xl mx-auto px-6 lg:px-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-primary-200 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            <Home size={14} />
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-2">
              <ChevronRight size={14} className="text-primary-400" />
              {i === breadcrumbs.length - 1 ? (
                <span className="text-white">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>

        {/* Title */}
        <div className="max-w-4xl">
          <div className="inline-block px-3 py-1 mb-5 text-xs font-mono tracking-widest text-accent-400 uppercase border border-accent-500/30 rounded-full bg-accent-500/10">
            {category}
          </div>
          <h1 className="text-display-lg text-white mb-6">{title}</h1>
          {description && (
            <p className="text-lg text-primary-100 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
