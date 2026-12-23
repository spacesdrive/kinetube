import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

import { Hairline, HeaderRow } from '@/components/sections/primitives';

interface Guide {
  section: string;
  title: string;
  description: string;
  href: string;
}

// titles and descriptions from each page's meta in site/content/docs; Instagram leaves out stories, which need a login that post downloads don't use (ADR-030)
const GUIDES: Guide[] = [
  { section: 'Start here', title: 'Install', description: 'Download the newest installer for Windows, macOS or Linux.', href: '/docs/install' },
  { section: 'Start here', title: 'First start', description: 'What kinetube installs the first time it opens, and what it installs later.', href: '/docs/first-start' },
  { section: 'Guides', title: 'Download from YouTube', description: 'Download videos, Shorts, playlists and whole channels, or save any video as an MP3.', href: '/docs/guides/youtube' },
  { section: 'Guides', title: 'Transcribe', description: 'Turn audio and video into text with whisper.cpp, on your own computer.', href: '/docs/guides/transcribe' },
  { section: 'Guides', title: 'Instagram', description: 'Download posts, reels and whole profiles, and keep several logins.', href: '/docs/guides/instagram' },
  { section: 'Reference', title: 'Privacy', description: 'kinetube has no server, no account and no analytics. Here is everything it connects to.', href: '/docs/reference/privacy' },
];

function Paper({ guide }: { guide: Guide }) {
  return (
    <div aria-hidden="true" className="relative mx-auto mt-10 h-[300px] w-[264px]">
      <span className="absolute inset-x-3 top-3 bottom-0 rounded-t-[4px] bg-surface-sunken shadow-card" />
      <span className="absolute top-0 left-1/2 z-10 h-6 w-10 -translate-x-1/2 -translate-y-1/2 rounded-[4px] bg-ink shadow-button" />
      <div className="absolute inset-x-0 top-1.5 bottom-0 rounded-t-[4px] bg-surface-elevated px-5 pt-6 shadow-card">
        <p className="flex justify-between text-[9px] leading-3 text-ink-muted">
          <span>{guide.section}</span>
          <span className="font-logo font-semibold text-ink">kinetube</span>
        </p>
        <p className="mt-6 font-heading text-[24px] leading-[26px] font-[520] tracking-[-0.72px] text-ink">{guide.title}</p>
        <p className="mt-4 text-[11px] leading-4 text-ink-muted">{guide.description}</p>
        <div className="mt-5 flex flex-col gap-2">
          {[86, 92, 70, 80].map((width) => <span key={width} className="h-1.5 rounded-full bg-surface" style={{ width: `${width}%` }} />)}
        </div>
      </div>
    </div>
  );
}

// peec's research carousel, rewritten as the docs: a sheet per page, scrolled with the arrows
export function Guides() {
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollBy(direction: 1 | -1) {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + 12), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  return (
    <section id="guides" aria-labelledby="guides-heading" className="scroll-mt-24">
      <div className="px-3 md:px-6">
        <div className="mx-auto max-w-[1248px] border-x border-guide pt-24 md:pt-[200px]">
          <HeaderRow id="guides-heading" title={<>A short guide<br />for every step</>} link={{ label: 'All docs', href: '/docs' }} text="Each page explains one part of kinetube, from the first start to where your files go." />
        </div>
      </div>
      <Hairline />
      <div className="px-3 md:px-6">
        <ul ref={trackRef} className="mx-auto flex max-w-[1248px] snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none]">
          {GUIDES.map((guide) => (
            <li key={guide.href} className="w-[85%] shrink-0 snap-start border-x border-guide sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-24px)/3)]">
              <Link to={guide.href} className="group block h-[380px] overflow-hidden px-6 pt-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus">
                <span className="text-ui text-ink">{guide.title}</span>
                <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5">
                  <Paper guide={guide} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Hairline />
      <div className="flex justify-center gap-2 pt-4">
        <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous guides" className="grid size-11 place-items-center rounded-full text-ink-muted transition-colors hover:text-ink">
          <span className="grid size-8 place-items-center rounded-full bg-surface"><ArrowLeft className="size-4" /></span>
        </button>
        <button type="button" onClick={() => scrollBy(1)} aria-label="Next guides" className="grid size-11 place-items-center rounded-full text-ink transition-colors">
          <span className="grid size-8 place-items-center rounded-full bg-surface-elevated shadow-button"><ArrowRight className="size-4" /></span>
        </button>
      </div>
    </section>
  );
}
