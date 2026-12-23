import { NASA_VIDEOS, thumbnailOf, VIDEO } from './sample';

// the one made-up person every picture shows, so folders, accounts and counts agree from one picture to the next;
// the videos are NASA's public ones (sample.ts), and the recordings are this person's own
export const DEMO = {
  folder: 'C:\\Users\\alex\\Videos\\kinetube',
  instagram: 'alex.frames',
  secondInstagram: 'alex.studio',
  recording: 'interview-take-2.m4a',
  recordingLength: '4:12',
  model: 'Base (~142 MB)',
  language: 'English',
  prefix: 'nasa-',
};

export interface QueueItem {
  title: string;
  thumbnail: string;
  quality: string;
  size: string;
  // the states a bulk download really shows (frontend bulkDownloadState.ts): a batch cannot be paused
  state: 'done' | 'transcribing' | 'downloading' | 'waiting';
  progress: number;
}

// the bulk download that the batch page and the progress card both show
export const QUEUE: QueueItem[] = [
  { title: VIDEO.title, thumbnail: VIDEO.thumbnail, quality: '1080p', size: '41.2 MB', state: 'done', progress: 100 },
  { title: NASA_VIDEOS[4]?.title ?? '', thumbnail: thumbnailOf(NASA_VIDEOS[4]?.id ?? ''), quality: '1080p', size: '88.6 MB', state: 'transcribing', progress: 100 },
  { title: NASA_VIDEOS[5]?.title ?? '', thumbnail: thumbnailOf(NASA_VIDEOS[5]?.id ?? ''), quality: '1080p', size: '57.9 MB', state: 'downloading', progress: 64 },
  { title: NASA_VIDEOS[6]?.title ?? '', thumbnail: thumbnailOf(NASA_VIDEOS[6]?.id ?? ''), quality: '720p', size: '33.4 MB', state: 'waiting', progress: 0 },
  { title: NASA_VIDEOS[1]?.title ?? '', thumbnail: thumbnailOf(NASA_VIDEOS[1]?.id ?? ''), quality: '1080p', size: '62.0 MB', state: 'waiting', progress: 0 },
];

// single downloads that stopped early, as the resume banner lists them
export const UNFINISHED = [
  { title: NASA_VIDEOS[7]?.title ?? '', state: 'Paused' },
  { title: NASA_VIDEOS[8]?.title ?? '', state: 'Interrupted' },
] as const;

// lines from the demo person's own recording, timed the way whisper.cpp writes segments
export const TRANSCRIPT = [
  { start: '00:00:00', text: 'Thanks for coming in. Shall we start with how the project began?' },
  { start: '00:00:06', text: 'Sure. It started as a folder of clips I kept losing track of.' },
  { start: '00:00:13', text: 'I wanted the videos and the words in one place, on my own laptop.' },
  { start: '00:00:21', text: 'So every recording gets a text file right next to it.' },
  { start: '00:00:27', text: 'And when I need subtitles, the SRT is already there.' },
  { start: '00:00:34', text: 'That saves me an afternoon every week, honestly.' },
];
