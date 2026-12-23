import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { cn } from '@/lib/cn';
import { opensInNewTab } from '@/lib/links';

// primary is the one main action per view; the band variants sit on the always-dark call to action
export type ButtonVariant = 'primary' | 'secondary' | 'band-primary' | 'band-secondary';
export type ButtonSize = 'sm' | 'lg';

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5',
  lg: 'h-11 px-5',
};

// the colour eases on peec's spring, 0.42s with a small overshoot
const MOTION = 'transition-[background-color,color] duration-[420ms] ease-spring';

// a 36px button still gets a 44px target: the pseudo-element reaches past its edges
const TARGET = "relative before:absolute before:-inset-x-0.5 before:-inset-y-1 before:content-['']";

const FILLED: Record<Exclude<ButtonVariant, 'secondary'>, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  'band-primary': 'bg-on-band text-band hover:bg-band-button-hover',
  'band-secondary': 'bg-band-raise text-on-band ring-1 ring-band-line hover:bg-band-raise-hover',
};

export interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

function Anchor({ href, className, children, onClick }: { href: string; className: string; children: ReactNode; onClick?: () => void }) {
  if (href.startsWith('/')) return <Link to={href} className={className} onClick={onClick}>{children}</Link>;
  if (!opensInNewTab(href)) return <a href={href} className={className} onClick={onClick}>{children}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>{children}</a>;
}

// the secondary button is a white face inside a one-pixel gradient ring, as on peec
export function Button({ href, variant = 'primary', size = 'sm', className, children, onClick }: ButtonProps) {
  const base = 'group inline-flex shrink-0 items-center justify-center gap-2 text-base whitespace-nowrap';
  if (variant === 'secondary') {
    return (
      <Anchor href={href} onClick={onClick} className={cn(base, TARGET, 'rounded-[7px] bg-[image:var(--ring-secondary)] p-px text-ink shadow-button', size === 'sm' ? 'h-9' : 'h-11', className)}>
        <span className={cn('inline-flex size-full items-center justify-center gap-2 rounded-button bg-surface-elevated hover:bg-surface', MOTION, size === 'sm' ? 'px-3.5' : 'px-5')}>{children}</span>
      </Anchor>
    );
  }
  return (
    <Anchor href={href} onClick={onClick} className={cn(base, TARGET, 'rounded-button font-[450]', MOTION, FILLED[variant], SIZES[size], className)}>
      {children}
    </Anchor>
  );
}

