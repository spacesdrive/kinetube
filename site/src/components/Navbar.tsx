import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronDown, Menu as MenuIcon, X } from 'lucide-react';

import { cn } from '@/lib/cn';
import { CHANGELOG_URL, DOWNLOAD_URL, GITHUB_URL, ROADMAP_URL } from '@/lib/links';

import { AnnouncementBar } from './AnnouncementBar';
import { Logo } from './brand';
import { Button } from './Button';
import { GitHubIcon } from './marks';
import { MenuColumns } from './MenuColumns';
import { MENUS } from './navLinks';
import { ThemeToggle } from './ThemeToggle';

// peec's nav links: 14px at 80% ink, a soft fill on hover that eases on the spring
const TRIGGER = 'flex min-h-11 items-center gap-1 rounded-button px-3 text-ui text-ink-soft transition-colors duration-[420ms] ease-spring hover:bg-surface-hover hover:text-ink';

const PLAIN_LINKS = [
  { label: 'Changelog', href: CHANGELOG_URL },
  { label: 'Roadmap', href: ROADMAP_URL },
];

// a sticky 36px announcement strip over a 60px bar with a hairline under it
export function Navbar() {
  const location = useLocation();
  const header = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  // moving to another page closes the menu behind it
  const here = location.pathname + location.hash;
  const [lastPath, setLastPath] = useState(here);
  if (here !== lastPath) {
    setLastPath(here);
    setOpen(null);
  }

  const menu = MENUS.find((candidate) => candidate.id === open);
  const close = () => setOpen(null);

  // a menu opened from the keyboard moves focus to its first item, and Escape hands focus back to its button
  const openFromKeyboard = (id: string, button: HTMLButtonElement) => {
    trigger.current = button;
    setOpen(id);
    window.requestAnimationFrame(() => document.querySelector<HTMLElement>('#nav-panel a')?.focus());
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(null);
      trigger.current?.focus();
      trigger.current = null;
    };
    const onDown = (event: globalThis.PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  // hovering opens at once; leaving waits a moment so a pointer cutting a corner into the panel does not shut it
  const hoverOpen = (id: string) => (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const hoverLeave = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || open === 'mobile') return;
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  return (
    <header ref={header} className="sticky top-0 z-50 bg-app">
      <AnnouncementBar />
      <div onPointerLeave={hoverLeave} onPointerEnter={() => window.clearTimeout(closeTimer.current)} className="relative border-b border-guide">
        <nav aria-label="Main" className="mx-auto flex h-[60px] max-w-[1296px] items-center justify-between gap-3 px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-[53px]">
          <Link to="/" aria-label="kinetube home" className="flex min-h-11 shrink-0 items-center justify-self-start">
            <Logo size={26} />
          </Link>

          <ul className="hidden items-center gap-0.5 justify-self-center lg:flex">
            {MENUS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-expanded={open === item.id}
                  aria-controls="nav-panel"
                  onPointerEnter={hoverOpen(item.id)}
                  onClick={(event) => {
                    // detail is 0 when Enter or Space pressed the button rather than a pointer
                    if (event.detail === 0 && open !== item.id) openFromKeyboard(item.id, event.currentTarget);
                    else setOpen((current) => (current === item.id ? null : item.id));
                  }}
                  className={cn(TRIGGER, open === item.id && 'bg-surface-hover text-ink')}
                >
                  {item.label}
                  <ChevronDown aria-hidden="true" className={cn('size-3.5 transition-transform duration-200', open === item.id && 'rotate-180')} />
                </button>
              </li>
            ))}
            {PLAIN_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={TRIGGER}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 justify-self-end">
            <ThemeToggle className="hidden sm:flex" />
            {/* a wrapper hides it on phones, since the button sets its own display */}
            <span className="hidden md:block">
              <Button href={GITHUB_URL} variant="secondary">
                <GitHubIcon className="size-4" />
                GitHub
              </Button>
            </span>
            <Button href={DOWNLOAD_URL}>Download</Button>
            <button
              type="button"
              aria-expanded={open === 'mobile'}
              aria-controls="nav-panel"
              aria-label={open === 'mobile' ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((current) => (current === 'mobile' ? null : 'mobile'))}
              className="-mr-2 grid size-11 place-items-center rounded-button text-ink hover:bg-surface-hover lg:hidden"
            >
              {open === 'mobile' ? <X aria-hidden="true" className="size-5" /> : <MenuIcon aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </nav>

        <div id="nav-panel" inert={!open} className={cn('absolute inset-x-0 top-full', !open && 'pointer-events-none')}>
          {open && (
            <div className="mx-auto max-w-[1296px] px-3 pt-2 md:px-6">
              <div key={open} className="nav-panel-in max-h-[calc(100svh-120px)] overflow-y-auto rounded-card bg-surface-elevated p-4 shadow-float lg:mx-auto lg:max-w-[760px]">
                {open === 'mobile' ? <PhoneMenu onDone={close} /> : menu && <MenuColumns columns={menu.columns} onDone={close} />}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// on a phone the menus stack in one card, with the plain links and the theme below them
function PhoneMenu({ onDone }: { onDone: () => void }) {
  return (
    <div className="space-y-5">
      {MENUS.map((item) => (
        <MenuColumns key={item.id} columns={item.columns} onDone={onDone} isStacked />
      ))}
      <div className="flex flex-col gap-1 border-t border-line pt-4">
        {PLAIN_LINKS.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={TRIGGER}>{link.label}</a>
        ))}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={TRIGGER}>GitHub</a>
        <div className="flex items-center justify-between px-3 pt-2 text-ui text-ink-muted">
          Theme
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
