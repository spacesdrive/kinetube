import type { ComponentType } from 'react';
import { AudioWaveform } from 'lucide-react';

import { BrandMark } from '@/components/marks';
import { ArrowLink, HeaderRow, Reveal } from '@/components/sections/primitives';

interface Fact {
  source: string;
  Icon: ComponentType<{ className?: string }>;
  stat: string;
  caption: string;
  chip: string;
  link: { label: string; href: string };
}

function YouTubeMark({ className }: { className?: string }) {
  return <BrandMark brand="youtube" className={className} />;
}

function InstagramMark({ className }: { className?: string }) {
  return <BrandMark brand="instagram" className={className} />;
}

// peec shows customer results here; these are limits of the app itself, each one in the docs
const FACTS: Fact[] = [
  { source: 'YouTube', Icon: YouTubeMark, stat: '4K', caption: 'the highest quality it downloads, when the video has it', chip: 'Videos', link: { label: 'Download from YouTube', href: '/docs/guides/youtube' } },
  { source: 'Instagram', Icon: InstagramMark, stat: '500', caption: 'posts loaded from one profile, to pick from', chip: 'Profiles', link: { label: 'Instagram guide', href: '/docs/guides/instagram' } },
  { source: 'whisper.cpp', Icon: AudioWaveform, stat: '12', caption: 'languages for transcripts, or detect it automatically', chip: 'Transcripts', link: { label: 'Transcribe guide', href: '/docs/guides/transcribe' } },
];

// peec's customer stories, rewritten as what kinetube can handle
export function Facts() {
  return (
    <section id="facts" aria-labelledby="facts-heading" className="scroll-mt-24 px-3 md:px-6">
      <div className="mx-auto max-w-[1248px] border-x border-guide pt-20 md:pt-[120px]">
        <HeaderRow id="facts-heading" title={<>What kinetube<br />can handle</>} text="Every number here comes from the app and its docs, not from a survey." />
        <div className="grid gap-3 md:grid-cols-3">
          {FACTS.map((fact, index) => (
            <Reveal key={fact.source} delay={index * 80} className="flex flex-col rounded-card bg-surface px-6 pt-6 pb-6">
              <p className="flex items-center gap-3 font-heading text-[18px] leading-6 font-[450] text-ink">
                <span className="grid size-6 place-items-center rounded-[6px] bg-surface-elevated"><fact.Icon className="size-4" /></span>
                {fact.source}
              </p>
              <p className="mt-16 text-stat text-ink md:mt-[88px]">{fact.stat}</p>
              <p className="mt-1 min-h-11 font-heading text-base leading-[22px] font-[450] text-ink">{fact.caption}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="rounded-[7px] bg-[image:var(--ring-secondary)] p-px shadow-button">
                  <span className="flex items-center gap-2 rounded-chip bg-surface-elevated px-2 py-0.5 text-[14px] leading-5 text-ink">
                    <span aria-hidden="true" className="h-3.5 w-0.5 rounded-full bg-ink" />
                    {fact.chip}
                  </span>
                </span>
                <ArrowLink href={fact.link.href} isMuted>{fact.link.label}</ArrowLink>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
