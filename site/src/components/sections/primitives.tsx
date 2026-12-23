import type { CSSProperties, ElementType, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/cn';
import { opensInNewTab } from '@/lib/links';

// a full-width hairline that fades out beyond the guide lines
export function Hairline({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('hairline', className)} />;
}

export interface ShellProps {
  id?: string;
  labelledBy?: string;
  className?: string;
  // the column inside the guide lines
  innerClassName?: string;
  children: ReactNode;
}

// peec's frame: a 1248px column with faint guide lines at both edges
export function Shell({ id, labelledBy, className, innerClassName, children }: ShellProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('scroll-mt-28 px-3 md:px-6', className)}>
      <div className={cn('mx-auto max-w-[1248px] border-x border-guide', innerClassName)}>{children}</div>
    </section>
  );
}

export interface RevealProps {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}

// settles from 14px down and a 2px blur the first time it scrolls into view
export function Reveal({ as: Tag = 'div', delay = 0, className, children }: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <Tag ref={ref} data-shown={isInView || undefined} className={cn('reveal', className)} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

export interface ArrowLinkProps {
  href: string;
  className?: string;
  // a quieter link, for the foot of a card
  isMuted?: boolean;
  children: ReactNode;
}

// "Label ->": the arrow nudges right on hover
export function ArrowLink({ href, className, isMuted = false, children }: ArrowLinkProps) {
  const classes = cn('group inline-flex min-h-11 items-center gap-1 text-title transition-colors duration-[420ms] ease-spring hover:text-ink', isMuted ? 'text-ink-muted' : 'text-ink-soft', className);
  const content = (
    <>
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
    </>
  );
  if (href.startsWith('/')) return <Link to={href} className={classes}>{content}</Link>;
  if (!opensInNewTab(href)) return <a href={href} className={classes}>{content}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{content}</a>;
}

export interface HeaderRowProps {
  id: string;
  title: ReactNode;
  lead?: string;
  text?: string;
  link?: { label: string; href: string };
  className?: string;
}

// a two-line heading on the left, and on the right a bold lead line over a muted paragraph
export function HeaderRow({ id, title, lead, text, link, className }: HeaderRowProps) {
  return (
    <Reveal className={cn('grid gap-6 px-5 pb-10 md:grid-cols-[minmax(0,1fr)_360px] md:items-end md:gap-12 md:px-6', className)}>
      <h2 id={id} className="text-section max-w-[780px] text-ink">{title}</h2>
      {(lead || text) && (
        <div className="max-w-[360px] md:pb-1">
          {lead && <p className="text-lead text-ink">{lead}</p>}
          {text && <p className={cn('text-body text-ink-muted', lead && 'mt-2')}>{text}</p>}
          {link && <ArrowLink href={link.href} className="mt-3">{link.label}</ArrowLink>}
        </div>
      )}
    </Reveal>
  );
}

export interface StageProps {
  label: string;
  className?: string;
  children: ReactNode;
}

// a 640px stage; the picture inside runs off its bottom edge into the blurred fade
export function Stage({ label, className, children }: StageProps) {
  return (
    <div className={cn('relative h-[420px] overflow-hidden md:h-[640px]', className)}>
      <Reveal className="h-full p-2">
        <div role="img" aria-label={label} className="h-full">
          <div aria-hidden="true" className="h-full">{children}</div>
        </div>
      </Reveal>
      <div className="stage-fade" />
    </div>
  );
}

export interface NoteItem {
  title: string;
  text: string;
  link?: { label: string; href: string };
}

// three notes split by vertical lines, each with a title, a muted line and a link
export function NotesRow({ notes }: { notes: NoteItem[] }) {
  return (
    <>
      <Hairline />
      <div className="px-3 md:px-6">
        <div className="mx-auto grid max-w-[1248px] md:grid-cols-3 md:gap-3">
          {notes.map((note, index) => (
            <Reveal key={note.title} delay={index * 80} className="flex flex-col border-x border-guide px-5 py-8 not-last:border-b md:px-6 md:not-last:border-b-0">
              <h3 className="text-base text-ink">{note.title}</h3>
              <p className="mt-2 text-body text-ink-muted">{note.text}</p>
              {note.link && <ArrowLink href={note.link.href} className="mt-3">{note.link.label}</ArrowLink>}
            </Reveal>
          ))}
        </div>
      </div>
      <Hairline />
    </>
  );
}
