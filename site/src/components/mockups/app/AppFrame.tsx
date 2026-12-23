import type { ComponentType, ReactNode } from 'react';
import { AudioLines, ChevronRight, Layers, Monitor, PanelLeft, Search, Settings } from 'lucide-react';

import { Logo } from '@/components/brand';
import { InstagramIcon, YouTubeIcon } from '@/components/marks';
import { cn } from '@/lib/cn';

import { DEMO } from '../demo';
import { Kbd } from './kit';

export type AppPage = 'youtube' | 'instagram' | 'batch' | 'transcribe' | 'settings';

interface NavItem {
  page: AppPage;
  label: string;
  Icon: ComponentType<{ className?: string }>;
}

// the app's real sidebar (frontend/src/components/shell/AppSidebar.tsx): two groups, then Theme and Settings at the foot
const GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: 'Download',
    items: [
      { page: 'youtube', label: 'YouTube', Icon: YouTubeIcon },
      { page: 'instagram', label: 'Instagram', Icon: InstagramIcon },
      { page: 'batch', label: 'Batch download', Icon: Layers },
    ],
  },
  { label: 'Tools', items: [{ page: 'transcribe', label: 'Transcribe', Icon: AudioLines }] },
];

function Item({ item, page }: { item: NavItem; page: AppPage }) {
  const isActive = item.page === page;
  return (
    <span className={cn('flex h-8 items-center gap-2.5 rounded-[7px] px-2.5 text-[13px]', isActive ? 'bg-surface-selected font-medium text-ink' : 'text-ink-soft')}>
      <item.Icon className="size-4 shrink-0" />
      <span className="truncate leading-5">{item.label}</span>
    </span>
  );
}

export interface AppFrameProps {
  page: AppPage;
  crumbs: string[];
  actions?: ReactNode;
  // the Instagram and Batch pages list the saved Instagram accounts under the groups
  hasAccounts?: boolean;
  className?: string;
  children: ReactNode;
}

export function AppFrame({ page, crumbs, actions, hasAccounts = false, className, children }: AppFrameProps) {
  const [title, ...rest] = crumbs;
  return (
    <div className={cn('flex h-full overflow-hidden rounded-card border border-line bg-surface-elevated text-ink shadow-window', className)}>
      <aside className="hidden w-[212px] shrink-0 flex-col border-r border-line bg-surface-sunken md:flex">
        <div className="flex h-12 items-center px-4">
          <Logo size={20} />
        </div>
        <div className="flex flex-col gap-3 px-2 pt-2">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-2.5 pb-1 text-[11.5px] leading-4 font-medium text-ink-muted">{group.label}</p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => <Item key={item.page} item={item} page={page} />)}
              </div>
            </div>
          ))}
          {hasAccounts && (
            <div>
              <p className="px-2.5 pb-1 text-[11.5px] leading-4 font-medium text-ink-muted">Instagram accounts</p>
              {[DEMO.instagram, DEMO.secondInstagram].map((account, index) => (
                <span key={account} className="flex h-8 items-center gap-2.5 px-2.5 text-[13px] text-ink-soft">
                  <span className={cn('grid size-5 place-items-center rounded-full text-[10px] font-semibold', index === 0 ? 'bg-accent text-on-accent' : 'bg-surface text-ink-soft ring-1 ring-line')}>a</span>
                  <span className="truncate leading-5">{account}</span>
                  {index === 0 && <span className="ml-auto size-1.5 rounded-full bg-success" />}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="mt-auto flex flex-col gap-0.5 px-2 pb-3">
          <Item item={{ page: 'settings', label: 'Theme', Icon: Monitor }} page={page === 'settings' ? 'youtube' : page} />
          <Item item={{ page: 'settings', label: 'Settings', Icon: Settings }} page={page} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4">
          <PanelLeft className="size-4 shrink-0 text-ink-muted" />
          <span className="flex min-w-0 items-center gap-1.5 text-[13px]">
            <span className={rest.length ? 'text-ink-muted' : 'font-medium text-ink'}>{title}</span>
            {rest.map((crumb) => (
              <span key={crumb} className="flex min-w-0 items-center gap-1.5">
                <ChevronRight className="size-3.5 shrink-0 text-ink-faint" />
                <span className="truncate leading-5 font-medium text-ink">{crumb}</span>
              </span>
            ))}
          </span>
          <span className="mx-auto hidden h-8 w-full max-w-[260px] items-center gap-2 rounded-[7px] px-2.5 text-[12.5px] text-ink-muted ring-1 ring-line-strong lg:flex">
            <Search className="size-3.5" />
            <span className="flex-1 leading-5">Search or paste a link</span>
            <span className="flex gap-1"><Kbd>Ctrl</Kbd><Kbd>K</Kbd></span>
          </span>
          <span className="ml-auto flex items-center gap-2 lg:ml-0">{actions}</span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
