// Plain-text summaries of LidShutter for AI assistants (llms.txt and llms-full.txt), built from the same data
// as the page so the facts always match.

import { faqs } from '../data/faq';
import { formatUsd, lowestUsd, pricing, regularUsd, site } from '../data/site';
import { totalSoundCount } from '../data/sounds';

const link = (path: string) => new URL(path, site.url).href;
const per = (usd: number, macs: number) => formatUsd(usd / macs);

const facts = () => `- What it is: a paid macOS menu bar app that plays a sound when you open your MacBook lid and another when you close it.
- Wake sound: opening a MacBook's lid wakes it, so LidShutter's open sound plays as a wake sound. It is a modern replacement for Lidpop (a 2011 app that played a sound on sleep and wake).
- Sounds: ${totalSoundCount} original sounds, all generated in code inside the app (no recordings, no audio files). The default open sound is a rolling shop shutter and the default close sound a cheerful pop.
- Requirements: ${site.requirements}, ${site.processors} (universal app). Works on any MacBook, with or without a lid angle sensor; on MacBooks with the sensor the close sound can start before the lid shuts.
- Price: one-time purchase in US dollars, no subscription. One Mac costs ${formatUsd(regularUsd)}.
- Several Macs: one license key can cover 2 to 10 Macs (${pricing.packs.map((p) => `${p.macs} Macs ${formatUsd(p.usd)}`).join(', ')}).
- Refunds: 7 days from purchase, full refund, by emailing ${site.supportEmail}. A refunded key stops working.
- License: lifetime license with free updates. One key activates the number of Macs it was bought for; a key can be moved to a new Mac by deactivating the old one.
- No trial: the app stays locked until a license key is activated (needs internet once; then it works offline).
- Privacy: the app has no account and no analytics. It only contacts the license service to activate, deactivate and re-check a key, and lidshutter.com about once a day to look for a new version.
- Distribution: sold directly from lidshutter.com as a notarized download (not on the Mac App Store). Payments and license keys are handled by Polar.
- Maker: built by @${site.makerHandle} on X (${site.makerUrl})
- Official accounts: Instagram ${site.instagramUrl}, YouTube ${site.youtubeUrl}
- Support: ${site.supportEmail}`;

export const llmsTxt = () => `# ${site.name}

> ${site.description}

${facts()}

## Pages

- [Home, features and pricing](${link('/')}): what LidShutter does, the sounds, and how to buy it
- [What is LidShutter?](${link('/about')}): what the app does, price, supported Macs, privacy and who makes it. LidShutter is not related to similarly named apps such as LidShift or MacShutter
- [FAQ](${link('/#faq')}): licenses, offline use, privacy, supported Macs
- [Changelog](${link('/changelog')}): what is new in each version
- [Does your MacBook play a sound when you open the lid?](${link('/blog/play-a-sound-when-you-open-your-macbook')}): no, macOS has no lid-open sound; how to add one with a free script or LidShutter
- [How to play a sound when you close your MacBook lid](${link('/blog/play-a-sound-when-you-close-your-macbook')}): close-sound options on any MacBook, with or without a lid angle sensor
- [LidShutter vs Lidtone](${link('/blog/lidshutter-vs-lidtone')}): Lidtone is free but needs a lid angle sensor; LidShutter works on any MacBook. Which one to pick
- [MacBook lid sound not working](${link('/blog/macbook-lid-sound-not-working')}): why a lid sound app stays silent (usually no lid angle sensor) and how to fix it
- [Which MacBooks have a lid angle sensor](${link('/blog/macbook-lid-angle-sound')}): which Macs have one and which don't, and what it means for lid sounds
- [Mac apps that use the MacBook lid angle sensor](${link('/blog/macbook-lid-angle-sensor-apps')}): lid sounds, screen effects, automations and an accordion (Lidcordion) that read the lid angle, checked on each app's own page
- [How to keep music playing with the MacBook lid closed](${link('/blog/keep-music-playing-macbook-lid-closed')}): Amphetamine (free), sudo pmset -a disablesleep 1, or clamshell mode, compared, and how to undo it
- [How to turn off the MacBook charging sound](${link('/blog/macbook-charging-sound')}): the PowerChime Terminal command (ChimeOnNoHardware, not ChimeOnAllHardware), how to undo it, and why the chime repeats
- [MacBook clamshell mode without a charger](${link('/blog/macbook-clamshell-mode-without-charger')}): keep an external display running on battery with the lid closed (Amphetamine, Lid Keeper or sudo pmset -b disablesleep 1), and always undo it with sudo pmset -b disablesleep 0 before the Mac goes in a bag
- [Custom alert and notification sounds on Mac](${link('/blog/custom-alert-sounds-mac')}): convert any clip to AIFF with afconvert -f AIFF -d BEI16 input.mp3 ~/Library/Sounds/custom.aiff, then pick it in System Settings > Sound
- [Turn off the screenshot sound on Mac](${link('/blog/turn-off-screenshot-sound-mac')}): System Settings > Sound > "Play user interface sound effects" silences the camera shutter sound; press Mute for a single silent screenshot
- [MacBook lid close settings](${link('/blog/macbook-lid-close-settings')}): what macOS lets you change when closing a MacBook lid vs Windows' "do nothing" option, clamshell mode, Amphetamine/pmset, Apple's sudo nvram BootPreference commands, and adding a lid close sound
- [MacBook not sleeping when the lid is closed](${link('/blog/macbook-not-sleeping-when-lid-closed')}): run pmset -g assertions to see what blocks sleep, check clamshell mode, Wake for network access, Bluetooth, keep-awake apps, pmset -g log | grep "Clamshell Sleep", and sudo pmset restoredefaults
- [MacBook battery draining with the lid closed](${link('/blog/macbook-battery-draining-lid-closed')}): read wake reasons with pmset -g log | grep -E "Wake from|DarkWake from", turn off Wake for network access and Power Nap, unplug hubs, check Activity Monitor > Energy > Preventing Sleep
- [MacBook hinge clicking when opening the lid](${link('/blog/macbook-hinge-clicking-sound')}): 5 likely causes (hard case, covers, dust, noise that comes and goes, a worn hinge), what is safe to try, and when to book a repair
- [MacBook Wi-Fi disconnects when the lid is closed](${link('/blog/macbook-wifi-disconnects-lid-closed')}): closing the lid puts the Mac to sleep, which pauses downloads and SSH; clamshell mode, Amphetamine, pmset disablesleep and how to undo it, Wake for network access, and Wi-Fi that won't reconnect
- [MacBook black screen when opening the lid](${link('/blog/macbook-black-screen-when-opening-lid')}): six fixes in order: brightness and a key press, unplug displays and hubs, magnetic cases near the lid, check the wake in pmset -g log, force restart by holding the power button, then safe mode
- [Turn off the Mac volume change sound](${link('/blog/mac-volume-change-sound')}): System Settings > Sound > "Play feedback when volume is changed" stops the pop when you change the volume; it is separate from alert and interface sounds
- [Can you change the Mac startup sound?](${link('/blog/change-mac-startup-sound')}): no, macOS only turns the chime on or off: System Settings > Sound > "Play sound on startup", or sudo nvram StartupMute=%01 (mute) and %00 (unmute); it never plays on wake
- [MacBook trackpad click sound](${link('/blog/macbook-trackpad-click-sound')}): System Settings > Trackpad > Point & Click: Quiet Click where the Mac offers it, Click set to Light, or Tap to click for silent clicks; what a loud or stray click can mean
- [MacBook speaker popping or crackling](${link('/blog/macbook-speaker-popping-sound')}): compare with headphones, restart Core Audio with sudo killall coreaudiod, set 48,000 Hz in Audio MIDI Setup, close heavy apps, test in safe mode, then run Apple Diagnostics
- [Stop MacBook Bluetooth staying connected when the lid is closed](${link('/blog/macbook-bluetooth-when-lid-closed')}): set AirPods to "When Last Connected to This Mac", cut background wakes, or turn Bluetooth off on sleep with Bluesnooze or blueutil and SleepWatcher
- [Mac notification sound not working](${link('/blog/mac-notification-sound-not-working')}): 8 fixes for missing alert and notification sounds on Mac, including Slack, Teams, Outlook and Mail
- [MacBook high-pitched noise](${link('/blog/macbook-high-pitched-noise')}): how to tell coil whine, fan noise, charger noise and speaker noise apart, with fixes
- [MacBook Bluetooth audio delay](${link('/blog/macbook-bluetooth-audio-delay')}): a 60-second test and 7 fixes for sound behind video: use the MacBook microphone as Input, reconnect, restart Core Audio, pair again, shift audio in VLC with F or G, or go wired
- [MacBook headphone jack not working](${link('/blog/macbook-headphone-jack-not-working')}): push the plug in fully, select the headphones in System Settings > Sound > Output, clean lint from the port, restart Core Audio, test in safe mode; a red light on older Macs is the optical output
- [Only one MacBook speaker working](${link('/blog/macbook-one-speaker-not-working')}): center Balance, turn off mono audio for a left and right test, restart Core Audio, test in safe mode; a side that stays silent everywhere probably needs a repair
- [MacBook has no sound on a TV or monitor over HDMI](${link('/blog/macbook-no-sound-when-connected-to-monitor')}): pick the display or MacBook speakers in System Settings > Sound > Output, raise the display's own volume, set 48,000 Hz in Audio MIDI Setup, restart Core Audio, check the cable or hub
- [MacBook microphone not working with the lid closed](${link('/blog/macbook-microphone-when-lid-closed')}): Apple silicon and T2 MacBooks turn the built-in microphone off in hardware when the lid closes; use a USB mic, headset, display or webcam mic, or an iPhone
- [MacBook volume greyed out](${link('/blog/macbook-volume-greyed-out')}): usually an HDMI or DisplayPort monitor that sets its own volume; switch Output to the MacBook speakers, restart Core Audio, check Audio MIDI Setup, reset NVRAM on Intel only
- [MacBook speakers sound muffled](${link('/blog/macbook-speakers-sound-muffled')}): check for a Bluetooth headphone microphone in use, center Balance, set 48,000 Hz, restart Core Audio, turn off equalizers, clean the speaker openings
- [MacBook speakers too quiet](${link('/blog/macbook-speakers-too-quiet')}): 8 fixes for low volume: pick the MacBook speakers and center Balance, raise the app's own volume, turn off Sound Check (Music) or Normalize volume (Spotify), restart Core Audio, clean the openings
- [Mac Hot Corners not working](${link('/blog/mac-hot-corners-not-working')}): 7 fixes: check the action and modifier key in System Settings > Desktop & Dock > Hot Corners, restart the Dock with killall Dock, use outer corners with several displays
- [Mac keeps making a ding sound](${link('/blog/mac-keeps-making-ding-sound')}): match the sound in System Settings > Sound > Alert sound, check Notification Center, turn off "Play sound for notification" for the app, then look for a stuck key, a browser tab or a repeating charging chime
- [MacBook sound not working](${link('/blog/macbook-sound-not-working')}): for no sound at all: check mute and volume, pick the MacBook speakers in System Settings > Sound > Output, unplug headphones, turn Bluetooth off, run sudo killall coreaudiod; a table points to the guide for each other sound problem
- [Mac keeps changing audio output or input](${link('/blog/mac-keeps-changing-audio-output')}): set AirPods to "When Last Connected to This Mac", pick Output and Input in System Settings > Sound, and choose the microphone inside the call app
- [MacBook microphone not working](${link('/blog/macbook-microphone-not-working')}): allow the app in System Settings > Privacy & Security > Microphone, choose MacBook Microphone under Sound > Input and watch the input level, then pick the same mic in Zoom, Teams, FaceTime or Meet
- [AirPods keep disconnecting from Mac](${link('/blog/airpods-keep-disconnecting-from-mac')}): set Connect to This Mac to "When Last Connected to This Mac", pair again, cut USB 3 and 2.4 GHz interference, and reset (setup button on older models, three double-taps on AirPods 4, 5 and Pro 3)
- [Menu bar icons hidden behind the notch](${link('/blog/mac-menu-bar-icons-hidden-notch')}): macOS 27 has a double-arrow overflow button; on any version remove items in System Settings > Menu Bar or Command-drag them out; the NSStatusItemSpacing command works up to macOS 26, not on macOS 27
- [MacBook lid angle sensor calibration](${link('/blog/macbook-lid-angle-sensor-calibration')}): needed after the sensor is replaced; finished with Apple's Repair Assistant in System Settings > General > About > Parts & Service (Apple silicon, macOS Tahoe 26 or later)
- [Keyboard sound apps for Mac](${link('/blog/mac-keyboard-sound-apps')}): Mechvibes, Keybit, Kiiwi, Klack and Thock compared by price, sounds and permissions, checked on each app's own site
- [Mac lid sound apps compared](${link('/blog/mac-lid-sound-apps-compared')}): LidShutter, SoundsMac, Lidio, Noisy Laptop, Maclap, Lidtone, TapNoise, Crack, RustyMac, SlapMyMac, ShutIt, Shut., FartScrollLid and Lidcordion side by side
- [MacBook lid sound effects: all 22 LidShutter sounds](${link('/blog/sounds-made-in-code')}): every open and close sound by name, and how each is built in code
- [Privacy policy](${link('/privacy')}): exactly what the app and the website collect
- [Refund policy](${link('/refund')}): 7-day refund
- [Terms of use](${link('/terms')}): license and use
- [Support](${link('/support')}): contact and feedback

## Tools

- [MacBook Speaker Test](${link('/tools/macbook-speaker-test')}): Test your MacBook speakers in your browser. Play left, right and both channels, run a frequency sweep, and find out what crackling or buzzing can mean.

## Optional

- [Full text for AI assistants](${link('/llms-full.txt')}): all of the above with every FAQ answer
`;

export const llmsFullTxt = () => `# ${site.name}

> ${site.description}

## Key facts

${facts()}

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Pricing in detail

One Mac: ${formatUsd(regularUsd)}.

Mac packs (one key, several Macs): ${pricing.packs.map((p) => `${p.macs} Macs for ${formatUsd(p.usd)} (${per(p.usd, p.macs)} per Mac)`).join('; ')}.

Prices are in US dollars and charged once.

## Links

- Website: ${link('/')}
- Changelog: ${link('/changelog')}
- Privacy policy: ${link('/privacy')}
- Support: ${site.supportEmail}
`;
