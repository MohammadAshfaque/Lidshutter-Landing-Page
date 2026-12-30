// The questions on the page, in one place so the page, the search-engine data and the AI summary files agree.

import { formatUsd, regularUsd, site } from './site';
import { totalSoundCount } from './sounds';

// Also shown on /about.
export const safety = {
  q: 'Is LidShutter safe to install?',
  a: `Yes. LidShutter is downloaded directly from lidshutter.com and is notarized by Apple. The app has no account, no analytics and no tracking, and it works offline after a one-time activation. When your Mac is online, it only re-checks your key and looks for updates. If it is not for you, you can get a full refund within 7 days. Support: ${site.supportEmail}.`,
};

export const faqs = [
  {
    q: 'What is LidShutter?',
    a: `LidShutter is a Mac menu bar app that plays a sound when you open your MacBook lid and another when you close it. It works on any MacBook with ${site.requirements}, ${site.processors}, with or without a lid angle sensor. It costs ${formatUsd(regularUsd)} once, has ${totalSoundCount} original sounds made in code, and works offline with no account.`,
    more: [{ label: 'About LidShutter: key facts', href: '/about' }],
  },
  {
    q: 'How does LidShutter know when I open the lid?',
    a: 'It listens for the lid and sleep/wake events macOS already sends. On MacBooks with a lid angle sensor, it also reads the angle, so the close sound can start while the lid is still moving.',
    // Shown under the answer on the page only (not in the search-engine data).
    more: [
      { label: 'How to play a sound when you open your MacBook lid', href: '/blog/play-a-sound-when-you-open-your-macbook' },
      { label: 'Which MacBooks have a lid angle sensor?', href: '/blog/macbook-lid-angle-sound' },
    ],
  },
  {
    q: 'Does it drain my battery?',
    a: 'No. Battery use is very low: LidShutter sleeps until macOS reports that your lid moved, and it never keeps your Mac awake.',
  },
  {
    q: 'Does it keep running if I close the window?',
    a: 'Yes. Closing the dashboard or pressing ⌘Q tucks LidShutter back into the menu bar, and your sounds keep working. To stop it completely, choose Quit from the menu bar.',
  },
  {
    q: 'How does the trackpad vibration work?',
    a: 'MacBooks with a Force Touch trackpad buzz along with each sound, and each sound has its own pattern. You feel it while a finger rests on the trackpad. Choose Light, Medium, or Strong in Settings (Strong taps harder and more often), or turn it off.',
  },
  {
    q: 'Can it get louder than my Mac’s volume?',
    a: 'Yes. The volume slider goes up to 200%. Above 100%, LidShutter makes the sound itself louder, with a soft limiter so it stays clean instead of crackling.',
  },
  {
    q: 'Can it pick a sound for me?',
    a: 'Yes. Click the dice next to “When I open” or “When I close” in the menu bar, and LidShutter picks a different random sound, plays it, and keeps it as your new choice.',
  },
  {
    q: 'Can I stop it from playing in a meeting?',
    a: 'Yes. Pause it with one switch in the menu bar, turn the volume down, or set it to play only after the lid has been closed for a while.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. It needs the internet once, to activate your key. After that it works offline. If your Mac is online, it quietly re-checks the key about once a week and looks for a new version about once a day. Nothing about how you use it ever leaves your Mac.',
  },
  safety,
  {
    q: 'Does it collect any data?',
    a: 'Nothing about you or how you use it. The app has no account and no analytics (our website does use Google Analytics, DataFast and Vercel Web Analytics to count visits). Your opening stats stay on your Mac. When you activate, your license key and your Mac’s model go to our payment provider. When it looks for updates, it asks lidshutter.com for the newest version number. That’s all.',
  },
  {
    q: 'How does the license work?',
    a: 'You pay once and your license key appears on the page right after you pay, with the Mac app download. You can always find the key again in your customer portal. Open LidShutter, go to License in the dashboard, paste the key, and press Activate. No subscription, and updates are free.',
  },
  {
    q: 'I already have a license key. Where do I download LidShutter?',
    a: `Download the Mac app from lidshutter.com, drag it to your Applications folder and open it. Then go to License in the dashboard, paste your key and press Activate. You don’t need to buy it again. If your key is still active on an old Mac, choose Deactivate this Mac there first. If you lost your key, sign in to the customer portal with the email you used to buy.`,
    moreLabel: 'Links:',
    more: [
      { label: 'Download LidShutter for Mac', href: site.downloadUrl },
      { label: 'Find your key in the customer portal', href: site.portalUrl },
    ],
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes. You have 7 days from the day you buy to ask for a full refund: email support@lidshutter.com. A refunded key stops working.',
  },
  {
    q: 'Can I use it on more than one Mac?',
    a: 'One key activates one Mac. If you have several, choose a multi-Mac pack (2 to 10 Macs): it’s one key that activates on all of them, and each Mac costs less.',
  },
  {
    q: 'What if I get a new Mac?',
    a: 'In LidShutter, open License and choose Deactivate this Mac. That frees the slot, and you can use the same key on your new Mac.',
  },
  {
    q: 'Does LidShutter work on Intel Macs and MacBooks without a lid angle sensor?',
    a: `Yes. LidShutter works on any MacBook running ${site.requirements}, ${site.processors}. The open sound and the close sound work on every MacBook. On MacBooks with a lid angle sensor (app makers report the MacBook Air with M2 or later, the 14- and 16-inch MacBook Pro from 2021, and the 2019 16-inch MacBook Pro), the close sound starts before the lid shuts. It needs a lid, so it’s made for MacBook Air and MacBook Pro.`,
    more: [{ label: 'Mac lid sound apps compared', href: '/blog/mac-lid-sound-apps-compared' }],
  },
  {
    q: 'What is the best Mac app for a lid open or close sound?',
    a: `It depends on your Mac. LidShutter plays an open and a close sound on any MacBook with ${site.requirements}, ${site.processors}, for ${formatUsd(regularUsd)} once. Lidtone and Crack (both free) and TapNoise play sounds that follow the lid, but need a MacBook with a lid angle sensor, and Maclap plays a free sound when you close the lid.`,
    more: [
      { label: 'Mac lid sound apps compared', href: '/blog/mac-lid-sound-apps-compared' },
      { label: 'LidShutter vs Lidtone', href: '/blog/lidshutter-vs-lidtone' },
    ],
  },
  {
    q: 'LidShutter or Lidtone: which should I get?',
    a: `Lidtone is free, but it only runs on MacBooks with a lid angle sensor (MacBook Air with M2 or later, 14- and 16-inch MacBook Pro from 2021, and the 2019 16-inch MacBook Pro) on macOS 14 or later. LidShutter is ${formatUsd(regularUsd)} once and works on every MacBook with ${site.requirements}, including the M1 MacBook Air, the 13-inch MacBook Pro and Intel models. If your MacBook has the sensor and you want it free, pick Lidtone. Otherwise, pick LidShutter.`,
    more: [{ label: 'LidShutter vs Lidtone, side by side', href: '/blog/lidshutter-vs-lidtone' }],
  },
  {
    q: 'Does LidShutter play a sound when my Mac wakes from sleep?',
    a: 'Yes, when you open the lid. Opening the lid wakes the Mac, and LidShutter plays your open sound.',
  },
  {
    q: 'Where are the sounds from?',
    a: 'Every sound is original and generated in code inside the app. There are no recordings and nothing to license, and they’re created in a few milliseconds when they play.',
  },
];
