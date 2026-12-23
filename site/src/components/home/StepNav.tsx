import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { cn } from '@/lib/cn';

import { FEATURES, STEPS } from './featureList';

export interface StepNavProps {
  // the block holding the feature sections; the nav shows only while it fills the screen
  regionRef: RefObject<HTMLDivElement | null>;
}

interface Measure {
  isVisible: boolean;
  active: number;
  progress: number;
}

// the first section of each step, which its pill links to
const STEP_TARGETS = STEPS.map((_, step) => FEATURES.find((feature) => feature.step === step)?.id ?? '');

function measure(region: HTMLElement): Measure {
  const marker = window.innerHeight * 0.5;
  const box = region.getBoundingClientRect();
  const isVisible = box.top < window.innerHeight * 0.5 && box.bottom > window.innerHeight * 0.75;
  let active = 0;
  let progress = 0;
  STEPS.forEach((_, step) => {
    const sections = region.querySelectorAll<HTMLElement>(`[data-step="${step}"]`);
    const first = sections[0];
    const last = sections[sections.length - 1];
    if (!first || !last) return;
    const top = first.getBoundingClientRect().top;
    const bottom = last.getBoundingClientRect().bottom;
    if (marker >= top) {
      active = step;
      progress = Math.min(1, Math.max(0, (marker - top) / (bottom - top)));
    }
  });
  return { isVisible, active, progress };
}

// peec's step nav: four grey pills fixed to the bottom while the features scroll by; the current one fills as you read
export function StepNav({ regionRef }: StepNavProps) {
  const [state, setState] = useState({ isVisible: false, active: 0 });
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const region = regionRef.current;
      if (!region) return;
      const next = measure(region);
      setState((current) => (current.isVisible === next.isVisible && current.active === next.active ? current : { isVisible: next.isVisible, active: next.active }));
      fillRefs.current.forEach((fill, step) => {
        if (fill) fill.style.transform = `scaleX(${step === next.active ? next.progress : 0})`;
      });
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [regionRef]);

  return (
    <nav
      aria-label="Steps on this page"
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 px-3 pt-6 pb-2 transition-[opacity,transform,visibility] duration-300 ease-out-expo md:px-[104px] md:pb-3',
        state.isVisible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0',
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-app via-app/80 to-transparent" />
      <ol className="relative mx-auto flex max-w-[1232px] gap-2">
        {STEPS.map((label, step) => {
          const isActive = step === state.active;
          return (
            <li key={label} className={cn('min-w-0 transition-[flex-grow] duration-300 ease-out-expo', isActive ? 'flex-[3] md:flex-1' : 'flex-1')}>
              <a href={`#${STEP_TARGETS[step] ?? ''}`} aria-current={isActive ? 'step' : undefined} className="group flex h-11 items-center rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                <span className="relative flex h-8 w-full items-center gap-2 overflow-hidden rounded-[8px] bg-surface/75 px-3 font-heading text-[14px] leading-4 font-medium backdrop-blur-[40px]">
                  <span ref={(node) => { fillRefs.current[step] = node; }} aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-line" />
                  <span className="relative text-ink-muted">{String(step + 1).padStart(2, '0')}</span>
                  <span className={cn('relative truncate transition-colors group-hover:text-ink', isActive ? 'text-ink' : 'text-ink-muted max-md:sr-only')}>{label}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
