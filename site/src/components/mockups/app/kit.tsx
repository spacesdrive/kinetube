import type { ReactNode } from 'react';
import { Check } from 'lucide-react';

import { cn } from '@/lib/cn';

// small parts every picture of the app is drawn from; the pictures are decorative, so none of these take focus

export type ChipTone = 'neutral' | 'violet' | 'info' | 'success' | 'warning' | 'error';

const CHIP_TONES: Record<ChipTone, string> = {
  neutral: 'bg-surface text-ink-soft ring-line',
  violet: 'bg-chip-violet text-chip-violet-text ring-chip-violet-line',
  info: 'bg-info-soft text-info-text ring-info/20',
  success: 'bg-success-soft text-success-text ring-success/20',
  warning: 'bg-warning-soft text-warning-text ring-warning/20',
  error: 'bg-error-soft text-error-text ring-error/20',
};

// a tinted fill, a hairline of the same hue and darker text
export function Chip({ tone = 'neutral', className, children }: { tone?: ChipTone; className?: string; children: ReactNode }) {
  return <span className={cn('inline-flex h-5 shrink-0 items-center rounded-[5px] px-1.5 text-[11.5px] leading-4 font-medium whitespace-nowrap ring-1 ring-inset', CHIP_TONES[tone], className)}>{children}</span>;
}

// a white card with a header, like the app's DetailPanel; overflow is clipped so a cropped picture never spills
export function Card({ title, description, action, className, bodyClassName, children }: { title?: string; description?: string; action?: ReactNode; className?: string; bodyClassName?: string; children: ReactNode }) {
  return (
    <div className={cn('flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface-elevated shadow-card', className)}>
      {title && (
        <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0">
            <p className="text-title text-[14px] leading-5 text-ink">{title}</p>
            {description && <p className="mt-0.5 text-[12.5px] leading-[18px] text-ink-muted">{description}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={cn('min-h-0 flex-1', bodyClassName)}>{children}</div>
    </div>
  );
}

export function Thumb({ src, className, length }: { src: string; className?: string; length?: string }) {
  return (
    <span className={cn('relative block shrink-0 overflow-hidden rounded-[6px] bg-surface', className)}>
      <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
      {length && <span className="absolute right-1 bottom-1 rounded-[3px] bg-scrim px-1 font-mono text-[10px] leading-[14px] text-on-scrim">{length}</span>}
    </span>
  );
}

export function Checkbox({ isChecked }: { isChecked: boolean }) {
  return (
    <span className={cn('grid size-4 shrink-0 place-items-center rounded-[4px] ring-1 ring-inset', isChecked ? 'bg-accent text-on-accent ring-accent' : 'bg-surface-elevated ring-line-strong')}>
      {isChecked && <Check className="size-3" strokeWidth={3} />}
    </span>
  );
}

export function Radio({ isChecked }: { isChecked: boolean }) {
  return (
    <span className={cn('grid size-4 shrink-0 place-items-center rounded-full ring-1 ring-inset', isChecked ? 'ring-accent' : 'ring-line-strong')}>
      {isChecked && <span className="size-2 rounded-full bg-accent" />}
    </span>
  );
}

export function Switch({ isOn }: { isOn: boolean }) {
  return (
    <span className={cn('flex h-[18px] w-8 shrink-0 items-center rounded-full p-0.5', isOn ? 'justify-end bg-accent' : 'justify-start bg-line-strong')}>
      <span className="size-3.5 rounded-full bg-surface-elevated shadow-sm" />
    </span>
  );
}

export function Progress({ value, className, isDrawn = false }: { value: number; className?: string; isDrawn?: boolean }) {
  return (
    <span className={cn('block h-1.5 overflow-hidden rounded-full bg-surface', className)}>
      <span className={cn('block h-full rounded-full bg-accent', isDrawn && 'loop animate-[draw-in_1.6s_var(--ease-out-expo)_both]')} style={{ width: `${value}%` }} />
    </span>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <span className="inline-grid h-5 min-w-5 place-items-center rounded-[4px] bg-surface px-1 text-[11px] leading-4 text-ink-muted ring-1 ring-line">{children}</span>;
}

// a filled black button and a quiet outline one, the app's two common actions
export function FakeButton({ variant = 'primary', className, children }: { variant?: 'primary' | 'outline'; className?: string; children: ReactNode }) {
  return (
    <span className={cn('inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-[7px] px-3 text-[13px] font-medium whitespace-nowrap', variant === 'primary' ? 'bg-accent text-on-accent' : 'bg-surface-elevated text-ink ring-1 ring-line-strong', className)}>
      {children}
    </span>
  );
}
