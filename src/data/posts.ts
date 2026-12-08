// The blog posts, in one place so the blog index, each post's visible "Last updated" line, its search-engine data
// (datePublished / dateModified) and the sitemap's lastmod all agree. Change `modified` whenever you edit a post.

import { formatUsd, regularUsd } from './site';

export interface Post {
  path: string;
  /** The H1 on the page and the headline in the search-engine data. */
  headline: string;
  summary: string;
  /** ISO dates, YYYY-MM-DD. */
  published: string;
  modified: string;
}

export const posts = {
  guide: {
    path: '/blog/play-a-sound-when-you-open-your-macbook',
    headline: 'How to play a sound when you open your MacBook lid',
    summary:
      `macOS has no built-in lid-open sound setting. Here is what it does and doesn’t do, and the ways to add one, including LidShutter at ${formatUsd(regularUsd)} once.`,
    published: '2026-10-07',
    modified: '2026-12-07',
  },
  vsLidtone: {
    path: '/blog/lidshutter-vs-lidtone',
    headline: 'LidShutter vs Lidtone',
    summary:
      `Lidtone is free but needs a lid angle sensor. LidShutter is ${formatUsd(regularUsd)} once and works on any MacBook, Intel or Apple Silicon. Side by side, plus which one to pick.`,
    published: '2026-12-06',
    modified: '2026-12-06',
  },
  closeGuide: {
    path: '/blog/play-a-sound-when-you-close-your-macbook',
    headline: 'How to play a sound when you close your MacBook lid',
    summary:
      `macOS plays no sound when you close the lid. The apps that add one on Intel and Apple Silicon MacBooks, with or without a lid angle sensor, including LidShutter at ${formatUsd(regularUsd)} once.`,
    published: '2026-12-05',
    modified: '2026-12-07',
  },
  notWorking: {
    path: '/blog/macbook-lid-sound-not-working',
    headline: 'Lid sound not working on your MacBook? Why, and how to fix it',
    summary:
      'Lid sound app silent on your MacBook? Most often the Mac has no lid angle sensor, the app isn’t running, or the volume is muted. How to check each, plus an app that works on any MacBook.',
    published: '2026-12-08',
    modified: '2026-12-08',
  },
  lidAngle: {
    path: '/blog/macbook-lid-angle-sound',
    headline: 'Which MacBooks have a lid angle sensor, and what it means for lid sounds',
    summary:
      'App makers report a lid angle sensor on the MacBook Air M2 and later, the 14- and 16-inch MacBook Pro from 2021, and the 2019 16-inch. What it changes for lid sounds.',
    published: '2026-10-07',
    modified: '2026-12-05',
  },
  soundsInCode: {
    path: '/blog/sounds-made-in-code',
    headline: 'How every LidShutter sound is made in code',
    summary: 'No recordings, no audio files: how LidShutter builds all of its Mac lid sounds from scratch, in code, the moment they play.',
    published: '2026-10-07',
    modified: '2026-10-08',
  },
  compared: {
    path: '/blog/mac-lid-sound-apps-compared',
    headline: 'Mac apps that play a sound when you open or close the lid, compared',
    summary:
      'Lidtone, LidShutter, SoundsMac, Noisy Laptop, Maclap, TapNoise, Crack, ShutIt and Shut. compared: price, open and close sounds, Intel support and which need a lid angle sensor.',
    published: '2026-12-03',
    modified: '2026-12-08',
  },
} satisfies Record<string, Post>;

/** "2026-12-02" → "December 2, 2026", for the visible "Last updated" line. */
export const displayDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** The newest change across all posts, for the blog index in the sitemap. */
export const latestPostDate = Object.values(posts)
  .map((p) => p.modified)
  .sort()
  .at(-1)!;
