/**
 * heritageX - Web Audio API Synthesizer & Sound Effects Manager
 * Pure Web Audio synthesized traditional sounds, tanpura ambient drones, chimes, dice rolls, coin drops & victory fanfares.
 */

class AudioManager {
  constructor() {
    this.audioCtx = null;
    this.sfxEnabled = true;
    this.musicEnabled = true;
    this.ambientOsc1 = null;
    this.ambientOsc2 = null;
    this.ambientGain = null;
    this.isMusicPlaying = false;
  }

  initContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startAmbientMusic();
    } else {
      this.stopAmbientMusic();
    }
  }

  // Traditional Tanpura Ambient Drone (Sa-Pa Drone in C#)
  startAmbientMusic() {
    if (!this.musicEnabled || this.isMusicPlaying) return;
    this.initContext();
    if (!this.audioCtx) return;

    try {
      const now = this.audioCtx.currentTime;
      this.ambientGain = this.audioCtx.createGain();
      this.ambientGain.gain.setValueAtTime(0.08, now);
      this.ambientGain.connect(this.audioCtx.destination);

      // Root drone (Db/C#1 ~ 69.3 Hz)
      this.ambientOsc1 = this.audioCtx.createOscillator();
      this.ambientOsc1.type = 'triangle';
      this.ambientOsc1.frequency.setValueAtTime(138.59, now); // C#3

      // Fifth drone (Ab/G# ~ 103.8 Hz)
      this.ambientOsc2 = this.audioCtx.createOscillator();
      this.ambientOsc2.type = 'sine';
      this.ambientOsc2.frequency.setValueAtTime(207.65, now); // G#3

      // Sub-bass drone
      this.subOsc = this.audioCtx.createOscillator();
      this.subOsc.type = 'sine';
      this.subOsc.frequency.setValueAtTime(69.30, now); // C#2

      this.ambientOsc1.connect(this.ambientGain);
      this.ambientOsc2.connect(this.ambientGain);
      this.subOsc.connect(this.ambientGain);

      this.ambientOsc1.start();
      this.ambientOsc2.start();
      this.subOsc.start();

      this.isMusicPlaying = true;
    } catch (e) {
      console.warn('Audio Ambient error:', e);
    }
  }

  stopAmbientMusic() {
    if (this.ambientOsc1) {
      try { this.ambientOsc1.stop(); } catch(e){}
      this.ambientOsc1 = null;
    }
    if (this.ambientOsc2) {
      try { this.ambientOsc2.stop(); } catch(e){}
      this.ambientOsc2 = null;
    }
    if (this.subOsc) {
      try { this.subOsc.stop(); } catch(e){}
      this.subOsc = null;
    }
    this.isMusicPlaying = false;
  }

  // Sound Effect: 3D Pasa Dice Roll clatter
  playDiceRoll() {
    if (!this.sfxEnabled) return;
    this.initContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const clicks = 6;
    for (let i = 0; i < clicks; i++) {
      const time = now + i * 0.06 + (Math.random() * 0.02);
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(150 + Math.random() * 300, time);
      
      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
      
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      
      osc.start(time);
      osc.stop(time + 0.04);
    }
  }

  // Sound Effect: Token Step / Footstep chime
  playStep() {
    if (!this.sfxEnabled) return;
    this.initContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now); // A4 note
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Sound Effect: Heritage Coin Drop / Points Chime
  playCoinSound() {
    if (!this.sfxEnabled) return;
    this.initContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const freqs = [987.77, 1318.51, 1567.98, 1975.53]; // B5, E6, G6, B6 bell arpeggio
    
    freqs.forEach((freq, idx) => {
      const time = now + idx * 0.06;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.25, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(time);
      osc.stop(time + 0.3);
    });
  }

  // Sound Effect: Correct Answer Fanfare
  playCorrectSound() {
    if (!this.sfxEnabled) return;
    this.initContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    // Harmonious major chord fanfare (C5 - E5 - G5 - C6)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    
    notes.forEach((freq, i) => {
      const time = now + i * 0.08;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(time);
      osc.stop(time + 0.4);
    });
  }

  // Sound Effect: Wrong Answer (Soft low descent chime)
  playWrongSound() {
    if (!this.sfxEnabled) return;
    this.initContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.linearRampToValueAtTime(130, now + 0.35);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  // Sound Effect: Victory Grand Royal Celebration
  playVictoryFanfare() {
    if (!this.sfxEnabled) return;
    this.initContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    // Royal Indian Shenai/Trumpet Celebration Sequence
    const sequence = [
      { f: 523.25, t: 0, d: 0.15 },    // C5
      { f: 659.25, t: 0.15, d: 0.15 }, // E5
      { f: 783.99, t: 0.30, d: 0.15 }, // G5
      { f: 1046.50, t: 0.45, d: 0.4 }, // C6
      { f: 880.00, t: 0.90, d: 0.2 },  // A5
      { f: 1046.50, t: 1.10, d: 0.8 }  // C6 grand hold
    ];

    sequence.forEach(note => {
      const time = now + note.t;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, time);

      gain.gain.setValueAtTime(0.35, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + note.d);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(time);
      osc.stop(time + note.d);
    });

    this.playCoinSound();
  }
}

export const audioManager = new AudioManager();
