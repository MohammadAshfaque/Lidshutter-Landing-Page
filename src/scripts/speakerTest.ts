// The MacBook speaker test: plays tones made in the browser on the left, right or both channels, and a frequency sweep.

export type Channel = 'left' | 'right' | 'both';
export interface Step {
  channel: Channel;
  /** Seconds from the start of the test. */
  at: number;
  duration: number;
  from: number;
  to: number;
}

export const TONE_HZ = 440;
const FADE = 0.02;

export const tone = (channel: Channel, at = 0): Step => ({ channel, at, duration: 2, from: TONE_HZ, to: TONE_HZ });
export const sequence = (): Step[] => [tone('left', 0), tone('right', 2.5), tone('both', 5)];

/** The pitch of a step `t` seconds after it began. */
export const frequencyAt = (s: Step, t: number) => s.from * (s.to / s.from) ** (Math.min(Math.max(t, 0), s.duration) / s.duration);

/** Connects one step to `master`. Each side is routed by hand, so a left tone never leaks into the right speaker. */
export function playStep(ctx: BaseAudioContext, master: AudioNode, step: Step, t0: number, mono: boolean) {
  const start = t0 + step.at;
  const end = start + step.duration;
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(step.from, start);
  if (step.to !== step.from) osc.frequency.exponentialRampToValueAtTime(step.to, end);

  // Short fades, so starting and stopping don't click.
  const envelope = ctx.createGain();
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(1, start + FADE);
  envelope.gain.setValueAtTime(1, end - FADE);
  envelope.gain.linearRampToValueAtTime(0, end);
  osc.connect(envelope);

  const nodes: AudioNode[] = [osc, envelope];
  if (mono) envelope.connect(master);
  else {
    const merger = ctx.createChannelMerger(2);
    if (step.channel !== 'right') envelope.connect(merger, 0, 0);
    if (step.channel !== 'left') envelope.connect(merger, 0, 1);
    merger.connect(master);
    nodes.push(merger);
  }
  osc.start(start);
  osc.stop(end);
  return { osc, envelope, disconnect: () => nodes.forEach((n) => n.disconnect()) };
}

const SWEEPS: Record<string, [number, number, number]> = {
  full: [20, 20000, 20],
  low: [20, 250, 8],
  middle: [250, 2000, 8],
  high: [2000, 20000, 8],
};

const hz = (n: number) => `${Math.round(n).toLocaleString('en-US')} Hz`;
const NAMES: Record<Channel, string> = { left: 'left channel', right: 'right channel', both: 'both channels' };

export function setup(root: HTMLElement) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-test]')];
  const stopButton = $<HTMLButtonElement>('[data-stop]');
  const volume = $<HTMLInputElement>('[data-volume]');
  const volumeText = $('[data-volume-text]');
  const sweepChannel = $<HTMLSelectElement>('[data-sweep-channel]');
  const sweepRange = $<HTMLSelectElement>('[data-sweep-range]');
  const status = $('[data-status]');
  const live = $('[data-live]');
  const note = $('[data-note]');

  const Ctx: typeof AudioContext | undefined = window.AudioContext ?? (window as any).webkitAudioContext;
  if (!Ctx) {
    buttons.forEach((b) => (b.disabled = true));
    note.textContent = 'This browser does not support the Web Audio API. Try a current version of Safari, Chrome or Firefox.';
    return;
  }

  let ctx: AudioContext | undefined;
  let master: GainNode;
  /** Goes up with every press and stop, so an older test can never change what a newer one shows. */
  let run = 0;
  let playing: { parts: ReturnType<typeof playStep>[]; steps: Step[]; t0: number; kind: string } | undefined;
  let frame = 0;

  // The visible line can change many times a second; screen readers only hear the start and the end.
  const show = (text: string, announce = true) => {
    status.textContent = text;
    if (announce) live.textContent = text;
  };
  const light = (channel?: Channel, kind?: string) => {
    root.dataset.channel = channel ?? '';
    buttons.forEach((b) => b.classList.toggle('is-on', !!kind && b.dataset.test === kind));
  };
  const level = () => Number(volume.value) / 100;

  function currentStep() {
    if (!ctx || !playing) return;
    const t = ctx.currentTime - playing.t0;
    return { t, step: playing.steps.find((s) => t >= s.at && t < s.at + s.duration) };
  }

  function halt() {
    run++;
    cancelAnimationFrame(frame);
    if (!playing || !ctx) return;
    const now = ctx.currentTime;
    for (const p of playing.parts) {
      p.envelope.gain.cancelScheduledValues(now);
      p.envelope.gain.setValueAtTime(p.envelope.gain.value, now);
      p.envelope.gain.linearRampToValueAtTime(0, now + FADE);
      p.osc.stop(now + FADE);
    }
    playing = undefined;
  }

  function stop() {
    const was = playing?.kind;
    const at = currentStep();
    halt();
    light();
    if (!was) return show('Stopped');
    show(was === 'sweep' && at?.step ? `Stopped at about ${hz(frequencyAt(at.step, at.t - at.step.at))}` : 'Stopped');
  }

  async function play(kind: string) {
    halt();
    const mine = run;
    note.textContent = '';
    try {
      if (!ctx) {
        ctx = new Ctx!();
        master = ctx.createGain();
        master.gain.value = level();
        master.connect(ctx.destination);
      }
      // A blocked context can wait forever, so give up after a second and a half.
      if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 1500))]);
    } catch {
      /* shown below */
    }
    if (mine !== run) return;
    if (!ctx || ctx.state !== 'running') {
      light();
      show('Not playing');
      note.textContent = 'The browser blocked the sound. Press the test button again and check that this tab is not muted.';
      return;
    }

    const mono = ctx.destination.maxChannelCount < 2;
    if (!mono) {
      ctx.destination.channelCount = 2;
      ctx.destination.channelCountMode = 'explicit';
    }
    buttons.filter((b) => b.dataset.test === 'left' || b.dataset.test === 'right').forEach((b) => (b.disabled = mono));
    for (const o of sweepChannel.options) o.disabled = mono && o.value !== 'both';
    const notes: string[] = [];
    if (mono) {
      sweepChannel.value = 'both';
      notes.push('Your current audio output has only one channel, so left and right cannot be tested separately.');
      if (kind === 'left' || kind === 'right') {
        light();
        show('Not playing');
        note.textContent = notes[0];
        return;
      }
    }
    if (level() === 0) notes.push('The test volume is 0. Raise the volume to hear it.');

    let steps: Step[];
    if (kind === 'sweep') {
      const [from, top, duration] = SWEEPS[sweepRange.value];
      const limit = Math.floor(ctx.sampleRate * 0.5 * 0.95);
      const to = top >= ctx.sampleRate / 2 ? limit : top;
      if (to !== top) notes.push(`Your audio output can’t play ${hz(top)}, so this sweep ends at ${hz(to)}.`);
      steps = [{ channel: sweepChannel.value as Channel, at: 0, duration, from, to }];
    } else if (kind === 'sequence') steps = mono ? [tone('both')] : sequence();
    else steps = [tone(kind as Channel)];
    note.textContent = notes.join(' ');

    // Starts just after the previous test has faded out.
    const t0 = ctx.currentTime + 0.05;
    const parts = steps.map((s) => playStep(ctx!, master, s, t0, mono));
    parts.forEach((p) => (p.osc.onended = p.disconnect));
    parts.at(-1)!.osc.onended = () => {
      parts.at(-1)!.disconnect();
      if (mine !== run) return;
      halt();
      light();
      show('Test finished');
    };
    playing = { parts, steps, t0, kind };

    let last: Step | undefined;
    const tick = () => {
      if (mine !== run) return;
      const step = currentStep()?.step;
      if (step) {
        light(step.channel, kind);
        const f = hz(frequencyAt(step, currentStep()!.t - step.at));
        show(kind === 'sweep' ? `Playing sweep: ${f}` : `Playing ${NAMES[step.channel]}: ${f}`, step !== last);
      } else if (last) light(undefined, kind);
      last = step;
      frame = requestAnimationFrame(tick);
    };
    light(undefined, kind);
    tick();
  }

  buttons.forEach((b) => b.addEventListener('click', () => void play(b.dataset.test!)));
  stopButton.addEventListener('click', stop);
  volume.addEventListener('input', () => {
    volumeText.textContent = `${volume.value}%`;
    if (!ctx) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(level(), now + FADE);
  });
  const settingChanged = () => playing?.kind === 'sweep' && stop();
  sweepChannel.addEventListener('change', settingChanged);
  sweepRange.addEventListener('change', settingChanged);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && playing && stop());
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && playing && stop());
  window.addEventListener('pagehide', () => playing && stop());
}
