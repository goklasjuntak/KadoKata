// Synthesizes a gentle music-box style Christmas melody using Web Audio API
// Zero external MP3 dependencies, works 100% offline & statically.

const NOTE_FREQ = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

const MELODIES = {
  wish: [
    ['D4', 0.35],
    ['G4', 0.35],
    ['G4', 0.18],
    ['A4', 0.18],
    ['G4', 0.18],
    ['F4', 0.18],
    ['E4', 0.35],
    ['E4', 0.35],
    ['E4', 0.35],
    ['A4', 0.35],
    ['A4', 0.18],
    ['B4', 0.18],
    ['A4', 0.18],
    ['G4', 0.18],
    ['F4', 0.35],
    ['D4', 0.35],
    ['D4', 0.35],
    ['B4', 0.35],
    ['B4', 0.18],
    ['C5', 0.18],
    ['B4', 0.18],
    ['A4', 0.18],
    ['G4', 0.35],
    ['E4', 0.35],
    ['D4', 0.18],
    ['D4', 0.18],
    ['E4', 0.35],
    ['A4', 0.35],
    ['F4', 0.35],
    ['G4', 0.75],
  ],
  silent: [
    ['G4', 0.55],
    ['A4', 0.2],
    ['G4', 0.35],
    ['E4', 0.9],
    ['G4', 0.55],
    ['A4', 0.2],
    ['G4', 0.35],
    ['E4', 0.9],
    ['D5', 0.65],
    ['D5', 0.35],
    ['B4', 0.95],
    ['C5', 0.65],
    ['C5', 0.35],
    ['G4', 0.95],
    ['A4', 0.6],
    ['A4', 0.35],
    ['C5', 0.5],
    ['B4', 0.25],
    ['A4', 0.35],
    ['G4', 0.55],
    ['A4', 0.25],
    ['G4', 0.35],
    ['E4', 1.0],
  ],
};

class MusicBoxPlayer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timerId = null;
    this.noteIndex = 0;
    this.currentMelodyId = 'wish';
  }

  playNote(freq, duration) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Music box bell-like envelope
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.4);
  }

  start(melodyId = 'wish') {
    if (melodyId === 'none') {
      this.stop();
      return;
    }
    this.stop();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.currentMelodyId = MELODIES[melodyId] ? melodyId : 'wish';
    this.isPlaying = true;
    this.noteIndex = 0;
    this.scheduleNext();
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const notes = MELODIES[this.currentMelodyId];
    const [note, dur] = notes[this.noteIndex];
    const freq = NOTE_FREQ[note];
    if (freq) {
      this.playNote(freq, dur);
    }

    this.noteIndex = (this.noteIndex + 1) % notes.length;
    const pauseMs = this.noteIndex === 0 ? 1200 : dur * 1000;
    this.timerId = setTimeout(() => this.scheduleNext(), pauseMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const musicBox = new MusicBoxPlayer();
