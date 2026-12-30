// The answers to "Where did you first hear about LidShutter?" on the thanks page. /api/source accepts only these.
// `ask` is the follow-up box's placeholder for that answer (the box is optional, except for Other).
export const sources = [
  { label: 'Google search', ask: 'What did you search for? (optional)' },
  { label: 'ChatGPT, Claude or another AI', ask: 'Which one, and what did you ask? (optional)' },
  { label: 'X (Twitter)', ask: 'Whose post? (optional)' },
  { label: 'Instagram', ask: 'Whose post or reel? (optional)' },
  { label: 'YouTube', ask: 'Which video or channel? (optional)' },
  { label: 'TikTok', ask: 'Whose video? (optional)' },
  { label: 'Threads', ask: 'Whose post? (optional)' },
  { label: 'Facebook', ask: 'Which page or group? (optional)' },
  { label: 'LinkedIn', ask: 'Whose post? (optional)' },
  { label: 'Reddit', ask: 'Which subreddit? (optional)' },
  { label: 'Product Hunt', ask: 'Anything to add? (optional)' },
  { label: 'Hacker News', ask: 'Anything to add? (optional)' },
  { label: 'A Mac app site', ask: 'Which site? (optional)' },
  { label: 'A friend or colleague', ask: 'Anything to add? (optional)' },
  { label: 'Other', ask: 'For example a newsletter, a podcast, a blog…' },
] as const;

export const sourceLabels: string[] = sources.map((s) => s.label);
