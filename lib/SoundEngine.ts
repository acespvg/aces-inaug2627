// Web Audio API & Authentic Sample Audio Engine for ACES Inauguration
// Incorporates high-fidelity rocket launch, deep earth rumble, cinematic arrival sounds, and smooth cosmic twirl sweeps

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private thrusterSource: AudioBufferSourceNode | null = null;
  private thrusterGain: GainNode | null = null;
  
  // Audio elements for authentic master tracks
  private launchAudio: HTMLAudioElement | null = null;
  private rumbleAudio: HTMLAudioElement | null = null;
  private arrivalAudio: HTMLAudioElement | null = null;
  private earthsongAudio: HTMLAudioElement | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      const unlockAudio = () => {
        this.init();
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume();
        }
      };
      window.addEventListener("pointerdown", unlockAudio, { passive: true });
      window.addEventListener("click", unlockAudio, { passive: true });
      window.addEventListener("keydown", unlockAudio, { passive: true });
      window.addEventListener("touchstart", unlockAudio, { passive: true });
    }
  }

  public init() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    // Lazy load audio samples
    if (!this.launchAudio) {
      this.launchAudio = new Audio("/sounds/rocket-launch.mp3");
      this.launchAudio.volume = 0.85;
      this.launchAudio.preload = "auto";
    }
    if (!this.rumbleAudio) {
      this.rumbleAudio = new Audio("/sounds/earth-rumble.mp3");
      this.rumbleAudio.loop = true;
      this.rumbleAudio.volume = 0.65;
      this.rumbleAudio.preload = "auto";
    }
    if (!this.arrivalAudio) {
      this.arrivalAudio = new Audio("/sounds/year-arrival.mp3");
      this.arrivalAudio.volume = 0.90;
      this.arrivalAudio.preload = "auto";
    }
    if (!this.earthsongAudio) {
      this.earthsongAudio = new Audio("/sounds/earthsong.mp3");
      this.earthsongAudio.volume = 0.70;
      this.earthsongAudio.preload = "auto";
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      if (this.launchAudio) this.launchAudio.muted = true;
      if (this.rumbleAudio) this.rumbleAudio.muted = true;
      if (this.arrivalAudio) this.arrivalAudio.muted = true;
      if (this.earthsongAudio) this.earthsongAudio.muted = true;
      if (this.thrusterGain && this.ctx) {
        this.thrusterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      }
    } else {
      if (this.launchAudio) this.launchAudio.muted = false;
      if (this.rumbleAudio) this.rumbleAudio.muted = false;
      if (this.arrivalAudio) this.arrivalAudio.muted = false;
      if (this.earthsongAudio) this.earthsongAudio.muted = false;
    }
  }

  public getMuted() {
    return this.isMuted;
  }

  public toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  /**
   * Soft pneumatic valve release / air depressurization
   */
  public playPneumaticHiss(duration = 0.22, volume = 0.25) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, t);
    filter.frequency.exponentialRampToValueAtTime(450, t + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(t);
    noise.stop(t + duration);
  }

  /**
   * High-tech radar comms chirp for checklist items
   */
  public playChecklistTick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1320, t);
    osc.frequency.exponentialRampToValueAtTime(1760, t + 0.05);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.06);

    this.playPneumaticHiss(0.12, 0.12);
  }

  /**
   * Realistic mechanical flip cover / switch sound
   */
  public playMechanicalClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(90, t + 0.06);

    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.06);

    this.playPneumaticHiss(0.16, 0.18);
  }

  /**
   * Heavy physical industrial punch sound (Deep cinematic thud + pneumatic clunk)
   */
  public playPunchButton() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    // 1. Deep cinematic sub-bass impact (45Hz -> 20Hz)
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();

    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(95, t);
    subOsc.frequency.exponentialRampToValueAtTime(24, t + 0.45);

    subGain.gain.setValueAtTime(0.85, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

    subOsc.connect(subGain);
    subGain.connect(this.ctx.destination);

    subOsc.start(t);
    subOsc.stop(t + 0.45);

    // 2. Heavy metallic actuator clunk
    const clunkOsc = this.ctx.createOscillator();
    const clunkGain = this.ctx.createGain();

    clunkOsc.type = "triangle";
    clunkOsc.frequency.setValueAtTime(220, t);
    clunkOsc.frequency.exponentialRampToValueAtTime(45, t + 0.09);

    clunkGain.gain.setValueAtTime(0.4, t);
    clunkGain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

    clunkOsc.connect(clunkGain);
    clunkGain.connect(this.ctx.destination);

    clunkOsc.start(t);
    clunkOsc.stop(t + 0.09);

    // 3. Pneumatic exhaust release
    setTimeout(() => {
      this.playPneumaticHiss(0.28, 0.35);
    }, 30);
  }

  /**
   * Deep space turbine wind-up
   */
  public playTurbineWindup() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(65, t);
    osc.frequency.exponentialRampToValueAtTime(440, t + 3.1);

    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.28, t + 2.6);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 3.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 3.2);
  }

  /**
   * Distinct Countdown Beep
   */
  public playCountdownBeep(high = false) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(high ? 1046.5 : 523.25, t);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.22);
  }

  /**
   * Authentic Rocket Launch Ignition Blast (Sample Audio + Sub-bass shockwave)
   */
  public playIgnitionBlast() {
    if (this.isMuted) return;
    this.init();

    // Play real rocket launch audio sample
    if (this.launchAudio) {
      try {
        this.launchAudio.currentTime = 0;
        this.launchAudio.play().catch(() => {});
      } catch {}
    }

    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + 1.4);

    gain.gain.setValueAtTime(0.85, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 1.4);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 1.4);

    this.playPneumaticHiss(0.5, 0.4);
    this.startRocketRumble(0.75);
  }

  /**
   * Authentic continuous deep Earth / Rocket Rumble loop
   */
  public startRocketRumble(intensity = 0.65) {
    if (this.isMuted) return;
    this.init();

    if (this.rumbleAudio) {
      try {
        this.rumbleAudio.volume = Math.min(intensity, 1.0);
        this.rumbleAudio.play().catch(() => {});
      } catch {}
    }

    if (!this.ctx) return;
    this.stopRocketRumble();

    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      output[i] = (b0 + b1 + b2) * 0.6;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(160, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(intensity, this.ctx.currentTime + 0.6);

    noise.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();

    this.thrusterSource = noise;
    this.thrusterGain = gain;
  }

  public stopRocketRumble() {
    if (this.rumbleAudio) {
      try {
        this.rumbleAudio.pause();
        this.rumbleAudio.currentTime = 0;
      } catch {}
    }

    if (!this.ctx || !this.thrusterGain || !this.thrusterSource) return;
    try {
      this.thrusterGain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
      setTimeout(() => {
        try {
          this.thrusterSource?.stop();
          this.thrusterSource?.disconnect();
          this.thrusterSource = null;
        } catch {}
      }, 450);
    } catch {}
  }

  /**
   * 🌟 Ultra-Smooth Cinematic Cosmic Twirl & Gravitational Warp Sound (360° Globe Revolution)
   */
  public playTimeTravelWarp() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const duration = 2.4;

    // ── Layer 1: Smooth Atmospheric Pink Noise Solar Wind Whoosh ──
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.055;
      b1 = 0.99332 * b1 + white * 0.075;
      b2 = 0.96900 * b2 + white * 0.153;
      output[i] = (b0 + b1 + b2) * 0.7;
    }
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.Q.setValueAtTime(2.5, t);
    noiseFilter.frequency.setValueAtTime(220, t);
    noiseFilter.frequency.exponentialRampToValueAtTime(950, t + duration * 0.5);
    noiseFilter.frequency.exponentialRampToValueAtTime(180, t + duration);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, t);
    noiseGain.gain.linearRampToValueAtTime(0.35, t + duration * 0.45);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    noiseSource.start(t);
    noiseSource.stop(t + duration);

    // ── Layer 2: Smooth Sub-bass Gravitational Dip & Swell ──
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(55, t);
    subOsc.frequency.exponentialRampToValueAtTime(92, t + duration * 0.5);
    subOsc.frequency.exponentialRampToValueAtTime(42, t + duration);

    subGain.gain.setValueAtTime(0.01, t);
    subGain.gain.linearRampToValueAtTime(0.32, t + duration * 0.45);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    subOsc.connect(subGain);
    subGain.connect(this.ctx.destination);
    subOsc.start(t);
    subOsc.stop(t + duration);

    // ── Layer 3: Ethereal Shimmering Cosmic Harmonics (A4 -> C#5 -> E5 -> A5) ──
    const harmonics = [440, 554.37, 659.25, 880];
    harmonics.forEach((freq, idx) => {
      const harmOsc = this.ctx!.createOscillator();
      const harmGain = this.ctx!.createGain();
      const offset = idx * 0.22;

      harmOsc.type = "sine";
      harmOsc.frequency.setValueAtTime(freq * 0.75, t + offset);
      harmOsc.frequency.exponentialRampToValueAtTime(freq * 1.25, t + offset + 0.6);
      harmOsc.frequency.exponentialRampToValueAtTime(freq, t + offset + 1.2);

      harmGain.gain.setValueAtTime(0.001, t + offset);
      harmGain.gain.linearRampToValueAtTime(0.08, t + offset + 0.3);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, t + offset + 1.2);

      harmOsc.connect(harmGain);
      harmGain.connect(this.ctx!.destination);
      harmOsc.start(t + offset);
      harmOsc.stop(t + offset + 1.2);
    });
  }

  public playOrbitWhoosh() {
    this.playTimeTravelWarp();
  }

  /**
   * 🌟 Authentic WhatsApp Arrival / Landing Audio Track when landing on globe & after every revolution
   */
  public playYearArrivalChime() {
    if (this.isMuted) return;
    this.init();

    // 1. Play the authentic WhatsApp arrival audio sample
    if (this.arrivalAudio) {
      try {
        this.arrivalAudio.currentTime = 0;
        this.arrivalAudio.play().catch(() => {});
      } catch {}
    }

    if (!this.ctx) return;

    // 2. Layer with subtle crystal space harmony
    const chords = [523.25, 659.25, 783.99, 1046.5];
    chords.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0.18, this.ctx!.currentTime + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx!.currentTime + idx * 0.08 + 1.2);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.start(this.ctx!.currentTime + idx * 0.08);
      osc.stop(this.ctx!.currentTime + idx * 0.08 + 1.2);
    });
  }

  /**
   * Inauguration Fanfare for 2026-27
   */
  public playFinaleFanfare() {
    if (this.isMuted) return;
    this.init();

    // Play Earthsong soundtrack
    if (this.earthsongAudio) {
      try {
        this.earthsongAudio.currentTime = 0;
        this.earthsongAudio.play().catch(() => {});
      } catch {}
    }

    if (!this.ctx) return;

    const chords = [
      { f: 523.25, t: 0 },
      { f: 659.25, t: 0.12 },
      { f: 783.99, t: 0.24 },
      { f: 1046.5, t: 0.4 },
      { f: 1318.51, t: 0.55 },
    ];

    chords.forEach(({ f, t }) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(f, this.ctx!.currentTime + t);

      gain.gain.setValueAtTime(0.14, this.ctx!.currentTime + t);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx!.currentTime + t + 2.0);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.start(this.ctx!.currentTime + t);
      osc.stop(this.ctx!.currentTime + t + 2.0);
    });
  }
}

export const sound = new SoundEngine();
