import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

import { CHANGELOG_URL } from '@/lib/links';

// a new message gets a new id, so a reader who closed the last one sees it
const ANNOUNCEMENT_ID = 'bulk-transcripts-2.1.1';
const STORAGE_KEY = 'kinetube-site-announcement';

function isDismissed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === ANNOUNCEMENT_ID;
  } catch {
    return false;
  }
}

// the black strip above the navbar: a New chip, one line of real news and a close button
export function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(() => !isDismissed());
  if (!isOpen) return null;

  const dismiss = () => {
    setIsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, ANNOUNCEMENT_ID);
    } catch {
      // private windows can refuse storage; the bar still closes for this visit
    }
  };

  return (
    <div className="band relative flex h-9 items-center justify-center bg-band px-12 text-on-band">
      <a href={CHANGELOG_URL} target="_blank" rel="noopener noreferrer" className="group flex min-w-0 items-center gap-2.5 text-[13px] leading-4 font-medium">
        <span className="shrink-0 rounded-[4px] bg-on-band px-1.5 py-px font-heading text-xs leading-4 font-medium text-band">New</span>
        <span className="truncate py-0.5">Bulk downloads can now transcribe every file</span>
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
      </a>
      <button type="button" onClick={dismiss} aria-label="Close the announcement" className="absolute top-1/2 right-0 z-10 grid size-11 -translate-y-1/2 place-items-center text-on-band-muted transition-colors hover:text-on-band sm:right-2">
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
