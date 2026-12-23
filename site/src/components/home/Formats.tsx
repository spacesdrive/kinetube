import type { ComponentType } from 'react';
import { Braces, Captions, Sheet } from 'lucide-react';

import { TRANSCRIPT } from '@/components/mockups/demo';
import { Hairline, HeaderRow, Reveal } from '@/components/sections/primitives';

// the demo recording's first lines, as start and end in milliseconds
const SEGMENTS = TRANSCRIPT.slice(0, 3).map((line, index) => {
  const toMs = (clock: string) => clock.split(':').reduce((total, part) => total * 60 + Number(part), 0) * 1000;
  const next = TRANSCRIPT[index + 1];
  return { startMs: toMs(line.start), endMs: next ? toMs(next.start) : toMs(line.start) + 6000, text: line.text };
});

function clock(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  return `00:00:${String(seconds).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`;
}

// each snippet is written the way backend/src/managers/whisper/whisperFormats.ts writes the file
const SRT = SEGMENTS.flatMap((segment, index) => [String(index + 1), `${clock(segment.startMs)} --> ${clock(segment.endMs)}`, segment.text, '']);
const CSV = ['start,end,text', ...SEGMENTS.map((segment) => `${segment.startMs},${segment.endMs},"${segment.text}"`)];
const JSON_LINES = ['{', `  "text": "${SEGMENTS[0]?.text ?? ''} ...",`, '  "segments": [', '    {', `      "start": ${(SEGMENTS[1]?.startMs ?? 0) / 1000},`, `      "end": ${(SEGMENTS[1]?.endMs ?? 0) / 1000},`, `      "text": "${SEGMENTS[1]?.text ?? ''}"`, '    },'];

interface FormatCard {
  chip: string;
  Icon: ComponentType<{ className?: string }>;
  file: string;
  lines: string[];
  title: string;
  text: string;
}

const CARDS: FormatCard[] = [
  { chip: 'SRT and VTT', Icon: Captions, file: 'interview-take-2.srt', lines: SRT, title: 'Subtitles for your player', text: 'Most video players load an SRT that sits next to the video with the same name. VTT is for web players.' },
  { chip: 'CSV and TSV', Icon: Sheet, file: 'interview-take-2.csv', lines: CSV, title: 'Rows for your spreadsheet', text: 'Each line of speech becomes a row: its start and end in milliseconds, then the text.' },
  { chip: 'JSON', Icon: Braces, file: 'interview-take-2.json', lines: JSON_LINES, title: 'Data for your scripts', text: 'The whole text, then each segment with its start and end in seconds, ready for your own tools.' },
];

function Snippet({ card }: { card: FormatCard }) {
  return (
    <div className="relative h-[200px] overflow-hidden rounded-[10px] bg-surface-elevated shadow-card [mask-image:linear-gradient(black_55%,transparent)]">
      <p className="flex items-center gap-2 border-b border-line px-3 py-2.5 text-[13px] leading-5 font-medium text-ink">
        <card.Icon className="size-3.5 text-ink-muted" />
        <span className="truncate">{card.file}</span>
      </p>
      <ol className="px-3 py-2 font-mono text-[12px] leading-[22px] text-ink-soft">
        {card.lines.map((line, index) => (
          <li key={index} className="flex gap-3 whitespace-pre">
            <span className="w-3 shrink-0 text-right text-ink-muted">{index + 1}</span>
            <span className="min-w-0 truncate">{line}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// peec's integrations block, rewritten: the transcript files and where each one is useful
export function Formats() {
  return (
    <section id="formats" aria-labelledby="formats-heading" className="scroll-mt-24">
      <div className="px-3 md:px-6">
        <div className="mx-auto max-w-[1248px] border-x border-guide pt-24 md:pt-[160px]">
          <HeaderRow id="formats-heading" title={<>Transcripts that fit<br />where you work</>} lead="Seven formats, saved next to the file." text="Pick the transcript files once in Settings, and every transcript is written in each of them. Plain text is the default." />
        </div>
      </div>
      <Hairline />
      <div className="px-3 md:px-6">
        <div className="mx-auto grid max-w-[1248px] md:grid-cols-3 md:gap-3">
          {CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 80} className="flex min-w-0 flex-col border-x border-guide px-5 pt-6 pb-8 not-last:border-b md:px-6 md:not-last:border-b-0">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-[7px] bg-[image:var(--ring-secondary)] p-px shadow-button">
                <span className="inline-flex items-center gap-1.5 rounded-chip bg-surface-elevated px-2.5 py-1 text-[14px] leading-5 text-ink">
                  <card.Icon className="size-3.5" />
                  {card.chip}
                </span>
              </span>
              <div aria-hidden="true" className="mt-3"><Snippet card={card} /></div>
              <h3 className="mt-6 text-title text-ink">{card.title}</h3>
              <p className="mt-2 text-body text-ink-muted">{card.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Hairline />
    </section>
  );
}
