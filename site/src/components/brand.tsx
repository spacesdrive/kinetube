import { cn } from '@/lib/cn';

export interface LogoProps {
  // the mark's height in pixels; the wordmark follows the kit's lockup proportions from it
  size?: number;
  className?: string;
  // inside the always-dark footer band the mark is white in both themes
  isOnDark?: boolean;
}

// the kit's lockup, unchanged: the mark, then the lowercase wordmark in Unbounded 600, cap height about 45% of the mark
export function Logo({ size = 28, className, isOnDark = false }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center', className)} style={{ gap: size * 0.3 }}>
      <Mark size={size} isOnDark={isOnDark} />
      <span className={cn('font-logo leading-none font-semibold tracking-[-0.02em]', isOnDark ? 'text-on-band' : 'text-ink')} style={{ fontSize: size * 0.64 }}>
        kinetube
      </span>
    </span>
  );
}

// the mark is only ever ink on light grounds and white on dark ones
export function Mark({ size = 28, className, isOnDark = false }: LogoProps) {
  if (isOnDark) {
    return <img src="/brand/kinetube-mark-white-192.png" alt="" width={size} height={size} className={cn('shrink-0', className)} style={{ width: size, height: size }} />;
  }
  return (
    <span className={cn('relative inline-flex shrink-0', className)} style={{ width: size, height: size }}>
      <img src="/brand/kinetube-mark-ink-192.png" alt="" width={size} height={size} className="size-full dark:hidden" />
      <img src="/brand/kinetube-mark-white-192.png" alt="" width={size} height={size} className="hidden size-full dark:block" />
    </span>
  );
}
