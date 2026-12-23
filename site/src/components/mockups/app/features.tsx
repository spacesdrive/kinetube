import type { ReactNode } from 'react';
import { Check, FolderOpen, Pause, RotateCw, Search, X } from 'lucide-react';

import { InstagramIcon } from '@/components/marks';
import { cn } from '@/lib/cn';

import { DEMO, QUEUE, TRANSCRIPT, UNFINISHED } from '../demo';
import { NASA_VIDEOS, SHORT_THUMBNAIL, thumbnailOf, VIDEO } from '../sample';
import { Card, Checkbox, Chip, FakeButton, Progress, Radio, Switch, Thumb } from './kit';

// the two panes each feature section shows; every number comes from the one demo account in demo.ts

function Row({ label, value, className }: { label: string; value: ReactNode; className?: string }) {
  return (
    <div className={cn('grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3 py-2 text-[13px]', className)}>
      <span className="leading-5 text-ink-muted">{label}</span>
      <span className="min-w-0 leading-5 text-ink">{value}</span>
    </div>
  );
}

// 01: a download running, with the session's Download options beside it
export function DownloadPanes() {
  return (
    <div className="grid h-full gap-3 grid-cols-[minmax(0,1fr)_400px]">
      <Card title="Now downloading" description={VIDEO.title} action={<Chip tone="info">Step 1 of 2</Chip>} bodyClassName="flex flex-col gap-5 p-5">
        <div className="flex gap-4">
          <Thumb src={VIDEO.thumbnail} className="aspect-video w-[220px]" length={VIDEO.length} />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] text-ink-muted">Video and audio, 1080p Full HD</p>
            <p className="mt-1 text-stat text-[40px] leading-[44px] tracking-[-1.2px] text-ink">64%</p>
            <Progress value={64} className="mt-3" isDrawn />
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-ink-muted">
              <span>26.4 of 41.2 MB</span>
              <span>3.1 MB/s</span>
              <span>About 5 seconds left</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          {[
            { label: 'Read the video details', state: 'done' },
            { label: 'Download video and audio', state: 'active' },
            { label: 'Merged with FFmpeg', state: 'next' },
            { label: 'Transcribe with Whisper', state: 'next' },
          ].map((step) => (
            <span key={step.label} className={cn('flex items-center gap-2.5 text-[13px]', step.state === 'next' ? 'text-ink-muted' : 'text-ink')}>
              <span className={cn('grid size-4 place-items-center rounded-full', step.state === 'done' ? 'bg-success text-on-accent' : step.state === 'active' ? 'ring-2 ring-info' : 'ring-1 ring-line-strong')}>
                {step.state === 'done' && <Check className="size-2.5" strokeWidth={3} />}
              </span>
              {step.label}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <FakeButton variant="outline"><Pause className="size-3.5" />Pause</FakeButton>
          <FakeButton variant="outline">Cancel</FakeButton>
        </div>
      </Card>
      <Card title="Download options" description="For this session only" bodyClassName="px-4 py-2 divide-y divide-line">
        <Row label="Download folder" value={<span className="flex items-center gap-1.5"><FolderOpen className="size-3.5 shrink-0 text-ink-muted" /><span className="truncate">{DEMO.folder}</span></span>} />
        <Row label="Prefix" value={<span className="font-mono text-[12px]">{DEMO.prefix}</span>} />
        <Row label="Suffix" value={<span className="text-ink-muted">None</span>} />
        <Row label="Number the files" value={<Switch isOn={false} />} />
        <Row label="File name" value={<span className="block truncate font-mono text-[12px]">{DEMO.prefix}{VIDEO.title}.mp4</span>} />
        <Row label="Transcript" value={<span className="flex gap-1.5"><Chip tone="violet">TXT</Chip><Chip tone="violet">SRT</Chip><Chip tone="violet">VTT</Chip></span>} />
      </Card>
    </div>
  );
}

const TABS = ['Videos', 'Shorts', 'Live', 'Playlists'];
const PICKED = new Set([0, 4, 5, 6]);

// 02: a channel's Videos tab with four picked, and the Bulk download panel
export function CollectionPanes() {
  return (
    <div className="grid h-full gap-3 grid-cols-[minmax(0,1fr)_340px]">
      <Card bodyClassName="flex flex-col">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="grid size-9 place-items-center rounded-full bg-accent text-[11px] font-semibold text-on-accent">NASA</span>
          <div className="min-w-0">
            <p className="text-title text-[14px] leading-5 text-ink">NASA</p>
            <p className="text-[12px] text-ink-muted">Channel · {NASA_VIDEOS.length} videos</p>
          </div>
          <div className="ml-auto flex rounded-[8px] bg-surface p-0.5 text-[12.5px]">
            {TABS.map((tab, index) => <span key={tab} className={cn('rounded-[6px] px-2.5 py-1', index === 0 ? 'bg-surface-elevated font-medium text-ink shadow-card' : 'text-ink-muted')}>{tab}</span>)}
          </div>
        </div>
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="flex h-8 w-[220px] items-center gap-2 rounded-[7px] px-2.5 text-[12.5px] text-ink-muted ring-1 ring-line-strong"><Search className="size-3.5" />Search the videos</span>
          <Chip>All {NASA_VIDEOS.length}</Chip>
          <Chip tone="violet">Selected 4</Chip>
        </div>
        <div className="divide-y divide-line">
          {NASA_VIDEOS.slice(0, 8).map((video, index) => (
            <div key={video.id} className={cn('flex items-center gap-3 px-4 py-2.5', PICKED.has(index) && 'bg-surface-sunken')}>
              <Checkbox isChecked={PICKED.has(index)} />
              <Thumb src={thumbnailOf(video.id)} className="aspect-video w-[76px]" />
              <p className="min-w-0 flex-1 truncate text-[13px] leading-5 text-ink">{video.title}</p>
              <span className="w-12 text-right font-mono text-[12px] text-ink-muted">{video.length}</span>
              <span className="hidden w-20 text-right text-[12px] text-ink-muted lg:block">{video.views.replace(' views', '')}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Bulk download" description="4 videos from NASA" bodyClassName="flex flex-col gap-4 p-4">
        <div className="flex flex-col gap-0.5">
          {['Best available', '1080p Full HD', '720p HD', '480p SD'].map((quality) => (
            <span key={quality} className={cn('flex h-8 items-center gap-2.5 rounded-[7px] px-2 text-[13px]', quality === '1080p Full HD' ? 'bg-surface-selected text-ink' : 'text-ink-soft')}>
              <Radio isChecked={quality === '1080p Full HD'} />
              {quality}
            </span>
          ))}
        </div>
        <span className="flex items-center justify-between text-[12.5px] text-ink-soft">Transcribe after download<Switch isOn /></span>
        <div className="flex flex-col gap-2 rounded-[8px] bg-surface-sunken p-3 ring-1 ring-line">
          {[0, 4, 5, 6].map((index) => (
            <span key={index} className="flex items-center gap-2 text-[12px] text-ink-soft">
              <Check className="size-3 shrink-0 text-success-text" />
              <span className="truncate">{NASA_VIDEOS[index]?.title}</span>
            </span>
          ))}
        </div>
        <FakeButton className="mt-auto w-full">Download 4 videos</FakeButton>
      </Card>
    </div>
  );
}

// 02: an Instagram profile with posts picked, and the saved accounts
export function InstagramPanes() {
  const posts = [...NASA_VIDEOS.slice(0, 7).map((video) => thumbnailOf(video.id)), SHORT_THUMBNAIL];
  return (
    <div className="grid h-full gap-3 grid-cols-[minmax(0,1fr)_340px]">
      <Card bodyClassName="flex flex-col">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="grid size-9 place-items-center rounded-full bg-surface ring-1 ring-line"><InstagramIcon className="size-4 text-brand-instagram" /></span>
          <div>
            <p className="text-title text-[14px] leading-5 text-ink">@nasa</p>
            <p className="text-[12px] text-ink-muted">48 posts loaded · up to 500</p>
          </div>
          <span className="ml-auto flex h-8 w-[200px] items-center gap-2 rounded-[7px] px-2.5 text-[12.5px] text-ink-muted ring-1 ring-line-strong"><Search className="size-3.5" />Search the posts</span>
        </div>
        <div className="grid grid-cols-4 gap-2 p-3">
          {posts.map((src, index) => (
            <span key={src} className="relative">
              <Thumb src={src} className={cn('aspect-square w-full', [1, 2, 5].includes(index) && 'ring-2 ring-accent ring-offset-2 ring-offset-surface-elevated')} />
              <span className="absolute top-1.5 left-1.5"><Checkbox isChecked={[1, 2, 5].includes(index)} /></span>
              <span className="absolute bottom-1.5 left-1.5"><Chip className="bg-surface-elevated">{index === 7 ? 'Reel' : index % 3 === 0 ? 'Post' : 'Reel'}</Chip></span>
            </span>
          ))}
        </div>
      </Card>
      <div className="flex min-w-0 flex-col gap-3">
        <Card title="Instagram accounts" description="Kept on this computer" bodyClassName="divide-y divide-line">
          {[DEMO.instagram, DEMO.secondInstagram].map((account, index) => (
            <div key={account} className="flex items-center gap-3 px-4 py-3">
              <span className={cn('grid size-7 place-items-center rounded-full text-[11px] font-semibold', index === 0 ? 'bg-accent text-on-accent' : 'bg-surface text-ink-soft ring-1 ring-line')}>a</span>
              <span className="min-w-0 flex-1 truncate text-[13px] text-ink">@{account}</span>
              {index === 0 ? <Chip tone="success">In use</Chip> : <span className="text-[12px] text-ink-muted">Switch</span>}
            </div>
          ))}
        </Card>
        <Card title="Two-factor login" description="Enter the code Instagram sent to your phone or email." bodyClassName="p-4">
          <div className="flex gap-1.5">
            {['4', '8', '1', '9', '0', ''].map((digit, index) => (
              <span key={index} className={cn('grid h-9 flex-1 place-items-center rounded-[7px] font-mono text-[14px] text-ink ring-1', digit ? 'ring-line-strong' : 'ring-2 ring-accent')}>{digit}</span>
            ))}
          </div>
          <FakeButton className="mt-3 w-full">Verify</FakeButton>
        </Card>
      </div>
    </div>
  );
}

// 03: the demo person's own recording, transcribed, with what was saved beside it
export function TranscriptPanes() {
  const marks = [0, 14, 31, 50, 64, 81];
  return (
    <div className="grid h-full gap-3 grid-cols-[minmax(0,1fr)_360px]">
      <Card title={DEMO.recording} description={`${DEMO.recordingLength} · ${DEMO.language}`} action={<FakeButton variant="outline">Copy</FakeButton>} bodyClassName="flex flex-col">
        <div className="relative mx-4 mt-4 h-14 rounded-[8px] bg-surface-sunken ring-1 ring-line">
          <svg viewBox="0 0 400 56" preserveAspectRatio="none" className="loop absolute inset-0 size-full animate-[draw-in_1.8s_var(--ease-out-expo)_both] text-ink-faint">
            {Array.from({ length: 100 }, (_, index) => {
              const height = 6 + Math.abs(Math.sin(index * 0.7) * 18 + Math.sin(index * 0.23) * 12);
              return <rect key={index} x={index * 4 + 1} y={28 - height / 2} width="2" height={height} rx="1" fill="currentColor" />;
            })}
          </svg>
          {marks.map((left, index) => (
            <span key={left} className={cn('absolute top-0 bottom-0 w-px', index === 2 ? 'bg-accent' : 'bg-line-strong')} style={{ left: `${left}%` }}>
              <span className={cn('absolute -top-1 -left-1 size-2 rounded-full', index === 2 ? 'bg-accent' : 'bg-ink-faint')} />
            </span>
          ))}
        </div>
        <div className="flex flex-col px-4 py-3">
          {TRANSCRIPT.map((line, index) => (
            <p key={line.start} className={cn('grid grid-cols-[72px_minmax(0,1fr)] gap-3 rounded-[6px] px-2 py-2 text-[13.5px] leading-5', index === 2 ? 'bg-surface-selected text-ink' : 'text-ink-soft')}>
              <span className="font-mono text-[12px] leading-5 text-ink-muted">{line.start}</span>
              <span>{line.text}</span>
            </p>
          ))}
        </div>
      </Card>
      <Card title="Saved beside the file" description={DEMO.folder} bodyClassName="px-4 py-2 divide-y divide-line">
        <Row label="Model" value={DEMO.model} />
        <Row label="Language" value={`${DEMO.language}, detected`} />
        <Row label="Runs on" value="This computer" />
        {['interview-take-2.txt', 'interview-take-2.srt', 'interview-take-2.vtt'].map((file, index) => (
          <Row key={file} label={index === 0 ? 'Files' : ''} value={<span className="flex items-center justify-between gap-2"><span className="truncate font-mono text-[12px]">{file}</span><Check className="size-3.5 shrink-0 text-success-text" /></span>} />
        ))}
      </Card>
    </div>
  );
}

const QUEUE_STATE = {
  done: { label: 'Saved', tone: 'success' },
  transcribing: { label: 'Transcribing', tone: 'violet' },
  downloading: { label: 'Downloading', tone: 'info' },
  waiting: { label: 'Waiting', tone: 'neutral' },
} as const;

// 04: unfinished downloads to resume, a bulk download running, and the saved download defaults
export function KeepPanes() {
  return (
    <div className="grid h-full gap-3 grid-cols-[minmax(0,1fr)_380px]">
      <div className="flex min-w-0 flex-col gap-3">
        <Card title={`Resume ${UNFINISHED.length} unfinished downloads?`} description="These stopped before they finished. yt-dlp picks up where it left off." bodyClassName="divide-y divide-line">
          {UNFINISHED.map((item) => (
            <div key={item.title} className="flex items-center gap-3 px-4 py-2.5">
              <p className="min-w-0 flex-1 truncate text-[13px] leading-5 text-ink">{item.title}</p>
              <Chip tone={item.state === 'Paused' ? 'warning' : 'neutral'}>{item.state}</Chip>
              <FakeButton variant="outline"><RotateCw className="size-3.5" />Resume</FakeButton>
              <X className="size-3.5 shrink-0 text-ink-muted" />
            </div>
          ))}
        </Card>
        <Card title="Download progress" description={`${QUEUE.length} videos from NASA`} bodyClassName="divide-y divide-line">
          {QUEUE.map((item) => {
            const state = QUEUE_STATE[item.state];
            return (
              <div key={item.title} className="flex items-center gap-3 px-4 py-3">
                <Thumb src={item.thumbnail} className="aspect-video w-[80px]" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] leading-5 text-ink">{item.title}</p>
                  <div className="mt-1.5 flex items-center gap-3">
                    <Progress value={item.progress} className="max-w-[240px] flex-1" />
                    <span className="w-9 text-right font-mono text-[11.5px] text-ink-muted">{item.progress}%</span>
                  </div>
                </div>
                <Chip tone={state.tone}>{state.label}</Chip>
              </div>
            );
          })}
        </Card>
      </div>
      <Card title="Download defaults" description="Settings" bodyClassName="px-4 py-2 divide-y divide-line">
        <Row label="Default quality" value="1080p Full HD" />
        <Row label="Download folder" value={<span className="block truncate">{DEMO.folder}</span>} />
        <Row label="Prefix" value={<span className="font-mono text-[12px]">{DEMO.prefix}</span>} />
        <Row label="Custom file name" value={<span className="font-mono text-[12px]">%(title)s</span>} />
        <Row label="Default model" value={DEMO.model} />
        <Row label="Language" value="Detect automatically" />
        <Row label="yt-dlp" value={<span className="flex items-center justify-between gap-2">Up to date<Chip tone="success">Latest</Chip></span>} />
      </Card>
    </div>
  );
}
