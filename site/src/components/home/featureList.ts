import type { ComponentType } from 'react';

import { CollectionPanes, DownloadPanes, InstagramPanes, KeepPanes, TranscriptPanes } from '@/components/mockups/app/features';
import type { NoteItem } from '@/components/sections/primitives';

export interface Feature {
  id: string;
  // which of the four steps in the sticky nav this section belongs to
  step: number;
  // the heading's two lines
  title: [string, string];
  lead: string;
  text: string;
  // what the picture shows, for screen readers
  label: string;
  Panes: ComponentType;
  notes: NoteItem[];
}

export const STEPS = ['Download', 'Collect', 'Transcribe', 'Keep'];

// every claim here is checked against the docs in site/content/docs and the app's own labels
export const FEATURES: Feature[] = [
  {
    id: 'download',
    step: 0,
    title: ['Paste a link,', 'get the file'],
    lead: 'Start with one video.',
    text: 'Paste a YouTube link and press Enter. Pick a quality the video really has, up to 4K, and kinetube saves it to your download folder.',
    label: 'kinetube downloading a NASA video in 1080p at 64 percent, beside the download options for the session: folder, prefix, numbering and transcript files.',
    Panes: DownloadPanes,
    notes: [
      { title: 'Videos and Shorts', text: 'Higher qualities arrive as separate video and audio, and FFmpeg merges them into one file.', link: { label: 'Download from YouTube', href: '/docs/guides/youtube' } },
      { title: 'Name files your way', text: 'Add a prefix or a suffix, number the files, or write your own yt-dlp template such as %(title)s.', link: { label: 'Settings', href: '/docs/guides/settings' } },
      { title: 'MP3 from any video', text: 'Audio only downloads the best audio track and converts it to MP3.' },
    ],
  },
  {
    id: 'collections',
    step: 1,
    title: ['Whole playlists', 'and channels'],
    lead: 'Pick what you want from a list.',
    text: "Open a playlist, or a channel's Videos, Shorts, Live or Playlists tab. Tick the videos you want and download them in one run.",
    label: "The Videos tab of NASA's channel in kinetube with four videos ticked, beside the bulk download panel set to 1080p.",
    Panes: CollectionPanes,
    notes: [
      { title: 'Search and select', text: "Search the list, select everything shown or pick videos one by one. Private, deleted and live videos are marked so you can't pick them." },
      { title: 'One quality for the run', text: 'Choose a quality once, or audio only, and it applies to every video you picked.' },
      { title: 'Many links at once', text: 'The Batch download page takes YouTube and Instagram links, one per line, and downloads them together.', link: { label: 'Batch download', href: '/docs/guides/youtube' } },
    ],
  },
  {
    id: 'instagram',
    step: 1,
    title: ['Instagram posts,', 'Reels and profiles'],
    lead: 'Public posts need no setup.',
    text: 'Paste a post or Reel link and download it. Open a profile to load up to 500 posts and keep the ones you pick.',
    label: 'An Instagram profile in kinetube with three posts picked, beside two saved Instagram accounts and the two-factor code prompt.',
    Panes: InstagramPanes,
    notes: [
      { title: 'Profiles with instaloader', text: 'Profiles use instaloader, which needs Python 3. kinetube offers to run pip install instaloader for you.', link: { label: 'Instagram guide', href: '/docs/guides/instagram' } },
      { title: 'Several accounts', text: 'Log in with more than one account and switch between them. Logins stay on this computer.' },
      { title: 'Two-factor login', text: 'If your account uses two-factor authentication, kinetube asks for the code Instagram sent to your phone or email.' },
    ],
  },
  {
    id: 'transcribe',
    step: 2,
    title: ['Transcripts made', 'on your computer'],
    lead: 'Whisper runs locally.',
    text: 'whisper.cpp turns your downloads and your own recordings into text. Your files never go to a server.',
    label: 'A recorded interview transcribed in kinetube, with timed lines, and the text and subtitle files saved next to the recording.',
    Panes: TranscriptPanes,
    notes: [
      { title: 'Five model sizes', text: 'From Tiny, about 75 MB, to Large, about 2.9 GB. Larger models are more accurate, but slower.', link: { label: 'Transcribe guide', href: '/docs/guides/transcribe' } },
      { title: '12 languages', text: 'Leave it on Detect automatically, or name the language to help with short or noisy clips.' },
      { title: 'Seven file formats', text: 'Plain text, SRT and VTT subtitles, LRC lyrics, CSV and TSV tables, and JSON, saved next to the file.' },
    ],
  },
  {
    id: 'keep',
    step: 3,
    title: ['Downloads that', 'stay on your disk'],
    lead: 'Set it up once.',
    text: 'Choose a download folder, a default quality, file names, a Whisper model and a language in Settings. They are saved on this computer only.',
    label: 'Two unfinished downloads waiting to be resumed, a bulk download of five NASA videos in progress, and the saved download defaults.',
    Panes: KeepPanes,
    notes: [
      { title: 'Files in your folders', text: 'Downloads land in the folder you chose, with their transcripts beside them.', link: { label: 'Where files go', href: '/docs/where-files-go' } },
      { title: 'Pick up where it stopped', text: 'Downloads that stopped early wait in a banner, and yt-dlp continues the partial file.' },
      { title: 'yt-dlp kept current', text: 'Settings shows the yt-dlp version and checks for updates, because YouTube downloads depend on it.', link: { label: 'Settings', href: '/docs/guides/settings' } },
    ],
  },
];
