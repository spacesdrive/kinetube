import type { ComponentType } from 'react';
import { AudioWaveform, Images, SquareTerminal } from 'lucide-react';

import { BrandMark } from '@/components/marks';
import type { BrandId } from '@/components/marks';
import { ArrowLink, Reveal } from '@/components/sections/primitives';

type Logo = { name: string; brand: BrandId } | { name: string; Icon: ComponentType<{ className?: string }> };

// the services kinetube talks to and the tools it installs (backend/src/managers); tools with no public mark get a plain icon beside their name
const LOGOS: Logo[] = [
  { name: 'YouTube', brand: 'youtube' },
  { name: 'Instagram', brand: 'instagram' },
  { name: 'GitHub', brand: 'github' },
  { name: 'Hugging Face', brand: 'huggingface' },
  { name: 'PyPI', brand: 'pypi' },
  { name: 'FFmpeg', brand: 'ffmpeg' },
  { name: 'yt-dlp', Icon: SquareTerminal },
  { name: 'whisper.cpp', Icon: AudioWaveform },
  { name: 'instaloader', Icon: Images },
  { name: 'Python', brand: 'python' },
];

// peec's "Trusted by" row: a short text on the left, a five by two grid of marks on the right
export function BuiltOn() {
  return (
    <section id="built-on" aria-labelledby="built-on-heading" className="scroll-mt-28 border-y border-guide px-3 md:px-6">
      <div className="mx-auto grid max-w-[1248px] border-x border-guide lg:grid-cols-[357px_minmax(0,1fr)]">
        <Reveal className="flex flex-col border-b border-guide px-5 py-6 md:px-6 lg:border-r lg:border-b-0">
          <h2 id="built-on-heading" className="text-title text-ink">Built on open tools and public services</h2>
          <p className="mt-2 font-heading text-base leading-[21.6px] font-[450] tracking-[-0.32px] text-ink-muted">kinetube talks only to these services, and installs these open-source tools for you. It has no server of its own.</p>
          <ArrowLink href="/docs/reference/privacy" className="mt-4 lg:mt-auto">What kinetube connects to</ArrowLink>
        </Reveal>
        <ul className="grid grid-cols-2 gap-px bg-guide sm:grid-cols-5">
          {LOGOS.map((logo, index) => (
            <li key={logo.name} className="flex h-[88px] items-center justify-center bg-app px-3 sm:h-[120px]">
              <Reveal delay={index * 40} className="flex items-center gap-2.5">
                {'brand' in logo ? <BrandMark brand={logo.brand} className="size-6 shrink-0" /> : <logo.Icon className="size-6 shrink-0 text-ink-soft" />}
                <span className="text-title text-[15px] leading-5 text-ink">{logo.name}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
