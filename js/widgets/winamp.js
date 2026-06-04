/**
 * Winamp Retro Audio Player Widget Logic
 * Programmatically synthesizes retro chiptunes using Web Audio API so no audio file downloads are required.
 */

class RetroWinamp {
  constructor(windowNode) {
    this.windowNode = windowNode;
    
    // UI Elements
    this.playBtn = windowNode.querySelector('#winamp-play');
    this.pauseBtn = windowNode.querySelector('#winamp-pause');
    this.stopBtn = windowNode.querySelector('#winamp-stop');
    this.volumeSlider = windowNode.querySelector('#winamp-volume');
    this.timeDisplay = windowNode.querySelector('#winamp-time-display');
    this.titleDisplay = windowNode.querySelector('#winamp-title-display');
    this.visualizerContainer = windowNode.querySelector('.winamp-visualizer');

    // Audio State
    this.isPlaying = false;
    this.isPaused = false;
    this.elapsedSeconds = 0;
    this.timeCounterInterval = null;
    this.volume = 0.5; // Default 50%
    
    // Synth details
    this.synthSequence = null;
    this.currentStep = 0;
    this.tempo = 130; // BPM
    this.audioContext = null;
    this.masterGainNode = null;
    
    // Track List database
    this.tracks = [
      { name: "1. 8-Bit Cyber Odyssey", bpm: 135, scale: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25] },
      { name: "2. Retro Wave Arpeggiator", bpm: 120, scale: [196.00, 220.00, 246.94, 261.63, 293.66, 329.63, 392.00, 440.00] }
    ];
    this.currentTrackIndex = 0;

    this.init();
  }

  init() {
    this.titleDisplay.textContent = this.tracks[this.currentTrackIndex].name;
    
    // Control click listeners
    this.playBtn.addEventListener('click', () => this.play());
    this.pauseBtn.addEventListener('click', () => this.pause());
    this.stopBtn.addEventListener('click', () => this.stop());
    
    this.volumeSlider.addEventListener('input', (e) => {
      this.volume = parseFloat(e.target.value);
      if (this.masterGainNode) {
        this.masterGainNode.gain.setValueAtTime(this.volume * 0.1, this.audioContext.currentTime); // Limit max volume to protect ears
      }
    });

    // Create a mock animated visualizer shelf
    this.setupMockVisualizer();
  }

  setupMockVisualizer() {
    this.visualizerContainer.innerHTML = '';
    this.visualizerContainer.style.cssText = 'display:flex;align-items:end;gap:2px;height:24px;width:76px;background:#000;border:1px solid #333;padding:2px;overflow:hidden;';
    
    // Render 10 visual bars
    this.bars = [];
    for (let i = 0; i < 10; i++) {
      const bar = document.createElement('div');
      bar.style.cssText = 'flex-grow:1;background:#00ff00;height:0%;transition:height 0.1s ease;';
      this.visualizerContainer.appendChild(bar);
      this.bars.push(bar);
    }
  }

  animateVisuals() {
    if (!this.isPlaying || this.isPaused) {
      this.bars.forEach(b => b.style.height = '0%');
      return;
    }
    
    this.bars.forEach(b => {
      const h = Math.floor(Math.random() * 85) + 15; // Random heights while playing
      b.style.height = `${h}%`;
    });
    
    this.visualAnimFrame = requestAnimationFrame(() => this.animateVisuals());
  }

  play() {
    if (this.isPlaying && !this.isPaused) return;

    // Initialize audio context lazily on user gesture
    if (!this.audioContext) {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioCtxClass();
      this.masterGainNode = this.audioContext.createGain();
      this.masterGainNode.gain.setValueAtTime(this.volume * 0.1, this.audioContext.currentTime);
      this.masterGainNode.connect(this.audioContext.destination);
    }

    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    this.isPlaying = true;
    this.isPaused = false;
    
    this.playBtn.classList.add('pressed');
    this.pauseBtn.classList.remove('pressed');

    // Start Synthesizer Engine loop
    this.startSynth();

    // Start timer incrementer
    if (!this.timeCounterInterval) {
      this.timeCounterInterval = setInterval(() => {
        this.elapsedSeconds++;
        const mins = Math.floor(this.elapsedSeconds / 60);
        const secs = this.elapsedSeconds % 60;
        this.timeDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }, 1000);
    }

    // Start Visualizer
    this.animateVisuals();
  }

  pause() {
    if (!this.isPlaying || this.isPaused) return;

    this.isPaused = true;
    this.pauseBtn.classList.add('pressed');
    this.playBtn.classList.remove('pressed');

    // Suspend synthesizing
    clearInterval(this.synthInterval);
    
    // Pause timer updates
    clearInterval(this.timeCounterInterval);
    this.timeCounterInterval = null;

    cancelAnimationFrame(this.visualAnimFrame);
    this.bars.forEach(b => b.style.height = '0%');
  }

  stop() {
    this.isPlaying = false;
    this.isPaused = false;
    this.elapsedSeconds = 0;
    this.timeDisplay.textContent = '00:00';
    
    this.playBtn.classList.remove('pressed');
    this.pauseBtn.classList.remove('pressed');

    // Stop synth scheduler
    clearInterval(this.synthInterval);
    clearInterval(this.timeCounterInterval);
    this.timeCounterInterval = null;

    cancelAnimationFrame(this.visualAnimFrame);
    this.bars.forEach(b => b.style.height = '0%');
  }

  // --- Retro Chiptune Loop Generator ---
  startSynth() {
    const track = this.tracks[this.currentTrackIndex];
    const stepDuration = 60 / track.bpm / 2; // Eighth notes
    this.currentStep = 0;

    const playStep = () => {
      if (!this.isPlaying || this.isPaused) return;

      const time = this.audioContext.currentTime;
      
      // Simple retro 8-bit drum channel: Hi-hat
      if (this.currentStep % 2 === 0) {
        this.synthHiHat(time);
      }
      
      // Snare drum on step 4 and 12
      if (this.currentStep % 8 === 4) {
        this.synthSnare(time);
      }

      // Simple bass/arpeggiator channel
      this.synthBassNote(track.scale, time, stepDuration);

      // Increment step (loop back at 16 steps)
      this.currentStep = (this.currentStep + 1) % 16;
    };

    // Initial run & scheduler setup
    playStep();
    this.synthInterval = setInterval(playStep, stepDuration * 1000);
  }

  synthHiHat(time) {
    // White noise decay for metal click
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(10000, time);
    
    gain.gain.setValueAtTime(0.02, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    
    osc.connect(gain);
    gain.connect(this.masterGainNode);
    
    osc.start(time);
    osc.stop(time + 0.06);
  }

  synthSnare(time) {
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, time);
    osc.frequency.exponentialRampToValueAtTime(80, time + 0.1);
    
    gain.gain.setValueAtTime(0.08, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);
    
    osc.connect(gain);
    gain.connect(this.masterGainNode);
    
    osc.start(time);
    osc.stop(time + 0.16);
  }

  synthBassNote(scale, time, duration) {
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    // Choose notes based on steps (creates a simple arpeggio)
    const stepMelody = [0, 2, 4, 3, 2, 4, 6, 5, 0, 3, 5, 4, 3, 5, 7, 6];
    const scaleIndex = stepMelody[this.currentStep % stepMelody.length];
    const freq = scale[scaleIndex];
    
    osc.type = 'square'; // Classic retro square sound
    osc.frequency.setValueAtTime(freq / 2, time); // Play one octave lower for bass line
    
    gain.gain.setValueAtTime(0.04, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration - 0.02);
    
    osc.connect(gain);
    gain.connect(this.masterGainNode);
    
    osc.start(time);
    osc.stop(time + duration);
  }
}

window.RetroWinamp = RetroWinamp;
