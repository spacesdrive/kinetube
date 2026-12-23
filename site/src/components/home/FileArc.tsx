import type { CSSProperties } from 'react';

import { ArrowLink, Reveal } from '@/components/sections/primitives';

// what kinetube writes (MP4 and MP3 from yt-dlp, seven transcript files) and the recordings it can transcribe
const FILES = ['WAV', 'M4A', 'OGG', 'TXT', 'SRT', 'VTT', 'MP4', 'MP3', 'LRC', 'CSV', 'TSV', 'JSON', 'FLAC'];
const FEATURED = 'MP4';

// tiles sit on an arc: x along the width, y rising to the top in the middle, as on peec
function arcPosition(index: number, count: number): CSSProperties {
  const angle = Math.PI - (Math.PI * index) / (count - 1);
  return {
    left: `${50 + 46 * Math.cos(angle)}%`,
    top: `${300 - 220 * Math.sin(angle)}px`,
    animationDelay: `${-index * 0.7}s`,
  };
}

// peec's connectors arc, rewritten: the file types kinetube saves and reads, floating over the heading
export function FileArc() {
  return (
    <section id="files" aria-labelledby="files-heading" className="scroll-mt-24 px-3 md:px-6">
      <div className="relative mx-auto h-[600px] max-w-[1248px] overflow-hidden border-x border-guide md:h-[720px]">
        <ul aria-hidden="true" className="absolute inset-x-0 top-0 h-[360px] max-md:scale-[0.62] max-md:origin-top">
          {FILES.map((file, index) => (
            <li key={file} className="loop absolute flex -translate-x-1/2 animate-[float_6s_ease-in-out_infinite] flex-col items-center gap-2" style={arcPosition(index, FILES.length)}>
              <span className={file === FEATURED ? 'grid size-14 place-items-center rounded-[14px] bg-surface-elevated shadow-float' : 'grid size-12 place-items-center rounded-[12px] bg-surface-elevated shadow-card'}>
                <span className="font-heading text-[12px] leading-none font-semibold tracking-[-0.2px] text-ink">{file}</span>
              </span>
              {file === FEATURED && <span className="text-title text-ink-soft">Video</span>}
            </li>
          ))}
        </ul>
        <Reveal className="absolute inset-x-0 top-[250px] flex flex-col items-center px-5 text-center md:top-[340px]">
          <h2 id="files-heading" className="text-section max-w-[460px] text-ink md:leading-[55.2px]">Plain files that open anywhere</h2>
          <p className="mt-6 max-w-[540px] text-body text-ink-muted">
            Video is saved as MP4, sound as MP3 and transcripts in seven plain formats. kinetube also transcribes the WAV, M4A, OGG, FLAC and WEBM files you already have.
          </p>
          <ArrowLink href="/docs/where-files-go" className="mt-4">Where files go</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
