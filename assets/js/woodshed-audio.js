/**
 * The Woodshed — Sample-Accurate Web Audio Synth, Metronome, Drum/Bass Groove & Mic Tuner
 * Physical-modeled Karplus-Strong Acoustic & Electric Guitar Engine
 */
(function () {
  'use strict';

  let audioCtx = null;
  let masterGain = null;
  let electricDriveCurveClean = null;
  let electricDriveCurveCrunch = null;
  const pluckBufferCache = new Map();

  const engine = {
    isPlaying: false,
    mode: 'drill',           // 'drill' | 'progression'
    rig: 'acoustic',         // 'acoustic' | 'electric'
    electricTone: 'clean',   // 'clean' | 'crunch'
    bpm: 84,
    beatsPerBar: 4,
    subdiv: 2,               // 1=quarter, 2=8th, 3=triplet, 4=16th
    metronomeOn: true,
    metronomeSubdivClick: false,
    guitarGuideOn: true,
    grooveOn: true,          // Drum & Bass backing for progressions
    masterVolume: 0.85,

    // Tempo Ladder state
    ladderOn: false,
    ladderIncrement: 4,
    ladderBarsPerStep: 4,
    ladderTargetBpm: 130,

    // Active payload callbacks & sequences
    drillNotes: [],          // [{ s, f, fn, p }]
    fretShift: 0,
    progressionSequence: [], // [{ voicing, bars: 1, posIndex, chordIndex }]
    barsPerChord: 1,

    // Runtime counters
    nextNoteTime: 0,
    currentSubStep: 0,
    totalBarsPlayed: 0,
    ladderStepBars: 0,
    drillStepIndex: 0,
    timerId: null,
    uiQueue: [],             // [{ time, type, payload }]
    rafId: null,

    // Listeners
    onVisualEvent: null,     // fn(evt)
    onTempoLadderBump: null, // fn(newBpm)
    onStop: null
  };

  function ensureContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = engine.masterVolume;
      masterGain.connect(audioCtx.destination);
      electricDriveCurveClean = makeDistortionCurve(6);
      electricDriveCurveCrunch = makeDistortionCurve(34);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function makeDistortionCurve(amount) {
    const n = 2048;
    const curve = new Float32Array(n);
    const k = typeof amount === 'number' ? amount : 10;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      // Subtle asymmetrical tube saturation
      curve[i] = ((1 + k / 25) * x) / (1 + (k / 25) * Math.abs(x * (x > 0 ? 1.05 : 0.92)));
    }
    return curve;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /**
   * Karplus-Strong Physical Plucked String Synthesizer
   * Cached per (midi, timbreKey, articulation) for near-zero CPU during fast 16th-note runs.
   */
  function getPluckBuffer(midi, rig, articulation) {
    const ctx = ensureContext();
    const key = `${midi}_${rig}_${articulation || 'D'}`;
    if (pluckBufferCache.has(key)) {
      return pluckBufferCache.get(key);
    }

    const sr = ctx.sampleRate;
    const freq = midiToFreq(midi);
    const duration = rig === 'acoustic' ? 2.1 : 2.3;
    const len = Math.floor(sr * duration);
    const buf = ctx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);

    const period = Math.max(8, Math.round(sr / freq));
    const ring = new Float32Array(period);

    const isLegato = articulation === 'H' || articulation === 'P';
    const brightness = rig === 'electric'
      ? (isLegato ? 0.42 : 0.62)
      : (isLegato ? 0.36 : 0.54);

    // Seed delay line with filtered pick excitation burst
    let prev = 0;
    for (let i = 0; i < period; i++) {
      const white = Math.random() * 2 - 1;
      // Blend white noise with gentle half-sine body pluck
      const pluckShape = Math.sin((Math.PI * i) / period) * 0.45;
      const raw = white * brightness + pluckShape * (1 - brightness * 0.4);
      ring[i] = prev * (isLegato ? 0.55 : 0.28) + raw * (isLegato ? 0.45 : 0.72);
      prev = ring[i];
    }

    // Damping factor tuned by pitch so high strings ring naturally without dying instantaneously
    const baseDecay = rig === 'electric' ? 0.9965 : 0.9952;
    const pitchComp = Math.min(0.0028, Math.max(0, (midi - 45) * 0.000075));
    const decay = Math.min(0.9991, baseDecay + pitchComp);
    const smooth = rig === 'electric' ? 0.46 : 0.5;

    let idx = 0;
    for (let n = 0; n < len; n++) {
      const curr = ring[idx];
      const nextIdx = (idx + 1) % period;
      const next = ring[nextIdx];
      out[n] = curr;
      ring[idx] = ((curr * (1 - smooth)) + (next * smooth)) * decay;
      idx = nextIdx;
    }

    // Quick 2ms fade-in for legato, crisp attack for pick, and smooth tail fade
    const attackSamples = isLegato ? Math.floor(sr * 0.0035) : Math.floor(sr * 0.0008);
    for (let i = 0; i < attackSamples && i < len; i++) {
      out[i] *= (i / attackSamples);
    }
    const tailSamples = Math.floor(sr * 0.08);
    for (let i = 0; i < tailSamples; i++) {
      out[len - 1 - i] *= (i / tailSamples);
    }

    if (pluckBufferCache.size > 420) {
      pluckBufferCache.clear();
    }
    pluckBufferCache.set(key, buf);
    return buf;
  }

  function playGuitarNote(midi, when, maxDurSec, articulation, gainScale) {
    const ctx = ensureContext();
    const rig = engine.rig;
    const buf = getPluckBuffer(midi, rig, articulation);
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const noteGain = ctx.createGain();
    const isUp = articulation === 'U';
    const isLegato = articulation === 'H' || articulation === 'P';
    const baseLevel = (gainScale || 1.0) * (isLegato ? 0.31 : (isUp ? 0.34 : 0.38));

    const hold = Math.max(0.16, Math.min(2.0, maxDurSec || 0.9));
    noteGain.gain.setValueAtTime(baseLevel, when);
    noteGain.gain.setValueAtTime(baseLevel, when + hold * 0.78);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, when + hold + 0.14);

    if (rig === 'electric') {
      const shaper = ctx.createWaveShaper();
      shaper.curve = engine.electricTone === 'crunch' ? electricDriveCurveCrunch : electricDriveCurveClean;
      shaper.oversample = '2x';

      const cab = ctx.createBiquadFilter();
      cab.type = 'lowpass';
      cab.frequency.setValueAtTime(engine.electricTone === 'crunch' ? 3700 : 4600, when);
      cab.Q.setValueAtTime(0.85, when);

      src.connect(shaper);
      shaper.connect(cab);
      cab.connect(noteGain);
    } else {
      // Acoustic wood body warmth boost at ~195 Hz
      const bodyEq = ctx.createBiquadFilter();
      bodyEq.type = 'peaking';
      bodyEq.frequency.setValueAtTime(195, when);
      bodyEq.Q.setValueAtTime(1.3, when);
      bodyEq.gain.setValueAtTime(3.5, when);

      src.connect(bodyEq);
      bodyEq.connect(noteGain);
    }

    noteGain.connect(masterGain);
    src.start(when);
    src.stop(when + hold + 0.18);
  }

  /**
   * Strum or Arpeggiate a Voicing ({ midiNotes: [{ string, fret, midi }] })
   */
  function strumVoicing(voicing, when, opts) {
    if (!voicing || !voicing.midiNotes || !voicing.midiNotes.length) return;
    ensureContext();
    const options = opts || {};
    const spreadSec = options.arpeggio ? 0.11 : (options.upstroke ? 0.016 : 0.022);
    const notes = options.upstroke
      ? voicing.midiNotes.slice().reverse()
      : voicing.midiNotes.slice();
    const dur = options.duration || 1.35;
    const scale = options.gain || 0.78;

    notes.forEach((n, idx) => {
      playGuitarNote(n.midi, when + idx * spreadSec, dur, options.upstroke ? 'U' : 'D', scale);
    });
  }

  // =========================================================================
  // METRONOME & DRUM / BASS GROOVE SYNTHESIZERS
  // =========================================================================
  function playMetronomeClick(when, level) {
    // level: 'downbeat' | 'beat' | 'sub'
    const ctx = ensureContext();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    const freq = level === 'downbeat' ? 1180 : (level === 'beat' ? 810 : 540);
    const amp = level === 'downbeat' ? 0.28 : (level === 'beat' ? 0.18 : 0.08);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, when);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.58, when + 0.032);

    g.gain.setValueAtTime(amp, when);
    g.gain.exponentialRampToValueAtTime(0.001, when + 0.038);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(when);
    osc.stop(when + 0.045);
  }

  function playKick(when, velocity) {
    const ctx = ensureContext();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const v = (velocity || 1) * 0.42;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(138, when);
    osc.frequency.exponentialRampToValueAtTime(44, when + 0.11);

    g.gain.setValueAtTime(v, when);
    g.gain.exponentialRampToValueAtTime(0.001, when + 0.22);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(when);
    osc.stop(when + 0.24);
  }

  let noiseBuf = null;
  function getNoiseBuffer() {
    const ctx = ensureContext();
    if (noiseBuf) return noiseBuf;
    const len = Math.floor(ctx.sampleRate * 0.25);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return noiseBuf;
  }

  function playSnare(when) {
    const ctx = ensureContext();
    const nSrc = ctx.createBufferSource();
    nSrc.buffer = getNoiseBuffer();

    const bp = ctx.createBiquadFilter();
    bp.type = 'highpass';
    bp.frequency.setValueAtTime(1150, when);

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.19, when);
    ng.gain.exponentialRampToValueAtTime(0.001, when + 0.15);

    nSrc.connect(bp);
    bp.connect(ng);
    ng.connect(masterGain);
    nSrc.start(when);
    nSrc.stop(when + 0.16);

    // Drum shell body
    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(190, when);
    body.frequency.exponentialRampToValueAtTime(115, when + 0.07);
    bg.gain.setValueAtTime(0.16, when);
    bg.gain.exponentialRampToValueAtTime(0.001, when + 0.09);
    body.connect(bg);
    bg.connect(masterGain);
    body.start(when);
    body.stop(when + 0.1);
  }

  function playHiHat(when, accent) {
    const ctx = ensureContext();
    const nSrc = ctx.createBufferSource();
    nSrc.buffer = getNoiseBuffer();

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6800, when);

    const g = ctx.createGain();
    g.gain.setValueAtTime(accent ? 0.085 : 0.045, when);
    g.gain.exponentialRampToValueAtTime(0.0008, when + (accent ? 0.06 : 0.038));

    nSrc.connect(hp);
    hp.connect(g);
    g.connect(masterGain);
    nSrc.start(when);
    nSrc.stop(when + 0.07);
  }

  function playBassNote(rootSemi, fifthOffset, when, durSec) {
    const ctx = ensureContext();
    // Map rootSemi into warm bass octave E1 (28) .. Eb2 (39)
    let midi = 28 + (((rootSemi - 4) % 12 + 12) % 12) + (fifthOffset || 0);
    if (midi > 43) midi -= 12;
    const freq = midiToFreq(midi);

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, when);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(340, when);
    lp.frequency.exponentialRampToValueAtTime(175, when + Math.min(0.35, durSec));

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.24, when);
    g.gain.setValueAtTime(0.20, when + durSec * 0.7);
    g.gain.exponentialRampToValueAtTime(0.001, when + durSec);

    osc.connect(lp);
    lp.connect(g);
    g.connect(masterGain);
    osc.start(when);
    osc.stop(when + durSec + 0.03);
  }

  // =========================================================================
  // LOOKAHEAD SCHEDULER (DRILL MODE & PROGRESSION MODE)
  // =========================================================================
  const LOOKAHEAD_MS = 25;
  const SCHEDULE_AHEAD_SEC = 0.11;

  function pushUiEvent(when, type, payload) {
    engine.uiQueue.push({ time: when, type: type, payload: payload });
  }

  function scheduleSubStep(when) {
    const beatDur = 60.0 / Math.max(30, Math.min(240, engine.bpm));

    if (engine.mode === 'drill') {
      const subdiv = engine.subdiv || 2;
      const stepDur = beatDur / subdiv;
      const subInBar = engine.currentSubStep % (engine.beatsPerBar * subdiv);
      const isBeatStart = (subInBar % subdiv) === 0;
      const beatNum = Math.floor(subInBar / subdiv) + 1; // 1..4

      if (engine.metronomeOn) {
        if (isBeatStart) {
          playMetronomeClick(when, beatNum === 1 ? 'downbeat' : 'beat');
        } else if (engine.metronomeSubdivClick) {
          playMetronomeClick(when, 'sub');
        }
      }

      if (isBeatStart) {
        pushUiEvent(when, 'beat', { beat: beatNum, bar: engine.totalBarsPlayed + 1 });
      }

      if (engine.drillNotes && engine.drillNotes.length > 0) {
        const noteIdx = engine.drillStepIndex % engine.drillNotes.length;
        const n = engine.drillNotes[noteIdx];
        const actualFret = n.f === 0 ? 0 : Math.max(0, Math.min(22, n.f + (engine.fretShift || 0)));
        const midi = window.WoodshedData.STRING_MIDI[n.s] + actualFret;

        if (engine.guitarGuideOn) {
          playGuitarNote(midi, when, Math.max(0.18, stepDur * 1.45), n.p, 0.95);
        }

        pushUiEvent(when, 'drillNote', {
          index: noteIdx,
          string: n.s,
          fret: actualFret,
          finger: n.fn,
          pick: n.p
        });

        engine.drillStepIndex++;
      }

      // Check bar boundary
      if (subInBar === (engine.beatsPerBar * subdiv) - 1) {
        engine.totalBarsPlayed++;
        engine.ladderStepBars++;
        if (engine.ladderOn && engine.ladderStepBars >= engine.ladderBarsPerStep) {
          engine.ladderStepBars = 0;
          if (engine.bpm < engine.ladderTargetBpm) {
            engine.bpm = Math.min(engine.ladderTargetBpm, engine.bpm + engine.ladderIncrement);
            pushUiEvent(when + stepDur * 0.8, 'tempoBump', { bpm: engine.bpm });
          }
        }
      }

      engine.currentSubStep++;
      engine.nextNoteTime += stepDur;
      return;
    }

    // PROGRESSION MODE: 8th-note grid (2 substeps per beat -> 8 substeps per 4/4 bar)
    const progSubdiv = 2;
    const stepDur = beatDur / progSubdiv;
    const subInBar = engine.currentSubStep % (engine.beatsPerBar * progSubdiv); // 0..7
    const isBeatStart = (subInBar % 2) === 0;
    const beatNum = Math.floor(subInBar / 2) + 1; // 1..4

    const seq = engine.progressionSequence;
    const barsPerChord = Math.max(1, engine.barsPerChord || 1);
    const seqIdx = seq.length ? (Math.floor(engine.totalBarsPlayed / barsPerChord) % seq.length) : 0;
    const nextSeqIdx = seq.length ? ((seqIdx + 1) % seq.length) : 0;
    const activeItem = seq[seqIdx] || null;
    const nextItem = seq[nextSeqIdx] || null;

    if (engine.metronomeOn) {
      if (isBeatStart) {
        playMetronomeClick(when, beatNum === 1 ? 'downbeat' : 'beat');
      } else if (engine.metronomeSubdivClick) {
        playMetronomeClick(when, 'sub');
      }
    }

    if (activeItem && activeItem.voicing) {
      const v = activeItem.voicing;

      // Drum & Bass Groove Pattern (8th-note steps 0..7)
      if (engine.grooveOn) {
        playHiHat(when, isBeatStart);
        if (subInBar === 0 || subInBar === 4 || subInBar === 5) {
          playKick(when, subInBar === 0 ? 1.0 : 0.78);
        }
        if (subInBar === 2 || subInBar === 6) {
          playSnare(when);
        }
        // Bassline: Root on Beat 1 (sub 0), Root on Beat 3 (sub 4), 5th pickup on Beat 4 (sub 6)
        if (subInBar === 0) {
          playBassNote(v.rootSemi, 0, when, beatDur * 1.85);
        } else if (subInBar === 4) {
          playBassNote(v.rootSemi, 0, when, beatDur * 0.92);
        } else if (subInBar === 6) {
          playBassNote(v.rootSemi, 7, when, beatDur * 0.92);
        }
      }

      // Guitar Strum Pattern: Folk/Rock Strum (1, 2, 2&, 3&, 4, 4& -> subs 0, 2, 3, 5, 6, 7)
      if (engine.guitarGuideOn) {
        if (subInBar === 0) {
          strumVoicing(v, when, { duration: beatDur * 1.9, gain: 0.85, upstroke: false });
        } else if (subInBar === 2 || subInBar === 6) {
          strumVoicing(v, when, { duration: beatDur * 0.9, gain: 0.62, upstroke: false });
        } else if (subInBar === 3 || subInBar === 5 || subInBar === 7) {
          strumVoicing(v, when, { duration: beatDur * 0.75, gain: 0.48, upstroke: true });
        }
      }
    }

    if (isBeatStart) {
      pushUiEvent(when, 'progBeat', {
        beat: beatNum,
        bar: engine.totalBarsPlayed + 1,
        seqIdx: seqIdx,
        activeItem: activeItem,
        nextItem: nextItem
      });
    }

    if (subInBar === (engine.beatsPerBar * progSubdiv) - 1) {
      engine.totalBarsPlayed++;
    }

    engine.currentSubStep++;
    engine.nextNoteTime += stepDur;
  }

  function schedulerTick() {
    if (!engine.isPlaying || !audioCtx) return;
    while (engine.nextNoteTime < audioCtx.currentTime + SCHEDULE_AHEAD_SEC) {
      scheduleSubStep(engine.nextNoteTime);
    }
  }

  function uiLoop() {
    if (!engine.isPlaying || !audioCtx) return;
    const now = audioCtx.currentTime;
    while (engine.uiQueue.length > 0 && engine.uiQueue[0].time <= now + 0.012) {
      const evt = engine.uiQueue.shift();
      if (evt.type === 'tempoBump' && typeof engine.onTempoLadderBump === 'function') {
        engine.onTempoLadderBump(evt.payload.bpm);
      }
      if (typeof engine.onVisualEvent === 'function') {
        engine.onVisualEvent(evt);
      }
    }
    engine.rafId = requestAnimationFrame(uiLoop);
  }

  function start(config) {
    // Pause Song Studio if playing so two audio sources never collide
    if (window.PracticeApp && window.PracticeApp.state && window.PracticeApp.state.isPlaying) {
      window.PracticeApp.pause();
    }

    const ctx = ensureContext();
    stop(true);

    if (config) {
      Object.keys(config).forEach(k => {
        if (config[k] !== undefined) engine[k] = config[k];
      });
    }

    engine.isPlaying = true;
    engine.currentSubStep = 0;
    engine.totalBarsPlayed = 0;
    engine.ladderStepBars = 0;
    engine.drillStepIndex = 0;
    engine.uiQueue = [];
    engine.nextNoteTime = ctx.currentTime + 0.06;

    engine.timerId = setInterval(schedulerTick, LOOKAHEAD_MS);
    engine.rafId = requestAnimationFrame(uiLoop);
  }

  function stop(silentCallback) {
    engine.isPlaying = false;
    if (engine.timerId) {
      clearInterval(engine.timerId);
      engine.timerId = null;
    }
    if (engine.rafId) {
      cancelAnimationFrame(engine.rafId);
      engine.rafId = null;
    }
    engine.uiQueue = [];
    if (!silentCallback && typeof engine.onStop === 'function') {
      engine.onStop();
    }
  }

  function setMasterVolume(v) {
    engine.masterVolume = Math.max(0, Math.min(1, v));
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(engine.masterVolume, audioCtx.currentTime, 0.02);
    }
  }

  // =========================================================================
  // CHROMATIC MICROPHONE GUITAR TUNER (100% Local Browser Autocorrelation)
  // =========================================================================
  const tuner = {
    active: false,
    stream: null,
    source: null,
    analyser: null,
    buf: null,
    rafId: null,
    onReading: null
  };

  const GUITAR_STRINGS = [
    { label: '6E', midi: 40, freq: 82.41 },
    { label: '5A', midi: 45, freq: 110.00 },
    { label: '4D', midi: 50, freq: 146.83 },
    { label: '3G', midi: 55, freq: 196.00 },
    { label: '2B', midi: 59, freq: 246.94 },
    { label: '1e', midi: 64, freq: 329.63 }
  ];

  function autoCorrelate(buf, sampleRate) {
    const size = buf.length;
    let rms = 0;
    for (let i = 0; i < size; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / size);
    if (rms < 0.012) return -1;

    let r1 = 0, r2 = size - 1;
    const thres = 0.2;
    for (let i = 0; i < size / 2; i++) {
      if (Math.abs(buf[i]) < thres) { r1 = i; break; }
    }
    for (let i = 1; i < size / 2; i++) {
      if (Math.abs(buf[size - i]) < thres) { r2 = size - i; break; }
    }

    const trimmed = buf.slice(r1, r2);
    const n = trimmed.length;
    if (n < 64) return -1;

    const c = new Float32Array(n);
    const maxLag = Math.min(n, Math.floor(sampleRate / 65)); // down to ~65 Hz (C2)
    for (let i = 0; i < maxLag; i++) {
      let sum = 0;
      for (let j = 0; j < n - i; j++) {
        sum += trimmed[j] * trimmed[j + i];
      }
      c[i] = sum;
    }

    let d = 0;
    while (d + 1 < maxLag && c[d] > c[d + 1]) d++;
    let maxval = -1, maxpos = -1;
    for (let i = d; i < maxLag; i++) {
      if (c[i] > maxval) {
        maxval = c[i];
        maxpos = i;
      }
    }
    if (maxpos <= 0) return -1;

    let T0 = maxpos;
    if (maxpos > 0 && maxpos + 1 < maxLag) {
      const x1 = c[maxpos - 1], x2 = c[maxpos], x3 = c[maxpos + 1];
      const a = (x1 + x3 - 2 * x2) / 2;
      const b = (x3 - x1) / 2;
      if (a) T0 = T0 - b / (2 * a);
    }
    const freq = sampleRate / T0;
    if (freq < 65 || freq > 1050) return -1;
    return freq;
  }

  async function startTuner(onReading) {
    stopTuner();
    const ctx = ensureContext();
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, autoGainControl: false, noiseSuppression: false }
    });
    tuner.stream = stream;
    tuner.source = ctx.createMediaStreamSource(stream);
    tuner.analyser = ctx.createAnalyser();
    tuner.analyser.fftSize = 4096;
    tuner.buf = new Float32Array(tuner.analyser.fftSize);
    tuner.source.connect(tuner.analyser);
    tuner.active = true;
    tuner.onReading = onReading;

    const noteNames = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

    function loop() {
      if (!tuner.active) return;
      tuner.analyser.getFloatTimeDomainData(tuner.buf);
      const freq = autoCorrelate(tuner.buf, ctx.sampleRate);
      if (freq > 0 && typeof tuner.onReading === 'function') {
        const midiFloat = 12 * (Math.log(freq / 440) / Math.log(2)) + 69;
        const nearestMidi = Math.round(midiFloat);
        const cents = Math.round((midiFloat - nearestMidi) * 100);
        const note = noteNames[((nearestMidi % 12) + 12) % 12];
        const octave = Math.floor(nearestMidi / 12) - 1;

        let closestStr = GUITAR_STRINGS[0];
        let minDiff = Infinity;
        GUITAR_STRINGS.forEach(gs => {
          const diff = Math.abs(midiFloat - gs.midi);
          if (diff < minDiff) { minDiff = diff; closestStr = gs; }
        });

        tuner.onReading({
          detected: true,
          freq: freq,
          note: note + octave,
          cents: cents,
          closestString: closestStr.label
        });
      } else if (typeof tuner.onReading === 'function') {
        tuner.onReading({ detected: false });
      }
      tuner.rafId = requestAnimationFrame(loop);
    }

    tuner.rafId = requestAnimationFrame(loop);
  }

  function stopTuner() {
    tuner.active = false;
    if (tuner.rafId) {
      cancelAnimationFrame(tuner.rafId);
      tuner.rafId = null;
    }
    if (tuner.source) {
      try { tuner.source.disconnect(); } catch (e) {}
      tuner.source = null;
    }
    if (tuner.stream) {
      tuner.stream.getTracks().forEach(t => t.stop());
      tuner.stream = null;
    }
  }

  window.WoodshedAudio = {
    engine: engine,
    ensureContext: ensureContext,
    playGuitarNote: playGuitarNote,
    strumVoicing: strumVoicing,
    playMetronomeClick: playMetronomeClick,
    start: start,
    stop: stop,
    setMasterVolume: setMasterVolume,
    startTuner: startTuner,
    stopTuner: stopTuner,
    GUITAR_STRINGS: GUITAR_STRINGS
  };
})();
