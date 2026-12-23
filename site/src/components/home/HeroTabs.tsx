import { useRef, useState } from 'react';
import type { ComponentType, KeyboardEvent } from 'react';
import { AudioLines, Layers, Pause, Play } from 'lucide-react';

import { YouTubeIcon } from '@/components/marks';
import { BatchScreen, TranscribeScreen, YouTubeScreen } from '@/components/mockups/app/screens';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/cn';
import { useMotionPaused } from '@/lib/motion';

interface Tab {
  id: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
  picture: string;
  Screen: ComponentType;
}

const TABS: Tab[] = [
  { id: 'youtube', label: 'YouTube', Icon: YouTubeIcon, picture: 'The YouTube page of kinetube: a NASA video beside its Download panel, with 1080p Full HD picked and Transcribe after download on.', Screen: YouTubeScreen },
  { id: 'transcribe', label: 'Transcribe', Icon: AudioLines, picture: 'The Transcribe page: a queue of three files, one transcribing at 58%, beside the model, language and transcript file settings.', Screen: TranscribeScreen },
  { id: 'batch', label: 'Batch download', Icon: Layers, picture: 'The Batch download page: four links read into a list, one saved, one downloading, one paused and one interrupted.', Screen: BatchScreen },
];

// each tab stays open for six seconds while its bar fills, then the next one opens
const TURN_MS = 6000;

export function HeroTabs() {
  const [active, setActive] = useState(0);
  const [isFocusInside, setIsFocusInside] = useState(false);
  const [isPaused, togglePaused] = useMotionPaused();
  const shouldReduceMotion = usePrefersReducedMotion();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = TABS[active] ?? TABS[0];
  if (!tab) return null;

  const isTurning = !shouldReduceMotion && !isPaused && !isFocusInside;

  const select = (index: number, shouldFocus = false) => {
    const next = (index + TABS.length) % TABS.length;
    setActive(next);
    if (shouldFocus) buttons.current[next]?.focus();
  };

  // arrow keys move between tabs, Home and End jump to the ends
  const onKey = (event: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: TABS.length - 1 };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target, true);
  };

  return (
    <div className="hero-rise [--delay:280ms]">
      <div className="border-t border-guide">
        <div className="mx-auto flex max-w-[1296px] px-3 md:px-6">
          <div
            role="tablist"
            aria-label="Pages of the app"
            onKeyDown={onKey}
            onFocus={() => setIsFocusInside(true)}
            onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setIsFocusInside(false)}
            className="grid flex-1 grid-cols-3 border-l border-guide"
          >
            {TABS.map((item, index) => {
              const isActive = index === active;
              return (
                <div key={item.id} className="border-r border-guide p-1.5 md:p-2">
                  <button
                    ref={(element) => {
                      buttons.current[index] = element;
                    }}
                    id={`hero-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="hero-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => select(index)}
                    className={cn(
                      'relative flex h-[60px] w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-card font-heading text-[13px] leading-4 font-[520] tracking-[-0.2px] transition-colors duration-[420ms] ease-spring md:h-16 md:flex-row md:gap-2.5 md:text-lg md:leading-5 md:tracking-[-0.36px]',
                      isActive ? 'bg-surface text-ink' : 'text-ink-muted hover:text-ink',
                    )}
                  >
                    <item.Icon className="size-4 md:size-[18px]" />
                    {item.label}
                    {isActive && !shouldReduceMotion && (
                      <span
                        key={active}
                        aria-hidden="true"
                        onAnimationEnd={() => select(active + 1)}
                        className="loop absolute inset-x-2 bottom-0 h-0.5 origin-left rounded-full bg-ink-faint"
                        style={{ animation: `loader-fill ${TURN_MS}ms linear both`, animationPlayState: isTurning ? 'running' : 'paused' }}
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="flex items-center border-r border-guide px-1.5 md:px-2">
            <button
              type="button"
              onClick={togglePaused}
              aria-pressed={isPaused}
              className="flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-button px-2 text-ui text-ink-soft transition-colors duration-[420ms] ease-spring hover:bg-surface-hover hover:text-ink"
            >
              {isPaused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
              <span className="sr-only md:not-sr-only">{isPaused ? 'Play' : 'Pause'}</span>
              <span className="sr-only"> the page's animations</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-guide px-3 md:px-6">
        <div className="relative mx-auto h-[460px] max-w-[1248px] overflow-hidden border-x border-guide md:h-[832px]">
          <div id="hero-panel" role="tabpanel" aria-labelledby={`hero-tab-${tab.id}`} className="h-full p-2 pb-0">
            <div key={tab.id} role="img" aria-label={tab.picture} className="swap-in h-[780px] min-w-[960px] md:min-w-0">
              <div aria-hidden="true" className="h-full">
                <tab.Screen />
              </div>
            </div>
          </div>
          <div className="stage-fade" />
        </div>
      </div>
    </div>
  );
}
