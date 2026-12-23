import { useEffect, useState } from 'react';
import type { ComponentType, CSSProperties } from 'react';
import { AudioLines, ChevronRight, CloudUpload, Combine, Film, Link2 } from 'lucide-react';

import { Mark } from '@/components/brand';
import { Reveal } from '@/components/sections/primitives';
import { DEMO } from '@/components/mockups/demo';
import { PLAYLIST_URL, VIDEO } from '@/components/mockups/sample';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useMotionPaused } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface Step {
  Icon: ComponentType<{ className?: string }>;
  label: string;
  detail?: string;
  isRuledOut?: boolean;
}

// what kinetube really does with a pasted link, in order; the upload is struck out because nothing leaves the computer
const STEPS: Step[] = [
  { Icon: Link2, label: 'Read the link with yt-dlp', detail: '1 video' },
  { Icon: Film, label: 'Downloaded video and audio', detail: '1080p Full HD' },
  { Icon: Combine, label: 'Merged them with FFmpeg' },
  { Icon: CloudUpload, label: 'Upload to a server', detail: 'Not needed', isRuledOut: true },
];

// when each beat lands, in ms after the block comes into view; the whole run stays under five seconds (WCAG 2.2.2)
const BEATS = [500, 950, 1400, 1850, 2300, 4000, 4500];
const LAST_BEAT = BEATS.length;

const ANSWER = `Saved the video and its transcript, as .txt and .srt, to ${DEMO.folder}.`;

function shortLink(url: string): string {
  return url.replace(/^https:\/\/(www\.)?/, '');
}

function Bubble({ children, className }: { children: string; className?: string }) {
  return <p className={cn('ml-auto max-w-[360px] truncate rounded-[19px] bg-surface px-[13px] py-[8px] text-base leading-[22px] text-ink-soft', className)}>{children}</p>;
}

function StepRow({ step }: { step: Step }) {
  return (
    <li className="flex animate-[step-in_400ms_var(--ease-out-cubic)_backwards] items-center gap-2.5 text-[15px] leading-5">
      <step.Icon className="size-4 shrink-0 text-ink-muted" />
      <span className={cn(step.isRuledOut ? 'text-ink-muted line-through decoration-ink-muted' : 'text-ink-soft')}>{step.label}</span>
      {step.detail && <span className={cn('text-ink-muted', step.isRuledOut && 'line-through')}>{step.detail}</span>}
    </li>
  );
}

// a dashed grid behind the conversation, fading at the top and bottom like peec's
function DashedGrid() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full text-guide [mask-image:linear-gradient(transparent,black_20%,black_70%,transparent)]">
      <defs>
        <pattern id="mission-grid" width="89.14" height="89" patternUnits="userSpaceOnUse">
          <path d="M0 0.5H89.14M0.5 0V89" fill="none" stroke="currentColor" strokeDasharray="5 5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mission-grid)" />
    </svg>
  );
}

// peec's mission block, rewritten: what happens after a link is pasted, then the one promise the app keeps
export function Mission() {
  const { ref, isInView } = useInView<HTMLDivElement>('0px 0px -30% 0px');
  const shouldReduceMotion = usePrefersReducedMotion();
  const [isPaused] = useMotionPaused();
  const [beat, setBeat] = useState(0);
  const isInstant = shouldReduceMotion || isPaused;
  const shown = isInstant && isInView ? LAST_BEAT : beat;

  useEffect(() => {
    if (!isInView || isInstant) return;
    const timers = BEATS.map((at, index) => window.setTimeout(() => setBeat(index + 1), at));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [isInView, isInstant]);

  const isDone = shown >= 6;
  const visibleSteps = STEPS.slice(0, Math.min(shown, STEPS.length));

  return (
    <section aria-labelledby="mission-heading" className="px-3 md:px-6">
      <div className="mx-auto max-w-[1248px] border-x border-guide">
        <div ref={ref} className="relative h-[400px] overflow-hidden md:h-[460px]">
          <DashedGrid />
          <div className="relative mx-auto flex h-full max-w-[500px] flex-col justify-center px-5" aria-hidden="true">
            <Bubble className={cn('transition-opacity duration-500', isInView ? 'opacity-100' : 'opacity-0')}>{shortLink(VIDEO.url)}</Bubble>
            <div className="mt-6 flex min-h-[176px] gap-3">
              <span className={cn('mt-0.5 transition-opacity duration-500', shown > 0 ? 'opacity-100' : 'opacity-0')}>
                <Mark size={18} />
              </span>
              {isDone ? (
                <div className="min-w-0 flex-1">
                  <p className="flex animate-[fade-in_300ms_both] items-center gap-1 text-[15px] leading-5 text-ink-muted">
                    Done in 4 steps
                    <ChevronRight className="size-3.5" />
                  </p>
                  <p className="mt-2.5 text-base leading-[22px] break-words text-ink">
                    {ANSWER.split(' ').map((word, index) => (
                      <span key={index} className="animate-[word-in_400ms_var(--ease-out-cubic)_backwards]" style={{ animationDelay: `${index * 24}ms` } as CSSProperties}>
                        {word}{' '}
                      </span>
                    ))}
                  </p>
                  <Bubble className={cn('mt-6 transition-opacity duration-500', shown >= LAST_BEAT ? 'opacity-100' : 'opacity-0')}>{shortLink(PLAYLIST_URL)}</Bubble>
                </div>
              ) : (
                <ol className="flex min-w-0 flex-1 flex-col gap-4">
                  {visibleSteps.map((step) => <StepRow key={step.label} step={step} />)}
                  {shown >= 5 && (
                    <li className="flex animate-[step-in_400ms_var(--ease-out-cubic)_backwards] items-center gap-2.5 text-[15px] leading-5">
                      <AudioLines className="size-4 shrink-0 text-ink-muted" />
                      <span className="shimmer">Transcribing on this computer...</span>
                    </li>
                  )}
                </ol>
              )}
            </div>
          </div>
          <p className="sr-only">
            You paste a link. kinetube reads it with yt-dlp, downloads the video and audio, merges them with FFmpeg and transcribes the file with Whisper, all on your computer.
          </p>
        </div>
        <Reveal className="px-5 pt-[84px] pb-[120px] text-center md:pb-[136px]">
          <h2 id="mission-heading" className="text-statement text-ink">Your files never leave your computer.</h2>
          <p className="text-statement mt-1 text-ink-muted">No account, no server of its own and no tracking.</p>
        </Reveal>
      </div>
    </section>
  );
}
