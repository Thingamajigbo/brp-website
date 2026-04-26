import { cn } from '@/lib/utils';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'mb-12',
        align === 'center' && 'text-center',
        className
      )}
    >
      {eyebrow && (
        <div className={cn(
          'inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700',
          align === 'center' && 'justify-center'
        )}>
          <span className="w-8 h-px bg-accent-500" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-display-md text-neutral-900 mb-4">{title}</h2>
      {description && (
        <p className={cn(
          'text-lg text-neutral-600 leading-relaxed max-w-3xl',
          align === 'center' && 'mx-auto'
        )}>
          {description}
        </p>
      )}
    </div>
  );
}
