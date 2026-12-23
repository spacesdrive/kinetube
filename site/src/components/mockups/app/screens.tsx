import { Download, FileAudio, FolderOpen, Upload } from 'lucide-react';

import { cn } from '@/lib/cn';

import { DEMO, QUEUE } from '../demo';
import { AUDIO_FORMATS, NASA_VIDEOS, VIDEO, VIDEO_QUALITIES } from '../sample';
import { AppFrame } from './AppFrame';
import { Card, Chip, FakeButton, Progress, Radio, Switch, Thumb } from './kit';

// the video beside its Download panel, as the app's VideoView lays them out
export function VideoPreviewCard({ className }: { className?: string }) {
  return (
    <Card className={className} bodyClassName="p-4">
      <Thumb src={VIDEO.thumbnail} className="aspect-video w-full rounded-[8px]" length={VIDEO.length} />
      <p className="mt-3 text-title text-[17px] leading-6 text-ink">{VIDEO.title}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] leading-[18px] text-ink-muted">
        <span className="font-medium text-ink">{VIDEO.channel}</span>
        <span aria-hidden="true">·</span>
        <span>{VIDEO.views}</span>
        <span aria-hidden="true">·</span>
        <span>{VIDEO.date}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Chip>Video</Chip>
        <Chip tone="info">Up to 2160p</Chip>
        <Chip>{AUDIO_FORMATS.length} audio tracks</Chip>
      </div>
    </Card>
  );
}

export function DownloadPanelCard({ className, selected = '1080p Full HD' }: { className?: string; selected?: string }) {
  return (
    <Card title="Download" description="Up to 2160p on YouTube" className={className} bodyClassName="flex flex-col">
      <div className="px-4 pt-3">
        <div className="grid grid-cols-2 rounded-[8px] bg-surface p-0.5 text-[12.5px]">
          <span className="rounded-[6px] bg-surface-elevated py-1 text-center font-medium text-ink shadow-card">Video and audio</span>
          <span className="py-1 text-center text-ink-muted">Audio only</span>
        </div>
      </div>
      <div className="flex flex-col gap-0.5 px-2.5 py-2">
        {VIDEO_QUALITIES.map((quality) => (
          <span key={quality} className={cn('flex h-8 items-center gap-2.5 rounded-[7px] px-2 text-[13px]', quality === selected ? 'bg-surface-selected text-ink' : 'text-ink-soft')}>
            <Radio isChecked={quality === selected} />
            <span className="leading-5">{quality}</span>
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-2.5 border-t border-line px-4 py-3">
        <span className="flex items-center justify-between text-[12.5px] text-ink-soft">
          Transcribe after download
          <Switch isOn />
        </span>
        <span className="flex items-center gap-2 text-[12px] text-ink-muted">
          <FolderOpen className="size-3.5 shrink-0" />
          <span className="truncate leading-5">{DEMO.folder}</span>
        </span>
        <FakeButton className="w-full">
          <Download className="size-3.5" />
          Download
        </FakeButton>
      </div>
    </Card>
  );
}

export function YouTubeScreen() {
  return (
    <AppFrame page="youtube" crumbs={['YouTube', VIDEO.title]}>
      <div className="grid h-full gap-4 bg-app p-5 md:grid-cols-[minmax(0,1fr)_300px]">
        <VideoPreviewCard className="self-start" />
        <DownloadPanelCard className="self-start" />
      </div>
    </AppFrame>
  );
}

const TRANSCRIBE_QUEUE = [
  { name: DEMO.recording, detail: `${DEMO.recordingLength} · ${DEMO.language}`, state: 'Done', tone: 'success', progress: 100 },
  { name: `${VIDEO.title}.mp4`, detail: `${VIDEO.length} · Detect automatically`, state: 'Transcribing', tone: 'info', progress: 58 },
  { name: `${NASA_VIDEOS[3]?.title ?? ''}.mp4`, detail: `${NASA_VIDEOS[3]?.length ?? ''} · Detect automatically`, state: 'Waiting', tone: 'neutral', progress: 0 },
] as const;

const FORMATS = ['TXT', 'SRT', 'VTT', 'LRC', 'CSV', 'TSV', 'JSON'];
const FORMATS_ON = new Set(['TXT', 'SRT', 'VTT']);

export function TranscribeSettingsCard({ className }: { className?: string }) {
  return (
    <Card title="Transcription" description="whisper.cpp, on this computer" className={className} bodyClassName="flex flex-col gap-4 p-4">
      <div>
        <p className="text-[12px] font-medium text-ink-muted">Model</p>
        <div className="mt-1.5 flex flex-col gap-0.5">
          {['Tiny (~75 MB)', 'Base (~142 MB)', 'Small (~466 MB)', 'Medium (~1.5 GB)', 'Large (~2.9 GB)'].map((model) => (
            <span key={model} className={cn('flex h-8 items-center gap-2.5 rounded-[7px] px-2 text-[13px]', model === DEMO.model ? 'bg-surface-selected text-ink' : 'text-ink-soft')}>
              <Radio isChecked={model === DEMO.model} />
              <span className="leading-5">{model}</span>
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[12px] font-medium text-ink-muted">Language</p>
        <span className="mt-1.5 flex h-8 items-center rounded-[7px] px-2.5 text-[13px] text-ink ring-1 ring-line-strong">Detect automatically</span>
      </div>
      <div>
        <p className="text-[12px] font-medium text-ink-muted">Transcript files</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {FORMATS.map((format) => <Chip key={format} tone={FORMATS_ON.has(format) ? 'violet' : 'neutral'}>{format}</Chip>)}
        </div>
      </div>
    </Card>
  );
}

export function TranscribeScreen() {
  return (
    <AppFrame page="transcribe" crumbs={['Transcribe']} actions={<FakeButton variant="outline">Save all</FakeButton>}>
      <div className="grid h-full gap-4 bg-app p-5 md:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid place-items-center gap-2 rounded-card border border-dashed border-line-strong bg-surface-elevated px-6 py-8 text-center">
            <span className="grid size-10 place-items-center rounded-full bg-surface"><Upload className="size-4 text-ink-soft" /></span>
            <p className="text-title text-[14px] text-ink">Drop files here, or select to browse</p>
            <p className="text-[12.5px] text-ink-muted">MP3, MP4, WAV, M4A, OGG, FLAC, WEBM and more. Several files at once are fine.</p>
          </div>
          <Card title="Queue" description="3 files" bodyClassName="divide-y divide-line">
            {TRANSCRIBE_QUEUE.map((item) => (
              <div key={item.name} className="flex items-center gap-3 px-4 py-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-[7px] bg-surface"><FileAudio className="size-4 text-ink-soft" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] leading-5 font-medium text-ink">{item.name}</p>
                  <p className="text-[12px] leading-[18px] text-ink-muted">{item.detail}</p>
                  {item.state === 'Transcribing' && <Progress value={item.progress} className="mt-1.5 max-w-[260px]" />}
                </div>
                <Chip tone={item.tone}>{item.state === 'Transcribing' ? `Transcribing ${item.progress}%` : item.state}</Chip>
              </div>
            ))}
          </Card>
        </div>
        <TranscribeSettingsCard className="self-start" />
      </div>
    </AppFrame>
  );
}

const BATCH_LINKS = [VIDEO.url, `https://www.youtube.com/watch?v=${NASA_VIDEOS[4]?.id ?? ''}`, `https://www.youtube.com/watch?v=${NASA_VIDEOS[5]?.id ?? ''}`, `https://www.youtube.com/shorts/${NASA_VIDEOS[2]?.id ?? ''}`];

const STATE_CHIP = {
  done: { label: 'Saved', tone: 'success' },
  transcribing: { label: 'Transcribing', tone: 'violet' },
  downloading: { label: 'Downloading', tone: 'info' },
  waiting: { label: 'Waiting', tone: 'neutral' },
} as const;

export function BatchScreen() {
  return (
    <AppFrame page="batch" crumbs={['Batch download']} hasAccounts>
      <div className="grid h-full gap-4 bg-app p-5 md:grid-cols-[300px_minmax(0,1fr)]">
        <Card title="Links to download" description="One link per line" className="self-start" bodyClassName="p-4">
          <div className="rounded-[8px] bg-surface-sunken p-3 font-mono text-[11.5px] leading-[20px] text-ink-soft ring-1 ring-line">
            {BATCH_LINKS.map((link) => <p key={link} className="truncate">{link}</p>)}
          </div>
          <FakeButton className="mt-3 w-full">Read the links</FakeButton>
        </Card>
        <Card title="4 items" description={`Saving to ${DEMO.folder}`} action={<FakeButton>Bulk download</FakeButton>} bodyClassName="divide-y divide-line">
          {QUEUE.slice(0, 4).map((item) => {
            const chip = STATE_CHIP[item.state];
            return (
              <div key={item.title} className="flex items-center gap-3 px-4 py-3">
                <Thumb src={item.thumbnail} className="aspect-video w-[88px]" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] leading-5 font-medium text-ink">{item.title}</p>
                  <p className="text-[12px] leading-[18px] text-ink-muted">{item.quality} · {item.size}</p>
                  {item.progress > 0 && item.progress < 100 && <Progress value={item.progress} className="mt-1.5 max-w-[320px]" />}
                </div>
                <Chip tone={chip.tone}>{chip.label}</Chip>
              </div>
            );
          })}
        </Card>
      </div>
    </AppFrame>
  );
}

