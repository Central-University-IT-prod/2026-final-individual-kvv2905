export type SoundEvent =
  | "correct"
  | "incorrect"
  | "timeout"
  | "special"
  | "win"
  | "question-open"
  | "question-close"
  | "buzz"
  | "bid"
  | "pass";

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }

  if (audioContext) {
    return audioContext;
  }

  const Context =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!Context) {
    return null;
  }

  audioContext = new Context();

  return audioContext;
}

interface ToneStep {
  frequency: number;
  duration: number;
}

const TONE_SEQUENCES: Record<SoundEvent, ToneStep[]> = {
  correct: [
    { frequency: 660, duration: 0.08 },
    { frequency: 880, duration: 0.1 }
  ],
  incorrect: [
    { frequency: 260, duration: 0.11 },
    { frequency: 190, duration: 0.16 }
  ],
  timeout: [{ frequency: 320, duration: 0.2 }],
  special: [
    { frequency: 520, duration: 0.08 },
    { frequency: 700, duration: 0.08 },
    { frequency: 520, duration: 0.08 }
  ],
  win: [
    { frequency: 660, duration: 0.08 },
    { frequency: 830, duration: 0.1 },
    { frequency: 1040, duration: 0.14 }
  ],
  "question-open": [
    { frequency: 500, duration: 0.05 },
    { frequency: 620, duration: 0.06 }
  ],
  "question-close": [
    { frequency: 620, duration: 0.05 },
    { frequency: 460, duration: 0.07 }
  ],
  buzz: [{ frequency: 980, duration: 0.07 }],
  bid: [
    { frequency: 420, duration: 0.05 },
    { frequency: 540, duration: 0.05 }
  ],
  pass: [{ frequency: 280, duration: 0.08 }]
};

function getToneSequence(event: SoundEvent): ToneStep[] {
  return TONE_SEQUENCES[event];
}

export async function unlockAudioContext(): Promise<void> {
  const context = getAudioContext();

  if (!context) {
    return;
  }

  if (context.state === "suspended") {
    await context.resume();
  }
}

function playTone(context: AudioContext, step: ToneStep, volume: number, offset: number): void {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + offset;
  const end = start + step.duration;
  const targetVolume = Math.min(Math.max(volume, 0), 1) * 0.2;

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(step.frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(targetVolume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(end + 0.01);
}

export function playGameSound(event: SoundEvent, volume: number): void {
  const context = getAudioContext();

  if (!context || volume <= 0) {
    return;
  }

  if (context.state === "suspended") {
    void context.resume().then(() => {
      playGameSound(event, volume);
    });
    return;
  }

  const sequence = getToneSequence(event);
  let offset = 0;

  for (const step of sequence) {
    playTone(context, step, volume, offset);
    offset += step.duration + 0.02;
  }
}
