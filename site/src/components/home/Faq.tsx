import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router';

import { cn } from '@/lib/cn';

const INLINE_LINK = 'text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink';

// each answer comes from the docs in site/content/docs, so the home page and the docs never disagree
const QUESTIONS: { q: string; a: ReactNode }[] = [
  { q: 'Is kinetube free?', a: "Yes. It's open source under the MIT License, with no account and no subscription." },
  {
    q: 'Which systems does it run on?',
    a: (
      <>
        Windows is tested. The macOS and Linux builds come from the same release, but nobody has run them end to end on real hardware yet. The{' '}
        <Link to="/docs/reference/platforms" className={INLINE_LINK}>platform status</Link> page lists what is known.
      </>
    ),
  },
  { q: 'Do I need an internet connection?', a: 'Yes, to download anything, and on the first start, when kinetube installs yt-dlp and FFmpeg. Transcribing works offline once whisper.cpp and a model are on your computer.' },
  { q: 'Does kinetube collect my data?', a: 'No. There is no server, no account and no analytics. It only connects to YouTube, Instagram and the hosts it installs tools and models from.' },
  { q: 'What do I need for Instagram profiles?', a: 'Python 3 with pip, for instaloader. kinetube offers to install instaloader for you. Posts and reels download without it.' },
  { q: 'Where are my files saved?', a: (<>In the download folder you pick in Settings, with each transcript beside its file. <Link to="/docs/where-files-go" className={INLINE_LINK}>Where files go</Link> lists every folder kinetube uses.</>) },
];

function Question({ q, a, isOpen, onToggle }: { q: string; a: ReactNode; isOpen: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-b border-line">
      <h3>
        <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={onToggle} className="flex min-h-[70px] w-full items-center justify-between gap-6 py-4 text-left text-title text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          {q}
          <Plus aria-hidden="true" className={cn('size-4 shrink-0 text-ink-muted transition-transform duration-300 ease-out-expo', isOpen && 'rotate-45')} />
        </button>
      </h3>
      {/* peec opens an answer by animating grid-template-rows over 0.32s on its ease-out-expo */}
      <div id={id} role="region" aria-label={q} inert={!isOpen} className={cn('grid transition-[grid-template-rows] duration-[320ms] ease-out-expo motion-reduce:transition-none', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden">
          <p className="-mt-2 pb-6 text-body text-ink-muted">{a}</p>
        </div>
      </div>
    </li>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 px-3 md:px-6">
      <div className="mx-auto grid max-w-[1248px] gap-10 border-x border-guide px-5 pt-24 pb-24 md:grid-cols-[minmax(0,1fr)_592px] md:px-6 md:pt-[200px] md:pb-[200px]">
        <h2 id="faq-heading" className="text-section text-ink md:leading-[55.2px]">Frequently<br />asked questions</h2>
        <ul className="border-t border-line">
          {QUESTIONS.map((item, index) => (
            <Question key={item.q} q={item.q} a={item.a} isOpen={open === index} onToggle={() => setOpen((current) => (current === index ? -1 : index))} />
          ))}
        </ul>
      </div>
    </section>
  );
}
