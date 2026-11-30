(function (root) {
  'use strict';

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    _ensureCtx() {
      if (this.muted) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      return this.muted;
    }

    toggleMute() {
      return this.setMuted(!this.muted);
    }

    _tone({ freq = 440, endFreq = null, duration = 0.12, type = 'sine', gain = 0.12, delay = 0 }) {
      const ctx = this._ensureCtx();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }

      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.exponentialRampToValueAtTime(gain, now + 0.015);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(amp);
      amp.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    click() {
      this._tone({ freq: 520, endFreq: 380, duration: 0.045, type: 'triangle', gain: 0.07 });
    }

    tick(speedFactor = 1) {
      const freq = 640 + Math.min(400, speedFactor * 180);
      this._tone({ freq, endFreq: 260, duration: 0.035, type: 'triangle', gain: 0.09 });
    }

    spinLand() {
      this._tone({ freq: 523.25, duration: 0.12, type: 'triangle', gain: 0.14, delay: 0 });
      this._tone({ freq: 659.25, duration: 0.12, type: 'triangle', gain: 0.14, delay: 0.09 });
      this._tone({ freq: 783.99, duration: 0.26, type: 'sine', gain: 0.16, delay: 0.18 });
    }

    correct() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this._tone({ freq: n, duration: 0.16, type: 'sine', gain: 0.13, delay: idx * 0.075 });
      });
    }

    wrong() {
      this._tone({ freq: 240, endFreq: 170, duration: 0.18, type: 'sawtooth', gain: 0.08, delay: 0 });
      this._tone({ freq: 185, endFreq: 130, duration: 0.24, type: 'sawtooth', gain: 0.08, delay: 0.16 });
    }

    timerWarn() {
      this._tone({ freq: 880, duration: 0.09, type: 'sine', gain: 0.1, delay: 0 });
    }

    timerDone() {
      [784, 659.25, 784, 1046.5].forEach((freq, i) => {
        this._tone({ freq, duration: 0.25, type: 'triangle', gain: 0.16, delay: i * 0.22 });
      });
    }

    victory() {
      const melody = [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5];
      melody.forEach((freq, i) => {
        this._tone({
          freq,
          duration: i === melody.length - 1 ? 0.45 : 0.14,
          type: 'triangle',
          gain: 0.15,
          delay: i * 0.11
        });
      });
    }
  }

  root.SoundFX = new SoundEngine();
})(typeof globalThis !== 'undefined' ? globalThis : this);
