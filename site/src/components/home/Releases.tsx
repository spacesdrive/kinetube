import { ArrowLink, Hairline, HeaderRow, Reveal } from '@/components/sections/primitives';
import { CHANGELOG_URL, GITHUB_URL } from '@/lib/links';

interface Release {
  version: string;
  date: string;
  dateTime: string;
  summary: string;
}

// peec quotes customers here; kinetube has no quotes to show, so this is what each recent release changed, from CHANGELOG.md
const RELEASES: Release[] = [
  { version: '2.1.3', date: '3 Nov 2026', dateTime: '2026-11-03', summary: 'kinetube starts even when another program, such as a dev server, already uses port 3001.' },
  { version: '2.1.2', date: '27 Oct 2026', dateTime: '2026-10-27', summary: "Transcribing an Instagram download works again. The app now takes the merged file's name from yt-dlp itself." },
  { version: '2.1.1', date: '27 Oct 2026', dateTime: '2026-10-27', summary: 'Transcribe after download works in bulk downloads, and the progress window shows each transcript as it is made.' },
  { version: '2.1.0', date: '18 Oct 2026', dateTime: '2026-10-18', summary: 'This website and its docs, transcripts in seven formats, and Download buttons that fetch the installer directly.' },
  { version: '2.0.0', date: '17 Oct 2026', dateTime: '2026-10-17', summary: 'Playlists and channel tabs, a redesigned interface in light and dark, and a command palette on Ctrl K.' },
  { version: '1.6.0', date: '27 Jul 2026', dateTime: '2026-07-27', summary: 'Settings shows the installed yt-dlp version and updates it in place when a newer release is out.' },
];

// peec's testimonial grid, rewritten as the release history
export function Releases() {
  return (
    <section id="releases" aria-labelledby="releases-heading" className="scroll-mt-24">
      <div className="px-3 md:px-6">
        <div className="mx-auto max-w-[1248px] border-x border-guide pt-24 md:pt-[200px]">
          <HeaderRow id="releases-heading" title={<>What changed in<br />recent releases</>} link={{ label: 'Full changelog', href: CHANGELOG_URL }} text="kinetube is made in the open. Every release lists what it fixed and what it added." />
        </div>
      </div>
      <Hairline />
      <div className="px-3 md:px-6">
        <ul className="mx-auto grid max-w-[1248px] md:grid-cols-3 md:gap-x-3">
          {RELEASES.map((release, index) => (
            <Reveal as="li" key={release.version} delay={(index % 3) * 80} className="flex min-h-[260px] flex-col border-x border-b border-guide px-5 pt-8 pb-6 md:px-6">
              <h3 className="font-heading text-[22px] leading-7 font-[520] tracking-[-0.66px] text-ink">Version {release.version}</h3>
              <p className="mt-6 text-body text-ink-soft">{release.summary}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                <time dateTime={release.dateTime} className="text-ui text-ink-muted">{release.date}</time>
                <ArrowLink href={`${GITHUB_URL}/releases/tag/v${release.version}`} isMuted>Release notes<span className="sr-only"> for version {release.version}</span></ArrowLink>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
