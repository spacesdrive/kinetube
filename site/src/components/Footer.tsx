import { Link } from 'react-router';

import { CHANGELOG_URL, CONTRIBUTING_URL, DOWNLOAD_URL, GITHUB_URL, ISSUES_URL, LICENSE_URL, opensInNewTab, ROADMAP_URL } from '@/lib/links';

import { Logo } from './brand';
import { GitHubIcon } from './marks';

interface FooterLink {
  label: string;
  href: string;
}

const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'YouTube', href: '/#download' },
      { label: 'Playlists and channels', href: '/#collections' },
      { label: 'Instagram', href: '/#instagram' },
      { label: 'Transcription', href: '/#transcribe' },
      { label: 'Download', href: DOWNLOAD_URL },
    ],
  },
  {
    heading: 'Docs',
    links: [
      { label: 'Install', href: '/docs/install' },
      { label: 'User guide', href: '/docs' },
      { label: 'Where files go', href: '/docs/where-files-go' },
      { label: 'Cross-platform status', href: '/docs/reference/platforms' },
    ],
  },
  {
    heading: 'Project',
    links: [
      { label: 'GitHub', href: GITHUB_URL },
      { label: 'Changelog', href: CHANGELOG_URL },
      { label: 'Roadmap', href: ROADMAP_URL },
      { label: 'Contributing', href: CONTRIBUTING_URL },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'Report a problem', href: ISSUES_URL },
      { label: 'Known limitations', href: '/docs/reference/limitations' },
      { label: 'Keyboard shortcuts', href: '/docs/guides/shortcuts' },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { label: 'MIT License', href: LICENSE_URL },
  { label: 'Privacy', href: '/docs/reference/privacy' },
];

function FooterAnchor({ link, className }: { link: FooterLink; className: string }) {
  if (link.href.startsWith('/')) return <Link to={link.href} className={className}>{link.label}</Link>;
  if (!opensInNewTab(link.href)) return <a href={link.href} className={className}>{link.label}</a>;
  return <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>{link.label}</a>;
}

const LINK = 'inline-flex min-h-11 items-center md:min-h-7 text-[14px] leading-[16.8px] text-on-band-muted transition-colors duration-[420ms] ease-spring hover:text-on-band focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

// peec's dark footer: link columns, a huge faint wordmark behind, and a bottom row with the blurb and the legal links
export function Footer() {
  return (
    <footer className="band relative overflow-hidden bg-band text-on-band">
      <div className="mx-auto max-w-[1296px] px-6 pt-20 md:px-12 md:pt-[96px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-6 md:col-span-1">
            <Logo size={26} isOnDark />
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="kinetube on GitHub" className="grid size-11 place-items-center rounded-button text-on-band-muted transition-colors hover:bg-band-raise hover:text-on-band focus-visible:outline-2 focus-visible:outline-focus">
              <GitHubIcon className="size-[18px]" />
            </a>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="flex flex-col gap-3">
              <p className="font-heading text-[14px] leading-4 font-medium tracking-[-0.2px] text-on-band">{column.heading}</p>
              <ul className="flex flex-col md:gap-1">
                {column.links.map((link) => <li key={link.label}><FooterAnchor link={link} className={LINK} /></li>)}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      {/* the wordmark, drawn as a faint outline; screen readers skip it */}
      <p aria-hidden="true" className="pointer-events-none mt-16 text-center font-logo text-[17vw] leading-[0.8] xl:text-[248px] font-semibold tracking-[-0.02em] text-transparent select-none [-webkit-text-stroke:1px_var(--band-line)] md:mt-12">
        kinetube
      </p>
      <div className="mx-auto max-w-[1296px] px-6 md:px-12">
        <div className="flex flex-col gap-6 border-t border-band-line py-10 md:flex-row md:items-start md:justify-between">
          <p className="max-w-[480px] font-heading text-[14px] leading-[16.8px] font-[420] text-on-band-muted">Save YouTube and Instagram media, then turn it into text. All on your own computer.</p>
          <div className="flex flex-col gap-1 font-heading text-[14px] leading-[16.8px] font-[420] text-on-band-muted">
            <p>&copy; {new Date().getFullYear()} kinetube. Released under the MIT License.</p>
            <ul className="flex flex-wrap gap-x-6">
              {LEGAL.map((link) => <li key={link.label}><FooterAnchor link={link} className={LINK} /></li>)}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
