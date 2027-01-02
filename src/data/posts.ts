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
    headline: 'Does your MacBook play a sound when you open the lid? Here is how to add one',
    summary:
      `No. macOS plays nothing when you open a MacBook lid, and the startup chime only plays at boot. How to add a lid-open sound: a free script or LidShutter, ${formatUsd(regularUsd)} once.`,
    published: '2026-10-07',
    modified: '2026-12-23',
  },
  vsLidtone: {
    path: '/blog/lidshutter-vs-lidtone',
    headline: 'LidShutter vs Lidtone',
    summary:
      `Lidtone is free but needs a lid angle sensor. LidShutter is ${formatUsd(regularUsd)} once and works on any MacBook, Intel or Apple Silicon. Side by side, plus which one to pick.`,
    published: '2026-12-06',
    modified: '2027-01-02',
  },
  closeGuide: {
    path: '/blog/play-a-sound-when-you-close-your-macbook',
    headline: 'How to play a sound when you close your MacBook lid',
    summary:
      `macOS plays no sound when you close your MacBook lid. Compare the Mac apps that add a close sound on Apple Silicon and Intel, including LidShutter (${formatUsd(regularUsd)}).`,
    published: '2026-12-05',
    modified: '2027-01-01',
  },
  notWorking: {
    path: '/blog/macbook-lid-sound-not-working',
    headline: 'Lid sound not working on your MacBook? Why, and how to fix it',
    summary:
      'Lid sound app silent on your MacBook? Most often the Mac has no lid angle sensor, the app isn’t running, or the volume is muted. How to check each, plus an app that works on any MacBook.',
    published: '2026-12-08',
    modified: '2027-01-01',
  },
  lidAngle: {
    path: '/blog/macbook-lid-angle-sound',
    headline: 'Which MacBooks have a lid angle sensor, and what it means for lid sounds',
    summary:
      'Which MacBooks have a lid angle sensor, how apps read the hinge angle in real time, and how to play a sound on lid open or close even without the sensor.',
    published: '2026-10-07',
    modified: '2027-01-01',
  },
  soundsInCode: {
    path: '/blog/sounds-made-in-code',
    headline: 'All 22 LidShutter lid sounds, and how each one is made in code',
    summary:
      'Every MacBook lid open and close sound in LidShutter: Rolling Shutter, Shop Door Bell, Fighter Jet, Ocean Waves, Goodnight and 17 more, all made in code. Hear them free.',
    published: '2026-10-07',
    modified: '2026-12-13',
  },
  compared: {
    path: '/blog/mac-lid-sound-apps-compared',
    headline: 'Mac apps that play a sound when you open or close the lid, compared',
    summary:
      'Which Mac app plays a sound when you open the lid? 14 apps compared: LidShutter, Lidtone, Lidio and more. Price, macOS, lid sensor needs and where to get each.',
    published: '2026-12-03',
    modified: '2027-01-01',
  },
  musicLidClosed: {
    path: '/blog/keep-music-playing-macbook-lid-closed',
    headline: 'How to keep Spotify or Apple Music playing with your MacBook lid closed',
    summary:
      'Yes, a MacBook can keep playing music with the lid closed. Use clamshell mode, a keep-awake app or one Terminal command. Steps for Spotify and Apple Music.',
    published: '2026-12-16',
    modified: '2027-01-01',
  },
  sensorApps: {
    path: '/blog/macbook-lid-angle-sensor-apps',
    headline: 'Mac apps that use the MacBook lid angle sensor',
    summary:
      'Mac apps that read the MacBook lid angle sensor: lid sounds, creaks, screen effects and automations. Which Macs have the sensor, and what works without one.',
    published: '2026-12-16',
    modified: '2027-01-01',
  },
  chargingSound: {
    path: '/blog/macbook-charging-sound',
    headline: 'MacBook keeps making the charging sound? How to fix it or turn it off',
    summary:
      'Stop a MacBook repeating the charging sound, or mute the plug-in chime with 1 working Terminal command. Plus checks for a loose USB-C or MagSafe charger.',
    published: '2026-12-17',
    modified: '2027-01-01',
  },
  keyboardApps: {
    path: '/blog/mac-keyboard-sound-apps',
    headline: 'Keyboard sound apps for Mac: make your MacBook sound like a mechanical keyboard',
    summary:
      'Make your MacBook keyboard sound like a mechanical keyboard. Free and paid typing sound apps for Mac compared: sound packs, permissions, price and privacy.',
    published: '2026-12-17',
    modified: '2026-12-23',
  },
  clamshellBattery: {
    path: '/blog/macbook-clamshell-mode-without-charger',
    headline: 'How to use MacBook clamshell mode without a charger',
    summary:
      'macOS sleeps when you close the lid on battery. Use clamshell mode without a charger via Amphetamine or pmset, plus how to revert safely before traveling.',
    published: '2026-12-18',
    modified: '2026-12-25',
  },
  alertSounds: {
    path: '/blog/custom-alert-sounds-mac',
    headline: 'How to add custom alert and notification sounds on Mac',
    summary:
      'Want your own alert sound on Mac? Convert any clip to AIFF with one built-in Terminal command, drop it in ~/Library/Sounds, and pick it in System Settings.',
    published: '2026-12-18',
    modified: '2026-12-29',
  },
  screenshotSound: {
    path: '/blog/turn-off-screenshot-sound-mac',
    headline: 'How to turn off the screenshot sound on Mac',
    summary:
      'Mute the Mac screenshot sound: turn off “Play user interface sound effects” in System Settings > Sound. It also mutes other UI sounds. One-shot option too.',
    published: '2026-12-19',
    modified: '2026-12-30',
  },
  lidCloseSettings: {
    path: '/blog/macbook-lid-close-settings',
    headline: 'MacBook lid close settings: sleep, lock and stay awake',
    summary:
      'Closing a MacBook lid puts it to sleep. See how to lock it, keep it awake for music or downloads, stop it turning on, or add a close sound.',
    published: '2026-12-19',
    modified: '2026-12-30',
  },
  notSleeping: {
    path: '/blog/macbook-not-sleeping-when-lid-closed',
    headline: 'MacBook not sleeping when the lid is closed: 7 fixes that work',
    summary:
      'MacBook staying hot or awake with the lid shut? Run one pmset command to see what is blocking sleep, then stop it with 7 fixes.',
    published: '2026-12-20',
    modified: '2027-01-01',
  },
  volumeSound: {
    path: '/blog/mac-volume-change-sound',
    headline: 'How to turn off the Mac volume change sound',
    summary:
      'Stop the pop your Mac plays when you change the volume: one switch in System Settings > Sound. What it silences, and what it leaves on.',
    published: '2026-12-21',
    modified: '2026-12-29',
  },
  blackScreen: {
    path: '/blog/macbook-black-screen-when-opening-lid',
    headline: 'MacBook screen stays black when you open the lid: 6 fixes',
    summary:
      'MacBook stays black after you open the lid even though it is on? Try these 6 fixes in order, from brightness and accessories to a force restart.',
    published: '2026-12-21',
    modified: '2027-01-01',
  },
  hingeClick: {
    path: '/blog/macbook-hinge-clicking-sound',
    headline: 'MacBook hinge clicking or popping when opening the lid: 5 causes and fixes',
    summary:
      'MacBook Air or Pro clicking, creaking or popping when you open the lid? Check 5 likely causes, what is safe to try yourself, and when to book a repair.',
    published: '2026-12-22',
    modified: '2027-01-02',
  },
  wifiLidClosed: {
    path: '/blog/macbook-wifi-disconnects-lid-closed',
    headline: 'MacBook Wi-Fi disconnects when the lid is closed: 5 ways to fix it',
    summary:
      'MacBook dropping Wi-Fi or stopping downloads when you shut the lid? See why sleep pauses your connection and 5 ways to stay online or reconnect faster.',
    published: '2026-12-22',
    modified: '2026-12-29',
  },
  startupSound: {
    path: '/blog/change-mac-startup-sound',
    headline: 'Can you change the Mac startup sound? What macOS allows, and how to get a custom open sound',
    summary:
      'Can you change the Mac startup sound? No, macOS only lets you turn the chime on or off. Here is how to do both, plus a custom sound when you open the lid.',
    published: '2026-12-23',
    modified: '2026-12-29',
  },
  trackpadClick: {
    path: '/blog/macbook-trackpad-click-sound',
    headline: 'MacBook trackpad click sound: how to make it quiet, or fix a loud click',
    summary:
      'MacBook trackpad clicking too loudly, or clicking by itself? Turn on Quiet Click or Tap to click, then check for a raised trackpad that needs repair.',
    published: '2026-12-23',
    modified: '2027-01-02',
  },
  batteryDrain: {
    path: '/blog/macbook-battery-draining-lid-closed',
    headline: 'MacBook battery draining with the lid closed: find what woke it and stop it',
    summary:
      'Losing battery overnight with your MacBook lid shut? Run one pmset command to see what woke it, turn off hidden wake triggers, and stop the drain.',
    published: '2026-12-20',
    modified: '2026-12-29',
  },
  speakerPopping: {
    path: '/blog/macbook-speaker-popping-sound',
    headline: 'MacBook speakers popping, crackling or buzzing? 6 fast fixes',
    summary:
      'MacBook speakers popping, crackling or buzzing, but headphones sound fine? Restart Core Audio, set 48,000 Hz and find out if it’s a software or speaker fault.',
    published: '2026-12-24',
    modified: '2027-01-02',
  },
  bluetoothLidClosed: {
    path: '/blog/macbook-bluetooth-when-lid-closed',
    headline: 'Stop MacBook Bluetooth staying connected when the lid is closed',
    summary:
      'Stop your closed MacBook from hijacking AirPods or Bluetooth speakers: fix AirPods switching, cut background wakes, or turn Bluetooth off on sleep.',
    published: '2026-12-24',
    modified: '2027-01-01',
  },
  monitorNoSound: {
    path: '/blog/macbook-no-sound-when-connected-to-monitor',
    headline: 'MacBook has no sound on a TV or monitor over HDMI: 7 fixes',
    summary:
      'MacBook on a TV or monitor by HDMI or USB-C but no sound? Pick the right Output, check Audio MIDI Setup and restart Core Audio. 7 fixes.',
    published: '2026-12-25',
    modified: '2027-01-02',
  },
  micLidClosed: {
    path: '/blog/macbook-microphone-when-lid-closed',
    headline: 'Why your MacBook microphone stops working when the lid is closed, and 4 fixes',
    summary:
      'Your MacBook turns its built-in microphone off in hardware when you close the lid. Here is why, and 4 ways to talk with the lid closed.',
    published: '2026-12-25',
    modified: '2027-01-02',
  },
  volumeGreyed: {
    path: '/blog/macbook-volume-greyed-out',
    headline: 'MacBook volume greyed out? 7 fixes to get sound control back',
    summary:
      'Volume slider or keys greyed out on your MacBook? See why HDMI monitors lock it, then get control back with 7 fixes, from Output to Core Audio.',
    published: '2026-12-26',
    modified: '2026-12-30',
  },
  speakersMuffled: {
    path: '/blog/macbook-speakers-sound-muffled',
    headline: 'MacBook speakers sound muffled? 7 fixes for MacBook Air and Pro',
    summary:
      'MacBook sound muffled, quiet or tinny? Check for a Bluetooth mic, center Balance, set 48,000 Hz in Audio MIDI Setup and restart Core Audio.',
    published: '2026-12-26',
    modified: '2027-01-02',
  },
  headphoneJack: {
    path: '/blog/macbook-headphone-jack-not-working',
    headline: 'Wired headphones not working on your Mac? 8 fixes for the MacBook headphone jack',
    summary:
      'Wired headphones plugged in but your MacBook won’t detect them, or no sound? Pick them in Output, clean the 3.5 mm port and restart Core Audio. 8 fixes.',
    published: '2026-12-27',
    modified: '2027-01-01',
  },
  oneSpeaker: {
    path: '/blog/macbook-one-speaker-not-working',
    headline: 'Only one MacBook speaker working? How to fix the left or right side',
    summary:
      'Only one MacBook speaker playing? Center the Balance slider, run a left and right test and restart Core Audio before booking a repair.',
    published: '2026-12-27',
    modified: '2027-01-02',
  },
  notificationSound: {
    path: '/blog/mac-notification-sound-not-working',
    headline: 'Mac notification sound not working? 8 fixes for silent alerts',
    summary:
      'No notification sound on your Mac? Turn on sound for the app, check Focus and Alert volume, then fix Slack, Teams, Outlook or Mail.',
    published: '2026-12-29',
    modified: '2027-01-01',
  },
  highPitched: {
    path: '/blog/macbook-high-pitched-noise',
    headline: 'MacBook making a high-pitched noise? How to find the source and fix it',
    summary:
      'MacBook whining, buzzing or chiming? Tell coil whine, fan, charger and speaker noise apart in 2 minutes, make it quieter, and know when to get it checked.',
    published: '2026-12-29',
    modified: '2027-01-02',
  },
  bluetoothDelay: {
    path: '/blog/macbook-bluetooth-audio-delay',
    headline: 'MacBook Bluetooth audio delay: how to sync sound and video',
    summary:
      'Bluetooth headphones or AirPods lagging behind video on your MacBook? Run one quick test to find the cause, then try 7 fixes.',
    published: '2026-12-29',
    modified: '2027-01-01',
  },
  speakersQuiet: {
    path: '/blog/macbook-speakers-too-quiet',
    headline: 'MacBook speakers too quiet? 8 ways to make your Mac louder',
    summary:
      'MacBook quiet even at full volume? Check Output, Balance and app volume, turn off Sound Check, and restart Core Audio. 8 fixes for MacBook Air and Pro.',
    published: '2026-12-30',
    modified: '2026-12-30',
  },
  hotCorners: {
    path: '/blog/mac-hot-corners-not-working',
    headline: 'Mac Hot Corners not working? 7 fixes',
    summary:
      'Hot Corners stopped working on your Mac? Check the corner action and modifier key, restart the Dock, fix multi-display corners and test a new user. 7 fixes.',
    published: '2026-12-30',
    modified: '2027-01-01',
  },
  dingSound: {
    path: '/blog/mac-keeps-making-ding-sound',
    headline: 'Why does my Mac keep making a ding sound? Find it and stop it',
    summary:
      'Random ding, chime or beep on your Mac with no notification? Find which app or setting plays it, silence it, and fix a stuck key or charger chime. 8 checks.',
    published: '2027-01-01',
    modified: '2027-01-01',
  },
  sensorCalibration: {
    path: '/blog/macbook-lid-angle-sensor-calibration',
    headline: 'MacBook lid angle sensor calibration: what it is and when you need it',
    summary:
      'Replaced your MacBook display or hinge and now it won’t sleep when closed? Learn what the lid angle sensor does, when it needs calibration, and your options.',
    published: '2027-01-01',
    modified: '2027-01-01',
  },
  airpodsDisconnect: {
    path: '/blog/airpods-keep-disconnecting-from-mac',
    headline: 'AirPods keep disconnecting from your Mac? 9 fixes',
    summary:
      'AirPods dropping from your MacBook or jumping to your iPhone? Stop automatic switching for this Mac, reset Bluetooth, re-pair and update. 9 fixes.',
    published: '2027-01-01',
    modified: '2027-01-02',
  },
  menuBarNotch: {
    path: '/blog/mac-menu-bar-icons-hidden-notch',
    headline: 'Menu bar icons hidden behind the notch on your Mac? 6 fixes',
    summary:
      'Menu bar icons missing on your MacBook? They’re often hidden behind the notch. Use the macOS 27 overflow button, hide unused items, drag icons and more. 6 fixes.',
    published: '2027-01-01',
    modified: '2027-01-01',
  },
  audioSwitching: {
    path: '/blog/mac-keeps-changing-audio-output',
    headline: 'Mac keeps changing the audio output or input? How to stop it',
    summary:
      'Mac switching sound to AirPods, a monitor or the wrong mic on its own? Why macOS does it, how to stop it in Sound settings, and fixes for calls. 7 fixes.',
    published: '2027-01-02',
    modified: '2027-01-02',
  },
  micNotWorking: {
    path: '/blog/macbook-microphone-not-working',
    headline: 'MacBook microphone not working? 8 fixes, including Zoom, Teams and FaceTime',
    summary:
      'MacBook mic not working in Zoom, Teams, FaceTime or after an update? Check Privacy & Security, the input device and level, then restart Core Audio. 8 fixes.',
    published: '2027-01-02',
    modified: '2027-01-02',
  },
  soundNotWorking: {
    path: '/blog/macbook-sound-not-working',
    headline: 'MacBook sound not working? Find your fix in 2 minutes',
    summary:
      'No sound from your MacBook speakers? Check mute, Output and Core Audio first, then jump to the fix for muffled, quiet, crackling or one-sided sound.',
    published: '2027-01-02',
    modified: '2027-01-02',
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
