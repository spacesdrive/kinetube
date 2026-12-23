// real YouTube metadata for NASA's public videos, the same the README recordings show
// (frontend/src/flute/demo/fixtures), with their thumbnails saved under public/media/thumbs

export const VIDEO = {
  url: 'https://www.youtube.com/watch?v=IwZVXmQdX1E',
  title: 'NASA Moon Base: The First Six Months',
  channel: 'NASA',
  length: '1:07',
  views: '523K views',
  date: '2026-09-08',
  thumbnail: '/media/thumbs/nasa-moon-base.webp',
};

// a NASA Short, for the pictures that need a 9:16 frame like a reel
export const SHORT_THUMBNAIL = '/media/thumbs/nasa-moon-base-short.webp';

export const PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PL2aBZuCeDwlQvNtHhNJtarm9OewQwVntv';

export interface SampleVideo {
  id: string;
  title: string;
  length: string;
  views: string;
}

// lengths and view counts from the same fixtures (channelVideos.ts)
export const NASA_VIDEOS: SampleVideo[] = [
  { id: 'IwZVXmQdX1E', title: 'NASA Moon Base: The First Six Months', length: '1:07', views: '523K views' },
  { id: '5b3n-u_0QAI', title: 'Planetary Defenders: This Is Not an Exercise', length: '20:15', views: '522K views' },
  { id: 'ErAqN6gXqZQ', title: "NASA's SpaceX Crew-13 Mission", length: '1:02', views: '103K views' },
  { id: '90Kgw_SvK4w', title: 'What It Takes', length: '2:32', views: '326K views' },
  { id: 'jHKf1eHp3eQ', title: 'Artemis III: Our Next Step Back to the Moon', length: '1:01', views: '153K views' },
  { id: 'MVt2139voxk', title: 'For Earth, With Love: Artemis II', length: '3:23', views: '438K views' },
  { id: '_oXt3-YDih4', title: "Artemis Origins: Humanity's Return to the Moon", length: '1:26', views: '91K views' },
  { id: '6o3m9Bw67Os', title: 'Nancy Grace Roman Space Telescope Launches', length: '2:07', views: '213K views' },
  { id: '8NOLpgadWXc', title: 'Artemis II Astronauts Receive the Congressional Space Medal of Honor', length: '1:55', views: '90K views' },
];

// the app's quality labels (frontend/src/lib/qualities.ts); the fixture video has every one of them
export const VIDEO_QUALITIES = ['Best available', '4K (2160p)', '2K (1440p)', '1080p Full HD', '720p HD', '480p SD', '360p'];
export const AUDIO_FORMATS = ['130kbps M4A', '127kbps WEBM'];

export function thumbnailOf(id: string): string {
  return `/media/thumbs/${id}.webp`;
}
