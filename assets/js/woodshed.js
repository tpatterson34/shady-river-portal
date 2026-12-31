/**
 * The Woodshed — Multi-Player Acoustic/Electric Guitar Academy, Time-Machine Save Engine & UI Controller
 * Co-located inside Practice Mode on The Shady River Bard Portal
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'shady_woodshed_vault_v1';
  const COOKIE_FALLBACK_KEY = 'shady_ws_summary_v1';
  const MAX_HISTORY_SNAPSHOTS = 45;

  const FINGER_COLORS = {
    0: '#e7e5e4', // Open string
    1: '#f59e0b', // Index (Amber)
    2: '#10b981', // Middle (Emerald)
    3: '#38bdf8', // Ring (Sky)
    4: '#c084fc'  // Pinky (Purple)
  };

  function createEmptyTrack() {
    return {
      completedLessons: {}, // { L01: '2026-12-31T...' }
      drillBestBpm: {},     // { 'ap-open-pulse': 104 }
      progMastery: {},      // { 'I-V-vi-IV__G__pos1__standard': true }
      starredChords: [],    // [ { rootSemi: 9, qualId: 'maj7', posIdx: 0, title: 'Amaj7' } ]
      practiceSeconds: 0,
      streakDays: 0,
      lastPracticeDay: null
    };
  }

  function createPlayer(name, id) {
    return {
      id: id || ('p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
      name: name || 'Tony',
      activeRig: 'acoustic', // 'acoustic' | 'electric'
      tracks: {
        acoustic: createEmptyTrack(),
        electric: createEmptyTrack()
      },
      history: [] // [{ id, ts, label, rig, tracksClone }]
    };
  }

  // --- APPLICATION UI & VAULT STATE ---
  const ui = {
    mode: 'studio',          // 'studio' | 'woodshed'
    tab: 'curriculum',       // 'curriculum' | 'speed' | 'progressions' | 'chords'
    vault: null,             // { version: 1, activePlayerId, players: [] }

    // Active Drill view state
    selectedCategory: 'picking',
    selectedDrillId: 'ap-open-pulse',
    fretShift: 0,
    activeNoteHighlight: null, // { index, string, fret, finger, pick }
    enduranceTimerSec: 60,
    enduranceInterval: null,
    enduranceRunning: false,

    // Active Progression view state
    selectedVolume: 0,       // 0 = all, 1..6
    selectedProgId: 'I-V-vi-IV',
    selectedKeyId: 'G',
    selectedFlavor: 'standard', // 'standard' | 'alternate'
    selectedPosition: 1,     // 1..5, or 0 = "Climb All 5 Positions"
    barsPerChord: 1,
    showFullMatrix: false,
    playingSeqIdx: -1,

    // Active Chord Explorer state
    chordRootSemi: 9,        // A
    chordGroupFilter: 'all',
    chordQualId: 'maj',
    chordDotLabelMode: 'fingers', // 'fingers' | 'notes' | 'frets'

    // Session practice timer
    sessionTickId: null,
    tapTimes: [],
    dailyWorkout: null
  };

  // =========================================================================
  // PERSISTENCE, FALLBACK COOKIE, SAVE FILE EXPORT/IMPORT & TIME-MACHINE
  // =========================================================================
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function writeSummaryCookie(player) {
    try {
      if (!player) return;
      const acDone = Object.keys(player.tracks.acoustic.completedLessons).length;
      const elDone = Object.keys(player.tracks.electric.completedLessons).length;
      const payload = encodeURIComponent(JSON.stringify({
        n: player.name,
        r: player.activeRig,
        a: acDone,
        e: elDone,
        t: Date.now()
      }));
      document.cookie = `${COOKIE_FALLBACK_KEY}=${payload}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    } catch (e) {}
  }

  function readSummaryCookie() {
    try {
      const m = document.cookie.match(new RegExp('(?:^|; )' + COOKIE_FALLBACK_KEY + '=([^;]*)'));
      return m ? JSON.parse(decodeURIComponent(m[1])) : null;
    } catch (e) {
      return null;
    }
  }

  function saveVault() {
    if (!ui.vault) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ui.vault));
    } catch (e) {
      console.warn('Woodshed localStorage quota warning:', e);
    }
    writeSummaryCookie(getActivePlayer());
  }

  function recordSnapshot(label) {
    const p = getActivePlayer();
    if (!p) return;
    const snap = {
      id: 'snap_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
      ts: new Date().toISOString(),
      label: label,
      rig: p.activeRig,
      summary: {
        acLessons: Object.keys(p.tracks.acoustic.completedLessons).length,
        elLessons: Object.keys(p.tracks.electric.completedLessons).length,
        acMinutes: Math.round((p.tracks.acoustic.practiceSeconds || 0) / 60),
        elMinutes: Math.round((p.tracks.electric.practiceSeconds || 0) / 60)
      },
      tracks: deepClone(p.tracks)
    };
    p.history.unshift(snap);
    if (p.history.length > MAX_HISTORY_SNAPSHOTS) {
      p.history.length = MAX_HISTORY_SNAPSHOTS;
    }
    saveVault();
    updateHeaderBadges();
  }

  function encodeCompactRestoreCode(player) {
    const WD = window.WoodshedData;
    const allLessons = [];
    WD.CURRICULUM_STAGES.forEach(s => s.lessons.forEach(l => allLessons.push(l.id)));

    function packTrack(tr) {
      let mask = 0;
      allLessons.forEach((lid, i) => {
        if (tr.completedLessons[lid]) mask |= (1 << i);
      });
      const bpms = {};
      Object.keys(tr.drillBestBpm || {}).forEach(k => { bpms[k] = tr.drillBestBpm[k]; });
      return { m: mask, b: bpms, s: Math.round(tr.practiceSeconds || 0) };
    }

    const compact = {
      v: 1,
      n: player.name,
      r: player.activeRig,
      a: packTrack(player.tracks.acoustic),
      e: packTrack(player.tracks.electric)
    };
    return btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
  }

  function applyCompactRestoreCode(codeStr) {
    const raw = JSON.parse(decodeURIComponent(escape(atob(codeStr.trim()))));
    if (!raw || !raw.a || !raw.e) throw new Error('Invalid recovery code');

    const WD = window.WoodshedData;
    const allLessons = [];
    WD.CURRICULUM_STAGES.forEach(s => s.lessons.forEach(l => allLessons.push(l.id)));

    function unpackTrack(packed) {
      const tr = createEmptyTrack();
      const nowIso = new Date().toISOString();
      allLessons.forEach((lid, i) => {
        if (packed.m & (1 << i)) tr.completedLessons[lid] = nowIso;
      });
      tr.drillBestBpm = packed.b || {};
      tr.practiceSeconds = packed.s || 0;
      return tr;
    }

    let p = ui.vault.players.find(pl => pl.name.toLowerCase() === String(raw.n || 'Player').toLowerCase());
    if (!p) {
      p = createPlayer(raw.n || 'Restored Player');
      ui.vault.players.push(p);
    }
    p.activeRig = raw.r === 'electric' ? 'electric' : 'acoustic';
    p.tracks.acoustic = unpackTrack(raw.a);
    p.tracks.electric = unpackTrack(raw.e);
    ui.vault.activePlayerId = p.id;
    recordSnapshot('Restored from Bookmark / Recovery Code');
    syncRigToAudio();
    renderAll();
  }

  function loadVault() {
    let loaded = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) loaded = JSON.parse(raw);
    } catch (e) {}

    if (!loaded || !Array.isArray(loaded.players) || loaded.players.length === 0) {
      const cookieHint = readSummaryCookie();
      const starter = createPlayer(cookieHint && cookieHint.n ? cookieHint.n : 'Tony');
      loaded = {
        version: 1,
        activePlayerId: starter.id,
        players: [starter]
      };
      ui.vault = loaded;
      recordSnapshot('Created Woodshed Profile');
    } else {
      ui.vault = loaded;
    }

    // Check URL ?restore=... code
    try {
      const params = new URLSearchParams(window.location.search);
      const restoreParam = params.get('restore');
      if (restoreParam) {
        applyCompactRestoreCode(restoreParam);
        params.delete('restore');
        const cleanUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
        notifyToast('Progress restored from recovery link!');
      }
    } catch (e) {
      console.warn('Could not apply URL restore code:', e);
    }
  }

  function getActivePlayer() {
    if (!ui.vault || !ui.vault.players.length) return null;
    return ui.vault.players.find(p => p.id === ui.vault.activePlayerId) || ui.vault.players[0];
  }

  function getActiveTrack() {
    const p = getActivePlayer();
    if (!p) return createEmptyTrack();
    return p.tracks[p.activeRig] || p.tracks.acoustic;
  }

  function markPracticeActivity(secondsToAdd) {
    const p = getActivePlayer();
    if (!p) return;
    const tr = getActiveTrack();
    tr.practiceSeconds = (tr.practiceSeconds || 0) + (secondsToAdd || 0);

    const today = new Date().toISOString().slice(0, 10);
    if (tr.lastPracticeDay !== today) {
      if (tr.lastPracticeDay) {
        const prev = new Date(tr.lastPracticeDay + 'T00:00:00');
        const curr = new Date(today + 'T00:00:00');
        const diffDays = Math.round((curr - prev) / 86400000);
        tr.streakDays = diffDays === 1 ? (tr.streakDays || 0) + 1 : 1;
      } else {
        tr.streakDays = 1;
      }
      tr.lastPracticeDay = today;
    }
    saveVault();
  }

  // =========================================================================
  // SVG FRETBOARD & CHORD DIAGRAM RENDERERS
  // =========================================================================
  function renderChordSvg(voicing, dotLabelMode) {
    const WD = window.WoodshedData;
    const frets = voicing.frets;
    const nonZero = frets.filter(f => f !== null && f > 0);
    const minF = nonZero.length ? Math.min.apply(null, nonZero) : 1;
    const maxF = nonZero.length ? Math.max.apply(null, nonZero) : 4;
    const startFret = maxF <= 5 ? 1 : minF;
    const numFrets = 5;

    const W = 156, H = 186;
    const padL = 30, padR = 16, padT = 32, padB = 22;
    const gridW = W - padL - padR;
    const gridH = H - padT - padB;
    const strStep = gridW / 5;
    const fretStep = gridH / numFrets;

    let svg = `<svg viewBox="0 0 ${W} ${H}" class="w-full max-w-[158px] mx-auto select-none" aria-label="${voicing.chordName} chord diagram">`;

    // Nut or base fret label
    if (startFret === 1) {
      svg += `<line x1="${padL - 1}" y1="${padT}" x2="${padL + gridW + 1}" y2="${padT}" stroke="#f5f5f4" stroke-width="4.5" stroke-linecap="round"/>`;
    } else {
      svg += `<line x1="${padL}" y1="${padT}" x2="${padL + gridW}" y2="${padT}" stroke="#78716c" stroke-width="1.5"/>`;
      svg += `<text x="${padL - 8}" y="${padT + fretStep * 0.62}" text-anchor="end" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${startFret}fr</text>`;
    }

    // Fret wires & subtle inlay markers (3, 5, 7, 9, 12)
    const inlays = [3, 5, 7, 9, 12, 15];
    for (let f = 1; f <= numFrets; f++) {
      const y = padT + f * fretStep;
      svg += `<line x1="${padL}" y1="${y}" x2="${padL + gridW}" y2="${y}" stroke="#44403c" stroke-width="1.2"/>`;
      const actualFretNum = startFret + f - 1;
      if (inlays.includes(actualFretNum)) {
        const cy = y - fretStep / 2;
        if (actualFretNum === 12) {
          svg += `<circle cx="${padL + gridW * 0.3}" cy="${cy}" r="2.8" fill="#292524"/>`;
          svg += `<circle cx="${padL + gridW * 0.7}" cy="${cy}" r="2.8" fill="#292524"/>`;
        } else {
          svg += `<circle cx="${padL + gridW / 2}" cy="${cy}" r="3" fill="#292524"/>`;
        }
      }
    }

    // 6 Strings
    for (let s = 0; s < 6; s++) {
      const x = padL + s * strStep;
      const sw = 1.8 - s * 0.16;
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + gridH}" stroke="#78716c" stroke-width="${sw.toFixed(2)}"/>`;
    }

    // Barre pill if applicable
    if (voicing.barre && voicing.barre.fret >= startFret && voicing.barre.fret < startFret + numFrets) {
      const rel = voicing.barre.fret - startFret;
      const cy = padT + rel * fretStep + fretStep / 2;
      const x1 = padL + voicing.barre.from * strStep;
      const x2 = padL + voicing.barre.to * strStep;
      svg += `<rect x="${x1 - 6}" y="${cy - 5.5}" width="${(x2 - x1) + 12}" height="11" rx="5.5" fill="rgba(245, 158, 11, 0.38)" stroke="#f59e0b" stroke-width="1.2"/>`;
    }

    // Open / Muted indicators & Fretted Dots
    for (let s = 0; s < 6; s++) {
      const x = padL + s * strStep;
      const f = frets[s];
      const fn = voicing.fingers ? voicing.fingers[s] : 0;

      if (f === null) {
        svg += `<text x="${x}" y="${padT - 9}" text-anchor="middle" fill="#78716c" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">×</text>`;
      } else if (f === 0) {
        const isRoot = ((WD.STRING_MIDI[s] % 12) === voicing.rootSemi);
        svg += `<circle cx="${x}" cy="${padT - 12}" r="4.8" fill="${isRoot ? '#f59e0b' : 'none'}" stroke="${isRoot ? '#fef08a' : '#d6d3d1'}" stroke-width="1.6"/>`;
      } else {
        const rel = f - startFret;
        if (rel >= 0 && rel < numFrets) {
          const cy = padT + rel * fretStep + fretStep / 2;
          const midi = WD.STRING_MIDI[s] + f;
          const isRoot = ((midi % 12) === voicing.rootSemi);
          const fill = isRoot ? '#f59e0b' : '#e7e5e4';
          const textFill = '#0a0807';

          let dotText = '';
          if (dotLabelMode === 'notes') {
            dotText = WD.noteName(midi % 12, false, false);
          } else if (dotLabelMode === 'frets') {
            dotText = String(f);
          } else {
            dotText = fn > 0 ? String(fn) : '';
          }

          svg += `<circle cx="${x}" cy="${cy}" r="8.2" fill="${fill}" stroke="${isRoot ? '#fef08a' : '#0a0807'}" stroke-width="1.4"/>`;
          if (dotText) {
            svg += `<text x="${x}" y="${cy + 3.3}" text-anchor="middle" fill="${textFill}" font-family="JetBrains Mono, monospace" font-size="${dotText.length > 1 ? '7.5' : '9.5'}" font-weight="800">${dotText}</text>`;
          }
        }
      }
    }

    // String names at bottom
    for (let s = 0; s < 6; s++) {
      const x = padL + s * strStep;
      svg += `<text x="${x}" y="${H - 5}" text-anchor="middle" fill="#57534e" font-family="JetBrains Mono, monospace" font-size="9">${WD.STRING_NAMES[s]}</text>`;
    }

    svg += `</svg>`;
    return svg;
  }

  /**
   * Render 15-Fret Horizontal Guitar Neck SVG for Speed & Technique Drills
   */
  function renderHorizontalNeckSvg(drillNotes, fretShift, activeHighlight) {
    const maxFrets = 15;
    const W = 820, H = 178;
    const padL = 36, padR = 16, padT = 22, padB = 26;
    const neckW = W - padL - padR;
    const neckH = H - padT - padB;
    const fretW = neckW / maxFrets;
    const strGap = neckH / 5;

    // Collect unique ghost notes in the drill
    const ghostMap = new Map();
    (drillNotes || []).forEach(n => {
      const af = n.f === 0 ? 0 : Math.max(0, Math.min(22, n.f + (fretShift || 0)));
      if (af <= maxFrets) {
        const key = `${n.s}_${af}`;
        if (!ghostMap.has(key)) ghostMap.set(key, { s: n.s, f: af, fn: n.fn });
      }
    });

    let svg = `<svg viewBox="0 0 ${W} ${H}" class="w-full h-auto select-none" aria-label="Interactive 15-fret guitar neck">`;
    // Rosewood fretboard board
    svg += `<rect x="${padL}" y="${padT - 6}" width="${neckW}" height="${neckH + 12}" rx="4" fill="#1b1512" stroke="#44403c" stroke-width="1.2"/>`;
    // Bone nut
    svg += `<line x1="${padL}" y1="${padT - 6}" x2="${padL}" y2="${padT + neckH + 6}" stroke="#e7e5e4" stroke-width="5"/>`;

    // Fret wires, fret numbers & inlays
    const inlays = [3, 5, 7, 9, 12, 15];
    for (let f = 1; f <= maxFrets; f++) {
      const x = padL + f * fretW;
      svg += `<line x1="${x}" y1="${padT - 6}" x2="${x}" y2="${padT + neckH + 6}" stroke="#57534e" stroke-width="1.4"/>`;
      const cx = x - fretW / 2;
      svg += `<text x="${cx}" y="${H - 6}" text-anchor="middle" fill="${inlays.includes(f) ? '#fbbf24' : '#78716c'}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="${inlays.includes(f) ? '700' : '400'}">${f}</text>`;
      if (inlays.includes(f)) {
        if (f === 12) {
          svg += `<circle cx="${cx}" cy="${padT + neckH * 0.28}" r="4" fill="#292524"/>`;
          svg += `<circle cx="${cx}" cy="${padT + neckH * 0.72}" r="4" fill="#292524"/>`;
        } else {
          svg += `<circle cx="${cx}" cy="${padT + neckH * 0.5}" r="4.2" fill="#292524"/>`;
        }
      }
    }

    // Strings (Top = High e index 5, Bottom = Low E index 0 — standard player POV looking at TAB!)
    const strNamesTopDown = ['e', 'B', 'G', 'D', 'A', 'E'];
    for (let row = 0; row < 6; row++) {
      const sIdx = 5 - row;
      const y = padT + row * strGap;
      const thickness = 1.0 + (5 - sIdx) * 0.26;
      svg += `<line x1="${padL}" y1="${y}" x2="${padL + neckW}" y2="${y}" stroke="#a8a29e" stroke-width="${thickness.toFixed(2)}"/>`;
      svg += `<text x="${padL - 14}" y="${y + 3.5}" text-anchor="middle" fill="#a8a29e" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">${strNamesTopDown[row]}</text>`;
    }

    // Ghost pattern dots
    ghostMap.forEach(g => {
      const row = 5 - g.s;
      const y = padT + row * strGap;
      const x = g.f === 0 ? (padL - 2) : (padL + g.f * fretW - fretW / 2);
      const col = FINGER_COLORS[g.fn] || '#e7e5e4';
      svg += `<circle cx="${x}" cy="${y}" r="7.2" fill="rgba(28, 24, 20, 0.92)" stroke="${col}" stroke-opacity="0.55" stroke-width="1.5"/>`;
      svg += `<text x="${x}" y="${y + 3}" text-anchor="middle" fill="${col}" fill-opacity="0.8" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">${g.f === 0 ? 'O' : (g.fn || '')}</text>`;
    });

    // Active Live Note Flare
    if (activeHighlight && activeHighlight.fret <= maxFrets) {
      const row = 5 - activeHighlight.string;
      const y = padT + row * strGap;
      const x = activeHighlight.fret === 0
        ? (padL - 2)
        : (padL + activeHighlight.fret * fretW - fretW / 2);
      const col = FINGER_COLORS[activeHighlight.finger] || '#f59e0b';
      svg += `<circle cx="${x}" cy="${y}" r="13.5" fill="${col}" fill-opacity="0.28"/>`;
      svg += `<circle cx="${x}" cy="${y}" r="9.8" fill="${col}" stroke="#ffffff" stroke-width="1.8"/>`;
      const lbl = activeHighlight.fret === 0 ? '0' : (activeHighlight.finger || activeHighlight.fret);
      svg += `<text x="${x}" y="${y + 3.5}" text-anchor="middle" fill="#0a0807" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="900">${lbl}</text>`;
    }

    svg += `</svg>`;
    return svg;
  }

  // =========================================================================
  // UI RENDERING FOR ALL 4 WOODSHED TABS
  // =========================================================================
  function syncRigToAudio() {
    const p = getActivePlayer();
    const WA = window.WoodshedAudio;
    if (!p || !WA) return;
    WA.engine.rig = p.activeRig;
  }

  function formatMinutes(seconds) {
    const mins = Math.floor((seconds || 0) / 60);
    if (mins < 60) return `${mins}m`;
    const h = Math.floor(mins / 60);
    const rem = mins % 60;
    return `${h}h ${rem}m`;
  }

  function updateHeaderBadges() {
    const p = getActivePlayer();
    if (!p) return;

    const sel = document.getElementById('ws-player-select');
    if (sel) {
      sel.innerHTML = ui.vault.players.map(pl =>
        `<option value="${pl.id}" ${pl.id === p.id ? 'selected' : ''}>${escapeHtml(pl.name)}</option>`
      ).join('');
    }

    const acCount = Object.keys(p.tracks.acoustic.completedLessons).length;
    const elCount = Object.keys(p.tracks.electric.completedLessons).length;
    const btnAc = document.getElementById('ws-rig-acoustic');
    const btnEl = document.getElementById('ws-rig-electric');
    const toneWrap = document.getElementById('ws-electric-tone-wrap');

    if (btnAc) {
      btnAc.classList.toggle('active', p.activeRig === 'acoustic');
      const badge = document.getElementById('ws-ac-badge');
      if (badge) badge.textContent = `${acCount}/24`;
    }
    if (btnEl) {
      btnEl.classList.toggle('active', p.activeRig === 'electric');
      const badge = document.getElementById('ws-el-badge');
      if (badge) badge.textContent = `${elCount}/24`;
    }
    if (toneWrap) {
      toneWrap.classList.toggle('hidden', p.activeRig !== 'electric');
    }

    const tr = getActiveTrack();
    const statTime = document.getElementById('ws-stat-time');
    const statStreak = document.getElementById('ws-stat-streak');
    const statSnaps = document.getElementById('ws-stat-snaps');
    if (statTime) statTime.textContent = formatMinutes(tr.practiceSeconds);
    if (statStreak) statStreak.textContent = `${tr.streakDays || 0}d`;
    if (statSnaps) statSnaps.textContent = String(p.history.length);
  }

  function updateAudioDeckUI() {
    const WA = window.WoodshedAudio;
    if (!WA) return;
    const eng = WA.engine;

    const playIcon = document.getElementById('ws-play-icon');
    const playLabel = document.getElementById('ws-play-label');
    if (playIcon) playIcon.className = eng.isPlaying ? 'fa-solid fa-stop' : 'fa-solid fa-play ml-0.5';
    if (playLabel) playLabel.textContent = eng.isPlaying ? 'Stop' : 'Start Practice';

    const bpmVal = document.getElementById('ws-bpm-val');
    const bpmSlider = document.getElementById('ws-bpm-slider');
    if (bpmVal) bpmVal.textContent = `${eng.bpm} BPM`;
    if (bpmSlider) bpmSlider.value = eng.bpm;

    const btnMet = document.getElementById('ws-toggle-metronome');
    const btnSub = document.getElementById('ws-toggle-subclick');
    const btnGtr = document.getElementById('ws-toggle-guitar');
    const btnGrv = document.getElementById('ws-toggle-groove');
    const btnLad = document.getElementById('ws-toggle-ladder');

    if (btnMet) {
      btnMet.classList.toggle('layer-on', eng.metronomeOn);
      btnMet.classList.toggle('layer-off', !eng.metronomeOn);
    }
    if (btnSub) {
      btnSub.classList.toggle('layer-on', eng.metronomeSubdivClick);
      btnSub.classList.toggle('layer-off', !eng.metronomeSubdivClick);
    }
    if (btnGtr) {
      btnGtr.classList.toggle('layer-on', eng.guitarGuideOn);
      btnGtr.classList.toggle('layer-off', !eng.guitarGuideOn);
    }
    if (btnGrv) {
      btnGrv.classList.toggle('layer-on', eng.grooveOn);
      btnGrv.classList.toggle('layer-off', !eng.grooveOn);
    }
    if (btnLad) {
      btnLad.classList.toggle('layer-on', eng.ladderOn);
      btnLad.classList.toggle('layer-off', !eng.ladderOn);
    }

    const btnTone = document.getElementById('ws-btn-electric-tone');
    if (btnTone) {
      btnTone.textContent = eng.electricTone === 'crunch' ? 'Amp: Crunch' : 'Amp: Clean';
    }
  }

  function renderSubTabButtons() {
    document.querySelectorAll('.ws-subtab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.wstab === ui.tab);
    });
    ['curriculum', 'speed', 'progressions', 'chords'].forEach(t => {
      const panel = document.getElementById(`ws-panel-${t}`);
      if (panel) panel.classList.toggle('hidden', t !== ui.tab);
    });
  }

  // --- TAB 1: CURRICULUM & DAILY 15-MIN WORKOUT ---
  function buildDailyWorkout() {
    const WD = window.WoodshedData;
    const tr = getActiveTrack();
    let nextDrillLesson = null;
    let nextProgLesson = null;

    WD.CURRICULUM_STAGES.forEach(st => {
      st.lessons.forEach(ls => {
        if (!tr.completedLessons[ls.id]) {
          if (ls.type === 'drill' && !nextDrillLesson) nextDrillLesson = ls;
          if (ls.type === 'progression' && !nextProgLesson) nextProgLesson = ls;
        }
      });
    });

    const warmupDrill = WD.TECHNIQUE_DRILLS.find(d => d.id === 'fi-spider-crawl') || WD.TECHNIQUE_DRILLS[0];
    const mainDrill = nextDrillLesson
      ? WD.TECHNIQUE_DRILLS.find(d => d.id === nextDrillLesson.refId)
      : WD.TECHNIQUE_DRILLS.find(d => d.id === 'pt-groups-of-4');
    const progLesson = nextProgLesson || { refId: 'I-V-vi-IV', key: 'G', position: 1, flavor: 'alternate', title: 'Four-Chord CAGED Climb' };

    ui.dailyWorkout = {
      warmup: { title: warmupDrill.title, drillId: warmupDrill.id, mins: 4 },
      speed:  { title: mainDrill.title, drillId: mainDrill.id, lessonId: nextDrillLesson ? nextDrillLesson.id : null, mins: 5 },
      harmony:{ title: `${progLesson.key} Major ${progLesson.refId} (${progLesson.flavor === 'alternate' ? 'Color Shapes' : 'Standard'})`, progId: progLesson.refId, key: progLesson.key, pos: progLesson.position, flavor: progLesson.flavor, lessonId: nextProgLesson ? nextProgLesson.id : null, mins: 6 }
    };
  }

  function renderCurriculumPanel() {
    const container = document.getElementById('ws-panel-curriculum');
    if (!container) return;
    const WD = window.WoodshedData;
    const p = getActivePlayer();
    const tr = getActiveTrack();
    const isElectric = p.activeRig === 'electric';
    const rigLabel = isElectric ? 'Electric Guitar' : 'Acoustic Guitar';
    const rigAccent = isElectric ? 'text-sky-400' : 'text-amber-400';

    const doneCount = Object.keys(tr.completedLessons).length;
    const pct = Math.round((doneCount / 24) * 100);

    if (!ui.dailyWorkout) buildDailyWorkout();
    const dw = ui.dailyWorkout;

    let html = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <!-- Progress Overview Card -->
        <div class="p-5 rounded-2xl bg-[#16120f] border border-stone-800/90 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-mono uppercase tracking-wider ${rigAccent} font-bold">
              <i class="fa-solid ${isElectric ? 'fa-bolt' : 'fa-guitar'} mr-1"></i>${rigLabel} Track
            </span>
            <span class="text-xs font-mono text-stone-300 font-bold">${doneCount} / 24 Lessons (${pct}%)</span>
          </div>
          <div class="w-full h-2.5 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
            <div class="h-full ${isElectric ? 'bg-gradient-to-r from-sky-600 to-sky-400' : 'bg-gradient-to-r from-amber-600 to-amber-400'} transition-all" style="width:${pct}%"></div>
          </div>
          <p class="font-serif text-xs text-stone-400 leading-relaxed">
            ${isElectric
              ? 'Electric pathway emphasizes higher-fret CAGED triads, legato hammer/pull burns, alternate-picking speed ladders, and pentatonic lead phrasing.'
              : 'Acoustic pathway emphasizes clean flatpicking, resonant open & CAGED color voicings (sus2, add9, m7), and smooth rhythm transitions.'}
          </p>
        </div>

        <!-- Daily 15-Minute Woodshed Routine -->
        <div class="lg:col-span-2 p-5 rounded-2xl bg-gradient-to-br from-[#1d1712] to-[#13100d] border border-amber-500/30 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                <i class="fa-solid fa-fire mr-1.5"></i>Today's 15-Minute Woodshed Session
              </div>
              <p class="text-xs text-stone-400 mt-0.5">Auto-tailored to ${escapeHtml(p.name)}'s ${rigLabel} progression</p>
            </div>
            <button id="ws-btn-refresh-workout" class="px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 text-xs font-mono">
              <i class="fa-solid fa-rotate mr-1"></i>Refresh Routine
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
            <button data-workout="warmup" class="ws-workout-launch text-left p-3 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/50 transition-all">
              <div class="text-[10px] text-emerald-400 uppercase font-bold">1. Warm-Up (${dw.warmup.mins}m)</div>
              <div class="text-stone-200 font-semibold mt-1 truncate">${escapeHtml(dw.warmup.title)}</div>
              <div class="text-[11px] text-amber-400 mt-1.5">Launch Drill →</div>
            </button>
            <button data-workout="speed" class="ws-workout-launch text-left p-3 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/50 transition-all">
              <div class="text-[10px] text-sky-400 uppercase font-bold">2. Speed Focus (${dw.speed.mins}m)</div>
              <div class="text-stone-200 font-semibold mt-1 truncate">${escapeHtml(dw.speed.title)}</div>
              <div class="text-[11px] text-amber-400 mt-1.5">Launch Speed Lab →</div>
            </button>
            <button data-workout="harmony" class="ws-workout-launch text-left p-3 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/50 transition-all">
              <div class="text-[10px] text-purple-400 uppercase font-bold">3. Fretboard Harmony (${dw.harmony.mins}m)</div>
              <div class="text-stone-200 font-semibold mt-1 truncate">${escapeHtml(dw.harmony.title)}</div>
              <div class="text-[11px] text-amber-400 mt-1.5">Launch CAGED Matrix →</div>
            </button>
          </div>
        </div>
      </div>

      <!-- 6 Curriculum Stages -->
      <div class="space-y-4 mt-4">
    `;

    WD.CURRICULUM_STAGES.forEach(st => {
      const stageDone = st.lessons.filter(l => Boolean(tr.completedLessons[l.id])).length;
      html += `
        <div class="p-4 sm:p-5 rounded-2xl bg-[#14110e] border border-stone-800/80 space-y-3 scroll-mt-20">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800/70 pb-2.5">
            <div>
              <h3 class="font-display text-base sm:text-lg font-bold text-white">${escapeHtml(st.title)}</h3>
              <p class="font-serif text-xs text-stone-400">${escapeHtml(st.summary)}</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-mono ${stageDone === st.lessons.length ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/40' : 'bg-stone-900 text-stone-400 border border-stone-800'}">
              ${stageDone} / ${st.lessons.length} Complete
            </span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      `;

      st.lessons.forEach(ls => {
        const isDone = Boolean(tr.completedLessons[ls.id]);
        let bpmBadge = '';
        if (ls.type === 'drill') {
          const drill = WD.TECHNIQUE_DRILLS.find(d => d.id === ls.refId);
          const pb = tr.drillBestBpm[ls.refId];
          const goal = drill ? (isElectric ? drill.targetBpmElectric : drill.targetBpmAcoustic) : 100;
          bpmBadge = `<span class="text-[11px] font-mono ${pb ? 'text-emerald-400' : 'text-stone-500'}">${pb ? `PB: ${pb} BPM` : `Goal: ${goal} BPM`}</span>`;
        } else {
          bpmBadge = `<span class="text-[11px] font-mono text-amber-400/80">Key ${ls.key} • ${ls.position === 0 ? 'All 5 Pos' : 'Pos ' + ls.position}</span>`;
        }

        html += `
          <div class="p-3.5 rounded-xl bg-[#1b1713] border ${isDone ? 'border-emerald-500/40' : 'border-stone-800'} flex flex-col justify-between gap-2.5">
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${ls.type === 'drill' ? 'bg-sky-950/60 text-sky-300 border border-sky-500/25' : 'bg-amber-950/60 text-amber-300 border border-amber-500/25'}">
                  ${ls.id} • ${ls.type === 'drill' ? 'Technique' : 'CAGED Harmony'}
                </span>
                ${bpmBadge}
              </div>
              <h4 class="font-sans font-semibold text-sm text-stone-100 pt-0.5">${escapeHtml(ls.title)}</h4>
              <p class="text-xs text-stone-400 leading-relaxed">${escapeHtml(ls.desc)}</p>
            </div>
            <div class="flex items-center justify-between gap-2 pt-2 border-t border-stone-800/70 font-mono text-xs">
              <button data-launch-lesson="${ls.id}" class="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 hover:text-stone-950 text-amber-300 border border-amber-500/40 font-semibold transition-colors">
                <i class="fa-solid fa-play mr-1 text-[10px]"></i>Open & Play (${ls.goalMinutes}m)
              </button>
              <button data-toggle-lesson="${ls.id}" class="px-2.5 py-1.5 rounded-lg ${isDone ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50' : 'bg-stone-900 hover:bg-stone-800 text-stone-400 border border-stone-800'} transition-colors">
                <i class="fa-solid ${isDone ? 'fa-circle-check' : 'fa-regular fa-circle'} mr-1"></i>${isDone ? 'Completed' : 'Mark Done'}
              </button>
            </div>
          </div>
        `;
      });

      html += `</div></div>`;
    });

    html += `</div>`;
    container.innerHTML = html;

    // Bind curriculum actions
    const refreshBtn = document.getElementById('ws-btn-refresh-workout');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        buildDailyWorkout();
        renderCurriculumPanel();
      });
    }

    container.querySelectorAll('.ws-workout-launch').forEach(btn => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.workout;
        if (kind === 'warmup') {
          openDrillInLab(dw.warmup.drillId, true);
        } else if (kind === 'speed') {
          openDrillInLab(dw.speed.drillId, true);
        } else if (kind === 'harmony') {
          openProgressionInMatrix(dw.harmony.progId, dw.harmony.key, dw.harmony.pos, dw.harmony.flavor, true);
        }
      });
    });

    container.querySelectorAll('[data-launch-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lid = btn.dataset.launchLesson;
        launchLesson(lid);
      });
    });

    container.querySelectorAll('[data-toggle-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleLessonComplete(btn.dataset.toggleLesson);
      });
    });
  }

  // --- TAB 2: SPEED & TECHNIQUE LAB ---
  function getSelectedDrill() {
    const WD = window.WoodshedData;
    return WD.TECHNIQUE_DRILLS.find(d => d.id === ui.selectedDrillId) || WD.TECHNIQUE_DRILLS[0];
  }

  function renderSpeedLabPanel() {
    const container = document.getElementById('ws-panel-speed');
    if (!container) return;
    const WD = window.WoodshedData;
    const p = getActivePlayer();
    const tr = getActiveTrack();
    const isElectric = p.activeRig === 'electric';
    const drill = getSelectedDrill();

    const drillsInCat = WD.TECHNIQUE_DRILLS.filter(d => d.category === ui.selectedCategory);
    const pb = tr.drillBestBpm[drill.id] || 0;
    const targetBpm = isElectric ? drill.targetBpmElectric : drill.targetBpmAcoustic;
    const subdivLabel = drill.subdiv === 4 ? '16th Notes (4/beat)' : (drill.subdiv === 3 ? 'Triplets (3/beat)' : '8th Notes (2/beat)');

    let html = `
      <!-- Category Pills -->
      <div class="flex flex-wrap items-center gap-1.5 pb-3">
        ${WD.TECHNIQUE_CATEGORIES.map(cat => `
          <button data-drill-cat="${cat.id}" class="px-3 py-1.5 rounded-xl font-mono text-xs border transition-all flex items-center gap-1.5 ${cat.id === ui.selectedCategory ? 'bg-amber-500 text-stone-950 font-bold border-amber-400 shadow' : 'bg-[#171310] text-stone-300 border-stone-800 hover:border-amber-500/40'}">
            <i class="fa-solid ${cat.icon} text-[11px]"></i>
            <span>${cat.num} ${escapeHtml(cat.name)}</span>
          </button>
        `).join('')}
      </div>

      <!-- Drill Cards in Selected Category -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
        ${drillsInCat.map(d => {
          const dPb = tr.drillBestBpm[d.id];
          const dGoal = isElectric ? d.targetBpmElectric : d.targetBpmAcoustic;
          const active = d.id === drill.id;
          return `
            <button data-select-drill="${d.id}" class="text-left p-3 rounded-xl border transition-all ${active ? 'bg-[#221c16] border-amber-500 shadow-lg' : 'bg-[#15120f] border-stone-800/90 hover:border-stone-700'}">
              <div class="flex items-center justify-between text-[11px] font-mono">
                <span class="text-amber-400 font-bold">Drill ${d.code}</span>
                <span class="${dPb >= dGoal ? 'text-emerald-400 font-bold' : (dPb ? 'text-sky-400' : 'text-stone-500')}">
                  ${dPb ? `PB ${dPb} BPM` : `Goal ${dGoal}`}
                </span>
              </div>
              <div class="text-xs font-semibold text-stone-100 mt-1 line-clamp-1">${escapeHtml(d.title)}</div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Active Drill Stage -->
      <div class="p-4 sm:p-6 rounded-2xl bg-[#14110e] border border-stone-800/90 space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800/80 pb-4">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">Drill ${drill.code}</span>
              <h3 class="font-display text-lg sm:text-xl font-bold text-white">${escapeHtml(drill.title)}</h3>
              <span class="px-2 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-300 font-mono text-[11px]">${subdivLabel}</span>
            </div>
            <p class="font-serif text-xs sm:text-sm text-stone-300">${escapeHtml(drill.cue)}</p>
          </div>

          <!-- Fret Transpose, 60s Burn Timer & Log Clean PB -->
          <div class="flex flex-wrap items-center gap-2 shrink-0 font-mono text-xs">
            ${drill.transposable ? `
              <div class="flex items-center gap-1 bg-stone-900 border border-stone-800 rounded-lg px-2 py-1">
                <span class="text-stone-400">Neck Shift:</span>
                <button id="ws-fret-down" class="w-6 h-6 rounded hover:bg-stone-800 text-stone-200 font-bold">-</button>
                <span class="text-amber-400 font-bold w-8 text-center">${ui.fretShift >= 0 ? '+' + ui.fretShift : ui.fretShift}</span>
                <button id="ws-fret-up" class="w-6 h-6 rounded hover:bg-stone-800 text-stone-200 font-bold">+</button>
              </div>
            ` : ''}

            ${drill.endurance60s ? `
              <button id="ws-btn-60s-burn" class="px-3 py-1.5 rounded-lg ${ui.enduranceRunning ? 'bg-red-600 text-white border-red-400 animate-pulse' : 'bg-stone-900 hover:bg-red-950/60 text-red-300 border-red-500/40'} border font-bold">
                <i class="fa-solid fa-stopwatch mr-1"></i>${ui.enduranceRunning ? `Burn: ${ui.enduranceTimerSec}s` : 'Start 60s Burn'}
              </button>
            ` : ''}

            <button id="ws-btn-log-pb" class="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-500 hover:text-stone-950 border border-emerald-500/50 text-emerald-300 font-bold transition-colors" title="Save current tempo as your Personal Best Clean BPM for this rig">
              <i class="fa-solid fa-trophy mr-1"></i>Log Clean PB (${window.WoodshedAudio.engine.bpm} BPM)
            </button>
            <div class="px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-400">
              Best: <strong class="text-emerald-400">${pb ? pb + ' BPM' : '—'}</strong> / Goal ${targetBpm}
            </div>
          </div>
        </div>

        <!-- Live 15-Fret SVG Neck -->
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between text-[11px] font-mono text-stone-400">
            <span>LIVE 15-FRET FINGERBOARD GUIDE</span>
            <div class="flex items-center gap-3">
              <span><i class="fa-solid fa-circle text-[9px] mr-1" style="color:#f59e0b"></i>1 Index</span>
              <span><i class="fa-solid fa-circle text-[9px] mr-1" style="color:#10b981"></i>2 Middle</span>
              <span><i class="fa-solid fa-circle text-[9px] mr-1" style="color:#38bdf8"></i>3 Ring</span>
              <span><i class="fa-solid fa-circle text-[9px] mr-1" style="color:#c084fc"></i>4 Pinky</span>
            </div>
          </div>
          <div id="ws-live-neck-box" class="p-2 sm:p-3 rounded-xl bg-[#0e0c0a] border border-stone-800/80">
            ${renderHorizontalNeckSvg(drill.notes, ui.fretShift, ui.activeNoteHighlight)}
          </div>
        </div>

        <!-- Interactive 6-String Scrolling TAB Grid -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-[11px] font-mono text-stone-400">
            <span>SYNCHRONIZED TABLATURE & PICKING LANE (Click any note column to audition)</span>
            <span>∏ = Downstroke • ∨ = Upstroke • H = Hammer-On • P = Pull-Off</span>
          </div>
          <div class="ws-tab-scroll custom-scrollbar">
            ${renderDrillTabGridHtml(drill)}
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-drill-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.selectedCategory = btn.dataset.drillCat;
        const first = WD.TECHNIQUE_DRILLS.find(d => d.category === ui.selectedCategory);
        if (first) selectDrill(first.id, false);
        else renderSpeedLabPanel();
      });
    });

    container.querySelectorAll('[data-select-drill]').forEach(btn => {
      btn.addEventListener('click', () => selectDrill(btn.dataset.selectDrill, false));
    });

    const fDown = document.getElementById('ws-fret-down');
    const fUp = document.getElementById('ws-fret-up');
    if (fDown) fDown.addEventListener('click', () => adjustFretShift(-1));
    if (fUp) fUp.addEventListener('click', () => adjustFretShift(1));

    const btnPb = document.getElementById('ws-btn-log-pb');
    if (btnPb) {
      btnPb.addEventListener('click', () => {
        const currBpm = window.WoodshedAudio.engine.bpm;
        const prev = tr.drillBestBpm[drill.id] || 0;
        tr.drillBestBpm[drill.id] = Math.max(prev, currBpm);
        recordSnapshot(`${p.activeRig === 'electric' ? 'Electric' : 'Acoustic'}: ${drill.title} @ ${currBpm} BPM`);
        renderSpeedLabPanel();
        notifyToast(`Logged ${currBpm} BPM Personal Best on ${drill.title}!`);
      });
    }

    const btnBurn = document.getElementById('ws-btn-60s-burn');
    if (btnBurn) {
      btnBurn.addEventListener('click', toggle60sBurn);
    }

    container.querySelectorAll('[data-audition-step]').forEach(col => {
      col.addEventListener('click', () => {
        const idx = parseInt(col.dataset.auditionStep, 10);
        const n = drill.notes[idx];
        if (!n) return;
        const af = n.f === 0 ? 0 : Math.max(0, Math.min(22, n.f + ui.fretShift));
        const midi = WD.STRING_MIDI[n.s] + af;
        const ctx = window.WoodshedAudio.ensureContext();
        window.WoodshedAudio.playGuitarNote(midi, ctx.currentTime, 0.85, n.p, 1.0);
        ui.activeNoteHighlight = { index: idx, string: n.s, fret: af, finger: n.fn, pick: n.p };
        updateLiveDrillHighlight(ui.activeNoteHighlight);
      });
    });
  }

  function renderDrillTabGridHtml(drill) {
    const strOrder = [5, 4, 3, 2, 1, 0]; // e B G D A E top-to-bottom
    const strLabels = ['e', 'B', 'G', 'D', 'A', 'E'];
    let colsHtml = `
      <div class="flex flex-col items-center pr-2 mr-1 border-r border-stone-800 select-none">
        ${strLabels.map(l => `<div class="h-[22px] flex items-center font-mono text-xs font-bold text-amber-400">${l}</div>`).join('')}
        <div class="ws-tab-pick-cell text-stone-500">Pick</div>
      </div>
    `;

    drill.notes.forEach((n, idx) => {
      const af = n.f === 0 ? 0 : Math.max(0, Math.min(22, n.f + ui.fretShift));
      const isAct = ui.activeNoteHighlight && ui.activeNoteHighlight.index === idx;
      const pickGlyph = n.p === 'D' ? '∏' : (n.p === 'U' ? '∨' : n.p);
      colsHtml += `<div class="ws-tab-col ${isAct ? 'col-active' : ''}" data-audition-step="${idx}" id="ws-tab-col-${idx}">`;
      strOrder.forEach(sIdx => {
        if (n.s === sIdx) {
          colsHtml += `<div class="ws-tab-cell"><span class="ws-tab-note-pill">${af}</span></div>`;
        } else {
          colsHtml += `<div class="ws-tab-cell"></div>`;
        }
      });
      colsHtml += `<div class="ws-tab-pick-cell">${pickGlyph}</div></div>`;
    });

    return `<div class="ws-tab-grid">${colsHtml}</div>`;
  }

  function updateLiveDrillHighlight(hl) {
    ui.activeNoteHighlight = hl;
    document.querySelectorAll('.ws-tab-col.col-active').forEach(el => el.classList.remove('col-active'));
    if (hl && typeof hl.index === 'number') {
      const col = document.getElementById(`ws-tab-col-${hl.index}`);
      if (col) {
        col.classList.add('col-active');
      }
    }
    const neckBox = document.getElementById('ws-live-neck-box');
    if (neckBox) {
      neckBox.innerHTML = renderHorizontalNeckSvg(getSelectedDrill().notes, ui.fretShift, hl);
    }
  }

  // --- TAB 3: CAGED PROGRESSION MATRIX (All 18 Progressions x 12 Keys x 5 Positions) ---
  function getSelectedProgression() {
    const WD = window.WoodshedData;
    return WD.PROGRESSIONS.find(p => p.id === ui.selectedProgId) || WD.PROGRESSIONS[0];
  }

  function buildActiveProgressionPlaybackSequence() {
    const WD = window.WoodshedData;
    const prog = getSelectedProgression();
    const allPositions = WD.buildProgressionPositions(prog.numerals, ui.selectedKeyId, ui.selectedFlavor);
    const seq = [];

    if (ui.selectedPosition === 0) {
      // Climb all 5 CAGED positions continuously!
      allPositions.forEach((pos, pIdx) => {
        pos.chords.forEach((v, cIdx) => {
          seq.push({ voicing: v, posNumber: pos.positionNumber, posIdx: pIdx, chordIdx: cIdx });
        });
      });
    } else {
      const pos = allPositions[Math.max(0, Math.min(4, ui.selectedPosition - 1))];
      pos.chords.forEach((v, cIdx) => {
        seq.push({ voicing: v, posNumber: pos.positionNumber, posIdx: pos.positionNumber - 1, chordIdx: cIdx });
      });
    }
    return { prog, allPositions, seq };
  }

  function renderProgressionsPanel() {
    const container = document.getElementById('ws-panel-progressions');
    if (!container) return;
    const WD = window.WoodshedData;
    const tr = getActiveTrack();
    const p = getActivePlayer();

    const filteredProgs = ui.selectedVolume === 0
      ? WD.PROGRESSIONS
      : WD.PROGRESSIONS.filter(pr => pr.volume === ui.selectedVolume);

    const { prog, allPositions } = buildActiveProgressionPlaybackSequence();
    const shownPositions = (ui.selectedPosition === 0 || ui.showFullMatrix)
      ? allPositions
      : [allPositions[Math.max(0, Math.min(4, ui.selectedPosition - 1))]];

    let html = `
      <!-- Filter Row: Volume, Progression Selector, 12 Keys & Flavor -->
      <div class="p-4 sm:p-5 rounded-2xl bg-[#14110e] border border-stone-800/90 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <!-- Volume Filter Pills -->
          <div class="flex flex-wrap items-center gap-1 font-mono text-xs">
            <span class="text-stone-500 mr-1">Series:</span>
            ${[0,1,2,3,4,5,6].map(v => `
              <button data-prog-vol="${v}" class="px-2.5 py-1 rounded-lg border transition-colors ${ui.selectedVolume === v ? 'bg-amber-500 text-stone-950 font-bold border-amber-400' : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'}">
                ${v === 0 ? 'All 18' : 'Vol ' + v}
              </button>
            `).join('')}
          </div>

          <!-- Standard vs Alternate/Color Shapes -->
          <div class="flex items-center gap-1.5 font-mono text-xs">
            <div class="flex rounded-lg bg-stone-900 border border-stone-800 p-0.5">
              <button data-prog-flavor="standard" class="px-3 py-1 rounded-md transition-all ${ui.selectedFlavor === 'standard' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'}">
                Standard Shapes
              </button>
              <button data-prog-flavor="alternate" class="px-3 py-1 rounded-md transition-all ${ui.selectedFlavor === 'alternate' ? 'bg-purple-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'}">
                Color / Extensions
              </button>
            </div>
            <button id="ws-btn-bars-per-chord" class="px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-800 hover:border-amber-500/40 text-stone-300">
              ${ui.barsPerChord} ${ui.barsPerChord === 1 ? 'Bar' : 'Bars'}/Chord
            </button>
          </div>
        </div>

        <!-- Progression Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          ${filteredProgs.map(pr => `
            <button data-select-prog="${pr.id}" class="text-left p-2.5 rounded-xl border transition-all ${pr.id === prog.id ? 'bg-[#241d16] border-amber-500 shadow' : 'bg-[#181411] border-stone-800 hover:border-stone-700'}">
              <div class="font-mono text-xs font-bold ${pr.id === prog.id ? 'text-amber-400' : 'text-stone-200'}">${escapeHtml(pr.title)}</div>
              <div class="text-[11px] text-stone-400 truncate mt-0.5">${escapeHtml(pr.subtitle)}</div>
            </button>
          `).join('')}
        </div>

        <!-- 12 Keys & 5 CAGED Positions Bar -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-stone-800/80">
          <div class="flex flex-wrap items-center gap-1 font-mono text-xs">
            <span class="text-stone-500 mr-1">Key:</span>
            ${WD.KEYS.map(k => `
              <button data-prog-key="${k.id}" class="px-2.5 py-1 rounded-lg border transition-colors ${ui.selectedKeyId === k.id ? 'bg-amber-500 text-stone-950 font-bold border-amber-400' : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-amber-500/40'}">
                ${k.label}
              </button>
            `).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-1 font-mono text-xs">
            <span class="text-stone-500 mr-1">CAGED Zone:</span>
            ${[1,2,3,4,5].map((posNum, i) => `
              <button data-prog-pos="${posNum}" class="px-2.5 py-1 rounded-lg border transition-colors ${ui.selectedPosition === posNum ? 'bg-emerald-500 text-stone-950 font-bold border-emerald-400' : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-emerald-500/40'}">
                Pos ${posNum} (${['E','D','C','A','G'][i]})
              </button>
            `).join('')}
            <button data-prog-pos="0" class="px-2.5 py-1 rounded-lg border transition-colors ${ui.selectedPosition === 0 ? 'bg-sky-500 text-stone-950 font-bold border-sky-400' : 'bg-stone-900 text-sky-300 border-sky-500/30 hover:border-sky-400'}">
              <i class="fa-solid fa-stairs mr-1"></i>Climb All 5
            </button>
          </div>
        </div>
      </div>

      <!-- Active Progression Stage -->
      <div class="p-4 sm:p-6 rounded-2xl bg-[#14110e] border border-stone-800/90 space-y-5 mt-4">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800/80 pb-3">
          <div>
            <h3 class="font-display text-lg sm:text-xl font-bold text-white">
              ${escapeHtml(WD.KEYS.find(k => k.id === ui.selectedKeyId).label)} Major — ${escapeHtml(prog.title)}
              <span class="text-sm font-mono text-amber-400 ml-2">(${ui.selectedFlavor === 'alternate' ? 'Color / Alternate Shapes' : 'Standard Shapes'})</span>
            </h3>
            <p class="font-serif text-xs text-stone-400 mt-0.5">${escapeHtml(prog.vibe)}</p>
          </div>
          ${ui.selectedPosition !== 0 ? `
            <button id="ws-btn-toggle-full-matrix" class="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 font-mono text-xs">
              <i class="fa-solid fa-table-cells mr-1"></i>${ui.showFullMatrix ? 'Focus Single Position' : 'Show All 5 Positions Spread'}
            </button>
          ` : ''}
        </div>

        <div class="space-y-6">
          ${shownPositions.map(pos => {
            const masteryKey = `${prog.id}__${ui.selectedKeyId}__pos${pos.positionNumber}__${ui.selectedFlavor}`;
            const isMastered = Boolean(tr.progMastery[masteryKey]);
            return `
              <div class="p-4 rounded-xl bg-[#191512] border border-stone-800/80 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 font-mono text-xs">
                    <span class="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold">
                      Position ${pos.positionNumber} (${pos.cagedAnchor}-Shape Root)
                    </span>
                    <span class="text-stone-400">${escapeHtml(pos.zoneLabel)}</span>
                  </div>
                  <button data-toggle-mastery="${masteryKey}" class="px-2.5 py-1 rounded-lg font-mono text-xs border transition-colors ${isMastered ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50' : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-white'}">
                    <i class="fa-solid ${isMastered ? 'fa-check-double' : 'fa-check'} mr-1"></i>${isMastered ? 'Position Mastered' : 'Mark Position Mastered'}
                  </button>
                </div>

                <div class="grid grid-cols-2 ${pos.chords.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'} gap-3">
                  ${pos.chords.map((v, cIdx) => `
                    <div class="ws-chord-card p-3 text-center space-y-1"
                         id="ws-prog-card-${pos.positionNumber}-${cIdx}"
                         data-audition-prog="${pos.positionNumber}:${cIdx}"
                         title="Click to hear ${escapeHtml(v.chordName)} arpeggiated string-by-string">
                      <div class="flex items-center justify-between text-[11px] font-mono px-1">
                        <span class="text-amber-400/90 font-bold">${v.degree}</span>
                        <span class="text-stone-500">${escapeHtml(v.caged)}-form</span>
                      </div>
                      <div class="font-display text-lg font-bold text-white">${escapeHtml(v.chordName)}</div>
                      ${renderChordSvg(v, 'fingers')}
                      <div class="text-[10px] font-mono text-stone-400"><i class="fa-solid fa-volume-high mr-1 text-amber-400"></i>Click to Strum</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Shady River Bard Catalog Song Bridges -->
        ${prog.bardSongs && prog.bardSongs.length ? `
          <div class="p-4 rounded-xl bg-gradient-to-r from-amber-950/30 to-stone-900/60 border border-amber-500/25 space-y-2.5">
            <div class="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              <i class="fa-solid fa-record-vinyl mr-1.5"></i>Apply This Progression in Shady River Bard Song Studio
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              ${prog.bardSongs.map(bs => `
                <button data-jump-bard-song="${bs.id}" class="text-left p-3 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/50 transition-all flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-white truncate">${escapeHtml(bs.title)}</div>
                    <div class="text-[11px] font-mono text-stone-400">Key ${bs.key} • ~${bs.tempo} BPM</div>
                  </div>
                  <span class="px-2 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono text-[10px] shrink-0">
                    Jam →
                  </span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-prog-vol]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.selectedVolume = parseInt(btn.dataset.progVol, 10);
        const list = ui.selectedVolume === 0 ? WD.PROGRESSIONS : WD.PROGRESSIONS.filter(x => x.volume === ui.selectedVolume);
        if (list.length && !list.some(x => x.id === ui.selectedProgId)) {
          ui.selectedProgId = list[0].id;
        }
        syncLiveProgressionIfPlaying();
        renderProgressionsPanel();
      });
    });

    container.querySelectorAll('[data-prog-flavor]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.selectedFlavor = btn.dataset.progFlavor;
        syncLiveProgressionIfPlaying();
        renderProgressionsPanel();
      });
    });

    const btnBars = document.getElementById('ws-btn-bars-per-chord');
    if (btnBars) {
      btnBars.addEventListener('click', () => {
        ui.barsPerChord = ui.barsPerChord === 1 ? 2 : 1;
        syncLiveProgressionIfPlaying();
        renderProgressionsPanel();
      });
    }

    container.querySelectorAll('[data-select-prog]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.selectedProgId = btn.dataset.selectProg;
        syncLiveProgressionIfPlaying();
        renderProgressionsPanel();
      });
    });

    container.querySelectorAll('[data-prog-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.selectedKeyId = btn.dataset.progKey;
        syncLiveProgressionIfPlaying();
        renderProgressionsPanel();
      });
    });

    container.querySelectorAll('[data-prog-pos]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.selectedPosition = parseInt(btn.dataset.progPos, 10);
        syncLiveProgressionIfPlaying();
        renderProgressionsPanel();
      });
    });

    const btnMatrix = document.getElementById('ws-btn-toggle-full-matrix');
    if (btnMatrix) {
      btnMatrix.addEventListener('click', () => {
        ui.showFullMatrix = !ui.showFullMatrix;
        renderProgressionsPanel();
      });
    }

    container.querySelectorAll('[data-toggle-mastery]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mk = btn.dataset.toggleMastery;
        if (tr.progMastery[mk]) delete tr.progMastery[mk];
        else tr.progMastery[mk] = new Date().toISOString();
        recordSnapshot(`${p.activeRig === 'electric' ? 'Electric' : 'Acoustic'}: Mastered ${prog.title} (${ui.selectedKeyId})`);
        renderProgressionsPanel();
      });
    });

    container.querySelectorAll('[data-audition-prog]').forEach(card => {
      card.addEventListener('click', () => {
        const parts = card.dataset.auditionProg.split(':');
        const posNum = parseInt(parts[0], 10);
        const cIdx = parseInt(parts[1], 10);
        const pos = allPositions[posNum - 1];
        if (pos && pos.chords[cIdx]) {
          const ctx = window.WoodshedAudio.ensureContext();
          window.WoodshedAudio.strumVoicing(pos.chords[cIdx], ctx.currentTime, { arpeggio: true, duration: 1.5, gain: 0.9 });
          card.classList.add('chord-card-playing');
          setTimeout(() => card.classList.remove('chord-card-playing'), 850);
        }
      });
    });

    container.querySelectorAll('[data-jump-bard-song]').forEach(btn => {
      btn.addEventListener('click', () => {
        jumpToBardSongInStudio(btn.dataset.jumpBardSong);
      });
    });
  }

  // --- TAB 4: ALL CHORDS EXPLORER & STARRED FLASHCARD DECK ---
  function renderChordsExplorerPanel() {
    const container = document.getElementById('ws-panel-chords');
    if (!container) return;
    const WD = window.WoodshedData;
    const tr = getActiveTrack();
    const groups = ['all', 'Triads & Sus', '7th & Jazz Voicings', 'Extended (9 / 11 / 13)', 'starred'];

    const keyMeta = WD.KEYS.find(k => k.semi === ui.chordRootSemi) || WD.KEYS[0];
    const filteredQuals = ui.chordGroupFilter === 'all' || ui.chordGroupFilter === 'starred'
      ? WD.CHORD_QUALITIES
      : WD.CHORD_QUALITIES.filter(q => q.group === ui.chordGroupFilter);

    if (ui.chordGroupFilter !== 'starred' && !filteredQuals.some(q => q.id === ui.chordQualId) && filteredQuals.length) {
      ui.chordQualId = filteredQuals[0].id;
    }

    let voicingsToRender = [];
    if (ui.chordGroupFilter === 'starred') {
      voicingsToRender = (tr.starredChords || []).map(sc => {
        const list = WD.getVoicingsForChord(sc.rootSemi, sc.qualId, false);
        const v = list[sc.vIdx] || list[0];
        return { voicing: v, rootSemi: sc.rootSemi, qualId: sc.qualId, vIdx: sc.vIdx || 0 };
      });
    } else {
      const list = WD.getVoicingsForChord(ui.chordRootSemi, ui.chordQualId, keyMeta.preferFlat);
      voicingsToRender = list.map((v, idx) => ({
        voicing: v, rootSemi: ui.chordRootSemi, qualId: ui.chordQualId, vIdx: idx
      }));
    }

    let html = `
      <div class="p-4 sm:p-5 rounded-2xl bg-[#14110e] border border-stone-800/90 space-y-4">
        <!-- Root Note Selector -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-1 font-mono text-xs">
            <span class="text-stone-500 mr-1">Root:</span>
            ${WD.KEYS.map(k => `
              <button data-chord-root="${k.semi}" class="px-2.5 py-1 rounded-lg border transition-colors ${ui.chordRootSemi === k.semi && ui.chordGroupFilter !== 'starred' ? 'bg-amber-500 text-stone-950 font-bold border-amber-400' : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-amber-500/40'}">
                ${k.label}
              </button>
            `).join('')}
          </div>

          <!-- Dot Labels Switcher -->
          <div class="flex items-center gap-1 font-mono text-xs bg-stone-900 border border-stone-800 rounded-lg p-0.5">
            ${['fingers', 'notes', 'frets'].map(m => `
              <button data-dot-mode="${m}" class="px-2.5 py-1 rounded-md capitalize ${ui.chordDotLabelMode === m ? 'bg-stone-800 text-amber-400 font-bold' : 'text-stone-400 hover:text-white'}">
                ${m}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Category Group Filter -->
        <div class="flex flex-wrap items-center gap-1.5 font-mono text-xs pt-2 border-t border-stone-800/80">
          ${groups.map(g => `
            <button data-chord-group="${g}" class="px-3 py-1.5 rounded-lg border transition-colors ${ui.chordGroupFilter === g ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 font-bold' : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-white'}">
              ${g === 'all' ? 'All 25 Chord Types' : (g === 'starred' ? `★ My Warm-Up Deck (${(tr.starredChords || []).length})` : g)}
            </button>
          `).join('')}
        </div>

        <!-- Chord Quality Pills -->
        ${ui.chordGroupFilter !== 'starred' ? `
          <div class="flex flex-wrap items-center gap-1.5 font-mono text-xs">
            ${filteredQuals.map(q => {
              const shortTag = q.id.endsWith('_jazz') ? 'Shell/Drop' : q.name.replace(/\(.*\)/, '').trim();
              return `
              <button data-chord-qual="${q.id}" class="px-2.5 py-1 rounded-lg border transition-all ${ui.chordQualId === q.id ? 'bg-amber-500 text-stone-950 font-bold border-amber-400' : 'bg-[#1a1613] text-stone-300 border-stone-800 hover:border-stone-700'}">
                ${escapeHtml(keyMeta.sharp + q.suffix)} <span class="opacity-70 text-[10px]">(${escapeHtml(shortTag)})</span>
              </button>
            `;
            }).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Voicing Diagram Cards Grid -->
      <div class="p-4 sm:p-6 rounded-2xl bg-[#14110e] border border-stone-800/90 mt-4">
        ${voicingsToRender.length === 0 ? `
          <div class="py-10 text-center text-stone-400 font-mono text-xs">
            No starred chords in your warm-up deck yet—click the ★ icon on any chord diagram to pin it here!
          </div>
        ` : `
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            ${voicingsToRender.map((item, idx) => {
              const v = item.voicing;
              const starKey = `${item.rootSemi}_${item.qualId}_${item.vIdx}`;
              const isStarred = (tr.starredChords || []).some(s => `${s.rootSemi}_${s.qualId}_${s.vIdx}` === starKey);
              return `
                <div class="ws-chord-card p-3.5 flex flex-col justify-between text-center space-y-2" data-explorer-idx="${idx}">
                  <div class="flex items-center justify-between text-xs font-mono">
                    <span class="px-1.5 py-0.5 rounded bg-stone-900 text-amber-400 text-[10px] border border-stone-800">${escapeHtml(v.caged)}</span>
                    <button data-star-voicing="${item.rootSemi}:${item.qualId}:${item.vIdx}" class="text-sm ${isStarred ? 'text-amber-400' : 'text-stone-600 hover:text-amber-300'}" title="Pin to Warm-Up Deck">
                      <i class="fa-${isStarred ? 'solid' : 'regular'} fa-star"></i>
                    </button>
                  </div>
                  <div>
                    <div class="font-display text-lg font-bold text-white">${escapeHtml(v.chordName)}</div>
                    <div class="text-[11px] font-mono text-stone-400 truncate">${escapeHtml(v.label)}</div>
                  </div>
                  ${renderChordSvg(v, ui.chordDotLabelMode)}
                  <div class="grid grid-cols-2 gap-1.5 font-mono text-[11px] pt-1">
                    <button data-strum-mode="arp" data-voicing-card="${idx}" class="py-1 rounded bg-stone-900 hover:bg-amber-500 hover:text-stone-950 text-stone-300 border border-stone-800 transition-colors">
                      Arpeggio
                    </button>
                    <button data-strum-mode="strum" data-voicing-card="${idx}" class="py-1 rounded bg-stone-900 hover:bg-amber-500 hover:text-stone-950 text-stone-300 border border-stone-800 transition-colors">
                      Strum
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;

    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-chord-root]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.chordRootSemi = parseInt(btn.dataset.chordRoot, 10);
        if (ui.chordGroupFilter === 'starred') ui.chordGroupFilter = 'all';
        renderChordsExplorerPanel();
      });
    });

    container.querySelectorAll('[data-dot-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.chordDotLabelMode = btn.dataset.dotMode;
        renderChordsExplorerPanel();
      });
    });

    container.querySelectorAll('[data-chord-group]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.chordGroupFilter = btn.dataset.chordGroup;
        renderChordsExplorerPanel();
      });
    });

    container.querySelectorAll('[data-chord-qual]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.chordQualId = btn.dataset.chordQual;
        renderChordsExplorerPanel();
      });
    });

    container.querySelectorAll('[data-star-voicing]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const [rs, qid, vi] = btn.dataset.starVoicing.split(':');
        const rNum = parseInt(rs, 10), vNum = parseInt(vi, 10);
        if (!tr.starredChords) tr.starredChords = [];
        const existingIdx = tr.starredChords.findIndex(s => s.rootSemi === rNum && s.qualId === qid && s.vIdx === vNum);
        if (existingIdx >= 0) tr.starredChords.splice(existingIdx, 1);
        else tr.starredChords.push({ rootSemi: rNum, qualId: qid, vIdx: vNum });
        saveVault();
        renderChordsExplorerPanel();
      });
    });

    container.querySelectorAll('[data-voicing-card]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.voicingCard, 10);
        const isArp = btn.dataset.strumMode === 'arp';
        const item = voicingsToRender[idx];
        if (!item) return;
        const ctx = window.WoodshedAudio.ensureContext();
        window.WoodshedAudio.strumVoicing(item.voicing, ctx.currentTime, {
          arpeggio: isArp,
          duration: isArp ? 1.6 : 1.4,
          gain: 0.9
        });
      });
    });

    container.querySelectorAll('[data-explorer-idx]').forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.explorerIdx, 10);
        const item = voicingsToRender[idx];
        if (!item) return;
        const ctx = window.WoodshedAudio.ensureContext();
        window.WoodshedAudio.strumVoicing(item.voicing, ctx.currentTime, { arpeggio: true, duration: 1.5, gain: 0.9 });
      });
    });
  }

  // =========================================================================
  // PLAYBACK ORCHESTRATION, LESSONS, TUNER & SAVE/TIME-MACHINE MODALS
  // =========================================================================
  function selectDrill(drillId, autoPlay) {
    const WD = window.WoodshedData;
    const drill = WD.TECHNIQUE_DRILLS.find(d => d.id === drillId);
    if (!drill) return;
    ui.selectedDrillId = drill.id;
    ui.selectedCategory = drill.category;
    ui.fretShift = 0;
    ui.activeNoteHighlight = null;

    const p = getActivePlayer();
    const tr = getActiveTrack();
    const savedPb = tr.drillBestBpm[drill.id];
    const defaultBpm = p.activeRig === 'electric' ? drill.defaultBpmElectric : drill.defaultBpmAcoustic;
    const WA = window.WoodshedAudio;
    WA.engine.bpm = savedPb ? Math.max(50, savedPb - 4) : defaultBpm;
    WA.engine.subdiv = drill.subdiv;
    WA.engine.ladderTargetBpm = p.activeRig === 'electric' ? drill.targetBpmElectric : drill.targetBpmAcoustic;

    if (WA.engine.isPlaying) {
      WA.stop(true);
    }
    updateAudioDeckUI();
    renderSpeedLabPanel();
    if (autoPlay) startWoodshedPlayback();
  }

  function adjustFretShift(delta) {
    ui.fretShift = Math.max(-2, Math.min(10, ui.fretShift + delta));
    window.WoodshedAudio.engine.fretShift = ui.fretShift;
    renderSpeedLabPanel();
  }

  function toggle60sBurn() {
    if (ui.enduranceRunning) {
      clearInterval(ui.enduranceInterval);
      ui.enduranceRunning = false;
      window.WoodshedAudio.stop();
      renderSpeedLabPanel();
      return;
    }
    ui.enduranceTimerSec = 60;
    ui.enduranceRunning = true;
    if (ui.tab !== 'speed') switchWoodshedSubTab('speed');
    if (!window.WoodshedAudio.engine.isPlaying) startWoodshedPlayback();
    renderSpeedLabPanel();

    ui.enduranceInterval = setInterval(() => {
      ui.enduranceTimerSec--;
      const btn = document.getElementById('ws-btn-60s-burn');
      if (btn) btn.innerHTML = `<i class="fa-solid fa-stopwatch mr-1"></i>Burn: ${ui.enduranceTimerSec}s`;
      if (ui.enduranceTimerSec <= 0) {
        clearInterval(ui.enduranceInterval);
        ui.enduranceRunning = false;
        window.WoodshedAudio.stop();
        markPracticeActivity(60);
        renderSpeedLabPanel();
        updateHeaderBadges();
        notifyToast('60-Second Endurance Burn Complete! Great stamina work!');
      }
    }, 1000);
  }

  function syncLiveProgressionIfPlaying() {
    const WA = window.WoodshedAudio;
    if (!WA.engine.isPlaying || WA.engine.mode !== 'progression') return;
    const { seq } = buildActiveProgressionPlaybackSequence();
    WA.engine.progressionSequence = seq;
    WA.engine.barsPerChord = ui.barsPerChord;
  }

  function startWoodshedPlayback() {
    const WA = window.WoodshedAudio;
    syncRigToAudio();

    if (ui.tab === 'progressions') {
      const { seq } = buildActiveProgressionPlaybackSequence();
      WA.start({
        mode: 'progression',
        progressionSequence: seq,
        barsPerChord: ui.barsPerChord
      });
    } else {
      // Default to active Speed/Technique drill (even if started from Curriculum or Chords)
      if (ui.tab !== 'speed') switchWoodshedSubTab('speed');
      const drill = getSelectedDrill();
      WA.start({
        mode: 'drill',
        subdiv: drill.subdiv,
        drillNotes: drill.notes,
        fretShift: ui.fretShift
      });
    }

    startSessionTimer();
    updateAudioDeckUI();
  }

  function stopWoodshedPlayback() {
    window.WoodshedAudio.stop(true);
    stopSessionTimer();
    ui.activeNoteHighlight = null;
    document.querySelectorAll('.ws-beat-orb').forEach(o => {
      o.classList.remove('beat-down', 'beat-up');
    });
    document.querySelectorAll('.chord-card-playing').forEach(c => c.classList.remove('chord-card-playing'));
    const hudStatus = document.getElementById('ws-hud-live-status');
    if (hudStatus) hudStatus.textContent = 'Ready';
    updateAudioDeckUI();
  }

  function startSessionTimer() {
    stopSessionTimer();
    ui.sessionTickId = setInterval(() => {
      if (window.WoodshedAudio && window.WoodshedAudio.engine.isPlaying) {
        markPracticeActivity(5);
        updateHeaderBadges();
      }
    }, 5000);
  }

  function stopSessionTimer() {
    if (ui.sessionTickId) {
      clearInterval(ui.sessionTickId);
      ui.sessionTickId = null;
    }
  }

  function openDrillInLab(drillId, autoPlay) {
    switchWoodshedSubTab('speed');
    selectDrill(drillId, autoPlay);
  }

  function openProgressionInMatrix(progId, keyId, posNum, flavor, autoPlay) {
    ui.selectedVolume = 0;
    ui.selectedProgId = progId;
    ui.selectedKeyId = keyId || 'G';
    ui.selectedPosition = typeof posNum === 'number' ? posNum : 1;
    ui.selectedFlavor = flavor || 'standard';
    switchWoodshedSubTab('progressions');
    if (autoPlay) startWoodshedPlayback();
  }

  function launchLesson(lessonId) {
    const WD = window.WoodshedData;
    let found = null;
    WD.CURRICULUM_STAGES.forEach(s => s.lessons.forEach(l => { if (l.id === lessonId) found = l; }));
    if (!found) return;
    if (found.type === 'drill') {
      openDrillInLab(found.refId, true);
    } else {
      openProgressionInMatrix(found.refId, found.key, found.position, found.flavor, true);
    }
    notifyToast(`Launched ${found.id}: ${found.title}`);
  }

  function toggleLessonComplete(lessonId) {
    const p = getActivePlayer();
    const tr = getActiveTrack();
    if (tr.completedLessons[lessonId]) {
      delete tr.completedLessons[lessonId];
      saveVault();
    } else {
      tr.completedLessons[lessonId] = new Date().toISOString();
      buildDailyWorkout();
      recordSnapshot(`${p.activeRig === 'electric' ? 'Electric' : 'Acoustic'}: Completed Lesson ${lessonId}`);
    }
    updateHeaderBadges();
    renderCurriculumPanel();
  }

  function jumpToBardSongInStudio(songId) {
    stopWoodshedPlayback();
    setAppMode('studio');
    if (window.PracticeApp && window.PracticeApp.state) {
      const pkgs = window.PracticeApp.state.allPackages || [];
      const found = pkgs.find(p => p.id === songId);
      if (found) {
        window.PracticeApp.loadPracticePackage(found).then(() => {
          window.PracticeApp.applyPreset('guitar');
        });
      }
    }
  }

  // --- SAVE / EXPORT / TIME-MACHINE MODAL ---
  function openTimeMachineModal() {
    const modal = document.getElementById('ws-timemachine-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    renderTimeMachineModalBody();
  }

  function renderTimeMachineModalBody() {
    const body = document.getElementById('ws-timemachine-body');
    if (!body) return;
    const p = getActivePlayer();
    const WD = window.WoodshedData;
    const allLessons = [];
    WD.CURRICULUM_STAGES.forEach(s => s.lessons.forEach(l => allLessons.push(l)));

    const shareUrl = `${window.location.origin}${window.location.pathname}?mode=woodshed&restore=${encodeURIComponent(encodeCompactRestoreCode(p))}`;

    body.innerHTML = `
      <!-- 1. Universal Save File Export / Import (Family Friendly, Zero Cloud API) -->
      <div class="p-4 rounded-xl bg-[#1b1612] border border-amber-500/30 space-y-3">
        <div class="flex items-center justify-between">
          <div class="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
            <i class="fa-solid fa-file-shield mr-1.5"></i>1. Portable Family Save File (.woodshed.json)
          </div>
          <span class="text-[11px] font-mono text-stone-400">${ui.vault.players.length} Player Profile(s)</span>
        </div>
        <p class="text-xs text-stone-300 leading-relaxed">
          Download a backup file containing every family player's independent Acoustic & Electric progress and full historical Time-Machine checkpoints—no account or cloud API needed.
        </p>
        <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button id="ws-btn-export-json" class="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold transition-colors">
            <i class="fa-solid fa-download mr-1.5"></i>Export Save File
          </button>
          <label class="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 cursor-pointer transition-colors">
            <i class="fa-solid fa-upload mr-1.5 text-emerald-400"></i>Import Save File
            <input type="file" id="ws-input-import-json" accept=".json,application/json" class="hidden">
          </label>
          <button id="ws-btn-copy-bookmark" class="px-3 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-sky-300 transition-colors" title="Copy a self-contained bookmark URL encoding ${escapeHtml(p.name)}'s current progress">
            <i class="fa-solid fa-bookmark mr-1.5"></i>Copy Progress Bookmark Link
          </button>
        </div>
      </div>

      <!-- 2. Time-Machine Historical Checkpoints -->
      <div class="p-4 rounded-xl bg-[#181410] border border-stone-800 space-y-2.5">
        <div class="text-xs font-mono uppercase tracking-wider text-sky-400 font-bold">
          <i class="fa-solid fa-clock-rotate-left mr-1.5"></i>2. Pick a Place in Time (${escapeHtml(p.name)}'s Checkpoints)
        </div>
        <div class="max-h-44 overflow-y-auto custom-scrollbar space-y-1.5 pr-1">
          ${p.history.length === 0 ? `<div class="text-xs text-stone-500 font-mono py-3">No checkpoints recorded yet.</div>` : p.history.map((h, idx) => {
            const dt = new Date(h.ts);
            const dateStr = dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' + dt.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
            return `
              <div class="p-2.5 rounded-lg bg-stone-900/90 border border-stone-800 flex items-center justify-between gap-2 text-xs font-mono">
                <div class="min-w-0">
                  <div class="text-stone-200 font-semibold truncate">${escapeHtml(h.label)}</div>
                  <div class="text-[10px] text-stone-400">${escapeHtml(dateStr)} • Acoustic ${h.summary ? h.summary.acLessons : 0}/24 • Electric ${h.summary ? h.summary.elLessons : 0}/24</div>
                </div>
                <button data-restore-snap="${idx}" class="px-2.5 py-1 rounded bg-sky-500/15 hover:bg-sky-500 hover:text-stone-950 text-sky-300 border border-sky-500/35 shrink-0 transition-colors">
                  Restore
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 3. Cookies-Cleared Milestone Rebuilder (Zero File Needed!) -->
      <div class="p-4 rounded-xl bg-[#181410] border border-stone-800 space-y-3">
        <div class="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
          <i class="fa-solid fa-wand-magic-sparkles mr-1.5"></i>3. Fresh Browser / Cleared Cookies Milestone Rebuilder
        </div>
        <p class="text-xs text-stone-400">
          Cleared your browser data without a save file? Pick where you left off in the curriculum and your comfortable clean tempo to reconstruct your progression immediately:
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5 font-mono text-xs">
          <div>
            <label class="text-[10px] text-stone-400 uppercase block mb-1">Instrument Track</label>
            <select id="ws-rebuild-rig" class="w-full px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-700 text-stone-200">
              <option value="acoustic" ${p.activeRig === 'acoustic' ? 'selected' : ''}>Acoustic Guitar</option>
              <option value="electric" ${p.activeRig === 'electric' ? 'selected' : ''}>Electric Guitar</option>
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="text-[10px] text-stone-400 uppercase block mb-1">Completed Up Through</label>
            <select id="ws-rebuild-lesson" class="w-full px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-700 text-stone-200">
              ${allLessons.map(l => `<option value="${l.id}">${l.id}: ${escapeHtml(l.title)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-[10px] text-stone-400 uppercase block mb-1">Baseline Clean BPM</label>
            <input type="number" id="ws-rebuild-bpm" min="50" max="180" value="88" class="w-full px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-700 text-amber-400 font-bold">
          </div>
        </div>
        <button id="ws-btn-run-rebuild" class="px-3.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 hover:text-stone-950 border border-emerald-500/50 text-emerald-300 font-mono text-xs font-bold transition-colors">
          Reconstruct Milestone Progress
        </button>
      </div>
    `;

    // Bind Export
    document.getElementById('ws-btn-export-json').addEventListener('click', () => {
      const payload = JSON.stringify(ui.vault, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `shady-river-woodshed-${stamp}.woodshed.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      notifyToast('Downloaded portable .woodshed.json family save file!');
    });

    // Bind Import
    document.getElementById('ws-input-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.players) || !parsed.players.length) {
            throw new Error('Not a valid Woodshed save file');
          }
          ui.vault = parsed;
          saveVault();
          syncRigToAudio();
          renderAll();
          renderTimeMachineModalBody();
          notifyToast(`Imported ${parsed.players.length} player profile(s) with Time-Machine history!`);
        } catch (err) {
          alert('Could not import save file: ' + err.message);
        }
      };
      reader.readAsText(file);
    });

    // Bind Copy Bookmark URL
    document.getElementById('ws-btn-copy-bookmark').addEventListener('click', () => {
      navigator.clipboard.writeText(shareUrl).then(() => {
        notifyToast('Copied personal progress recovery link to clipboard!');
      }).catch(() => {
        prompt('Copy your recovery bookmark URL:', shareUrl);
      });
    });

    // Bind Snapshot Restore
    body.querySelectorAll('[data-restore-snap]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.restoreSnap, 10);
        const snap = p.history[idx];
        if (!snap || !snap.tracks) return;
        p.tracks = deepClone(snap.tracks);
        if (snap.rig) p.activeRig = snap.rig;
        recordSnapshot(`Rolled back to: ${snap.label}`);
        syncRigToAudio();
        renderAll();
        renderTimeMachineModalBody();
        notifyToast(`Restored checkpoint: ${snap.label}`);
      });
    });

    // Bind Milestone Rebuilder
    document.getElementById('ws-btn-run-rebuild').addEventListener('click', () => {
      const targetRig = document.getElementById('ws-rebuild-rig').value;
      const targetLesson = document.getElementById('ws-rebuild-lesson').value;
      const baseBpm = Math.max(40, Math.min(200, parseInt(document.getElementById('ws-rebuild-bpm').value, 10) || 88));

      const tr = p.tracks[targetRig];
      const nowIso = new Date().toISOString();
      let reached = false;
      allLessons.forEach(ls => {
        if (!reached) {
          tr.completedLessons[ls.id] = nowIso;
          if (ls.type === 'drill') {
            tr.drillBestBpm[ls.refId] = Math.max(tr.drillBestBpm[ls.refId] || 0, baseBpm);
          }
        }
        if (ls.id === targetLesson) reached = true;
      });
      p.activeRig = targetRig;
      buildDailyWorkout();
      recordSnapshot(`Reconstructed ${targetRig} milestone through ${targetLesson} @ ${baseBpm} BPM`);
      syncRigToAudio();
      renderAll();
      renderTimeMachineModalBody();
      notifyToast(`Rebuilt ${targetRig} progress through ${targetLesson}!`);
    });
  }

  // --- CHROMATIC GUITAR TUNER MODAL ---
  function openTunerModal() {
    const modal = document.getElementById('ws-tuner-modal');
    if (!modal) return;
    stopWoodshedPlayback();
    modal.classList.remove('hidden');

    const statusEl = document.getElementById('ws-tuner-status');
    const noteEl = document.getElementById('ws-tuner-note');
    const freqEl = document.getElementById('ws-tuner-freq');
    const needleEl = document.getElementById('ws-tuner-needle');
    const stringBadgeEl = document.getElementById('ws-tuner-string');

    window.WoodshedAudio.startTuner((reading) => {
      if (!reading.detected) {
        if (statusEl) statusEl.textContent = 'Pluck a single open string near your microphone...';
        return;
      }
      if (noteEl) noteEl.textContent = reading.note;
      if (freqEl) freqEl.textContent = `${reading.freq.toFixed(1)} Hz (${reading.cents >= 0 ? '+' : ''}${reading.cents} cents)`;
      if (stringBadgeEl) stringBadgeEl.textContent = `Closest String: ${reading.closestString}`;
      const pct = Math.max(4, Math.min(96, 50 + reading.cents));
      if (needleEl) needleEl.style.left = `${pct}%`;
      if (statusEl) {
        statusEl.textContent = Math.abs(reading.cents) <= 4
          ? 'In Tune! Spot on.'
          : (reading.cents < 0 ? 'Flat — tighten tuning peg slightly' : 'Sharp — loosen tuning peg slightly');
        statusEl.className = `text-xs font-mono font-bold ${Math.abs(reading.cents) <= 4 ? 'text-emerald-400' : 'text-amber-400'}`;
      }
    }).catch(() => {
      if (statusEl) statusEl.textContent = 'Microphone permission declined — click any reference string button below to tune by ear!';
    });
  }

  function closeTunerModal() {
    window.WoodshedAudio.stopTuner();
    const modal = document.getElementById('ws-tuner-modal');
    if (modal) modal.classList.add('hidden');
  }

  // =========================================================================
  // MODE SWITCHING (SONG STUDIO <-> THE WOODSHED) & GLOBAL WIRING
  // =========================================================================
  function setAppMode(newMode) {
    ui.mode = newMode === 'woodshed' ? 'woodshed' : 'studio';
    const studioStage = document.getElementById('song-studio-stage');
    const woodshedStage = document.getElementById('woodshed-stage');
    const studioToolbar = document.getElementById('studio-header-controls');
    const btnModeStudio = document.getElementById('btn-mode-studio');
    const btnModeWoodshed = document.getElementById('btn-mode-woodshed');

    if (ui.mode === 'woodshed') {
      if (window.PracticeApp && window.PracticeApp.state && window.PracticeApp.state.isPlaying) {
        window.PracticeApp.pause();
      }
      if (studioStage) studioStage.classList.add('hidden');
      if (studioToolbar) studioToolbar.classList.add('hidden');
      if (woodshedStage) woodshedStage.classList.remove('hidden');
      if (btnModeWoodshed) btnModeWoodshed.classList.add('ws-mode-pill-active-amber');
      if (btnModeStudio) btnModeStudio.classList.remove('ws-mode-pill-active-amber');
      renderAll();
    } else {
      stopWoodshedPlayback();
      if (woodshedStage) woodshedStage.classList.add('hidden');
      if (studioStage) studioStage.classList.remove('hidden');
      if (studioToolbar) studioToolbar.classList.remove('hidden');
      if (btnModeStudio) btnModeStudio.classList.add('ws-mode-pill-active-amber');
      if (btnModeWoodshed) btnModeWoodshed.classList.remove('ws-mode-pill-active-amber');
      // If Song Studio deferred loading its initial song because page booted in ?mode=woodshed, load it now!
      if (window.PracticeApp && typeof window.PracticeApp.ensureInitialSongLoaded === 'function') {
        window.PracticeApp.ensureInitialSongLoaded();
      }
    }

    const url = new URL(window.location);
    if (ui.mode === 'woodshed') {
      url.searchParams.set('mode', 'woodshed');
    } else {
      url.searchParams.delete('mode');
    }
    window.history.replaceState({}, '', url);
  }

  function switchWoodshedSubTab(tabName) {
    if (window.WoodshedAudio && window.WoodshedAudio.engine.isPlaying) {
      stopWoodshedPlayback();
    }
    ui.tab = tabName;
    renderSubTabButtons();
    if (tabName === 'curriculum') renderCurriculumPanel();
    else if (tabName === 'speed') renderSpeedLabPanel();
    else if (tabName === 'progressions') renderProgressionsPanel();
    else if (tabName === 'chords') renderChordsExplorerPanel();
  }

  function renderAll() {
    updateHeaderBadges();
    updateAudioDeckUI();
    renderSubTabButtons();
    if (ui.tab === 'curriculum') renderCurriculumPanel();
    else if (ui.tab === 'speed') renderSpeedLabPanel();
    else if (ui.tab === 'progressions') renderProgressionsPanel();
    else if (ui.tab === 'chords') renderChordsExplorerPanel();
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function notifyToast(msg) {
    let el = document.getElementById('ws-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ws-toast';
      el.className = 'fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-stone-900/95 border border-amber-500/60 text-amber-300 font-mono text-xs shadow-2xl transition-opacity duration-300';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => { el.style.opacity = '0'; }, 3100);
  }

  function bindGlobalWoodshedEvents() {
    const WA = window.WoodshedAudio;

    // Mode switcher buttons
    const btnStudio = document.getElementById('btn-mode-studio');
    const btnWoodshed = document.getElementById('btn-mode-woodshed');
    if (btnStudio) btnStudio.addEventListener('click', () => setAppMode('studio'));
    if (btnWoodshed) btnWoodshed.addEventListener('click', () => setAppMode('woodshed'));

    // Player Profile Controls
    const playerSel = document.getElementById('ws-player-select');
    if (playerSel) {
      playerSel.addEventListener('change', (e) => {
        stopWoodshedPlayback();
        ui.vault.activePlayerId = e.target.value;
        ui.dailyWorkout = null;
        saveVault();
        syncRigToAudio();
        renderAll();
      });
    }

    const btnAddPlayer = document.getElementById('ws-btn-add-player');
    if (btnAddPlayer) {
      btnAddPlayer.addEventListener('click', () => {
        const name = prompt('Enter player name (e.g., family member or kid):');
        if (!name || !name.trim()) return;
        const np = createPlayer(name.trim());
        ui.vault.players.push(np);
        ui.vault.activePlayerId = np.id;
        ui.dailyWorkout = null;
        recordSnapshot(`Created profile for ${np.name}`);
        syncRigToAudio();
        renderAll();
        notifyToast(`Welcome to The Woodshed, ${np.name}!`);
      });
    }

    // Acoustic / Electric Rig Switchers
    ['acoustic', 'electric'].forEach(rig => {
      const btn = document.getElementById(`ws-rig-${rig}`);
      if (btn) {
        btn.addEventListener('click', () => {
          const p = getActivePlayer();
          if (!p || p.activeRig === rig) return;
          p.activeRig = rig;
          ui.dailyWorkout = null;
          syncRigToAudio();
          saveVault();
          renderAll();
          notifyToast(`Switched to ${p.name}'s ${rig === 'electric' ? 'Electric' : 'Acoustic'} Guitar profile!`);
        });
      }
    });

    const btnElectricTone = document.getElementById('ws-btn-electric-tone');
    if (btnElectricTone) {
      btnElectricTone.addEventListener('click', () => {
        WA.engine.electricTone = WA.engine.electricTone === 'crunch' ? 'clean' : 'crunch';
        updateAudioDeckUI();
      });
    }

    // Sub-tab buttons
    document.querySelectorAll('.ws-subtab').forEach(btn => {
      btn.addEventListener('click', () => switchWoodshedSubTab(btn.dataset.wstab));
    });

    // Audio Deck Transport & Tempo
    const btnPlay = document.getElementById('ws-btn-play');
    if (btnPlay) {
      btnPlay.addEventListener('click', () => {
        if (WA.engine.isPlaying) stopWoodshedPlayback();
        else startWoodshedPlayback();
      });
    }

    const bpmSlider = document.getElementById('ws-bpm-slider');
    if (bpmSlider) {
      bpmSlider.addEventListener('input', (e) => {
        WA.engine.bpm = parseInt(e.target.value, 10);
        updateAudioDeckUI();
        const pbBtn = document.getElementById('ws-btn-log-pb');
        if (pbBtn) pbBtn.innerHTML = `<i class="fa-solid fa-trophy mr-1"></i>Log Clean PB (${WA.engine.bpm} BPM)`;
      });
    }

    document.querySelectorAll('[data-bpm-nudge]').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = parseInt(btn.dataset.bpmNudge, 10);
        WA.engine.bpm = Math.max(40, Math.min(220, WA.engine.bpm + delta));
        updateAudioDeckUI();
        const pbBtn = document.getElementById('ws-btn-log-pb');
        if (pbBtn) pbBtn.innerHTML = `<i class="fa-solid fa-trophy mr-1"></i>Log Clean PB (${WA.engine.bpm} BPM)`;
      });
    });

    const btnTap = document.getElementById('ws-btn-tap-tempo');
    if (btnTap) {
      btnTap.addEventListener('click', () => {
        const now = performance.now();
        ui.tapTimes = ui.tapTimes.filter(t => now - t < 2500);
        ui.tapTimes.push(now);
        if (ui.tapTimes.length >= 2) {
          let sum = 0;
          for (let i = 1; i < ui.tapTimes.length; i++) sum += (ui.tapTimes[i] - ui.tapTimes[i - 1]);
          const avgMs = sum / (ui.tapTimes.length - 1);
          WA.engine.bpm = Math.max(40, Math.min(220, Math.round(60000 / avgMs)));
          updateAudioDeckUI();
        }
      });
    }

    // Audio Layer Toggles
    const bindToggle = (id, prop) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('click', () => {
          WA.engine[prop] = !WA.engine[prop];
          updateAudioDeckUI();
        });
      }
    };
    bindToggle('ws-toggle-metronome', 'metronomeOn');
    bindToggle('ws-toggle-subclick', 'metronomeSubdivClick');
    bindToggle('ws-toggle-guitar', 'guitarGuideOn');
    bindToggle('ws-toggle-groove', 'grooveOn');
    bindToggle('ws-toggle-ladder', 'ladderOn');

    // Modals: Save/Time-Machine & Tuner
    const btnOpenTm = document.getElementById('ws-btn-open-timemachine');
    const btnCloseTm = document.getElementById('ws-timemachine-close');
    const tmModal = document.getElementById('ws-timemachine-modal');
    if (btnOpenTm) btnOpenTm.addEventListener('click', openTimeMachineModal);
    if (btnCloseTm) btnCloseTm.addEventListener('click', () => tmModal.classList.add('hidden'));

    const btnOpenTuner = document.getElementById('ws-btn-open-tuner');
    const btnCloseTuner = document.getElementById('ws-tuner-close');
    if (btnOpenTuner) btnOpenTuner.addEventListener('click', openTunerModal);
    if (btnCloseTuner) btnCloseTuner.addEventListener('click', closeTunerModal);

    document.querySelectorAll('[data-ref-string-midi]').forEach(btn => {
      btn.addEventListener('click', () => {
        const midi = parseInt(btn.dataset.refStringMidi, 10);
        const ctx = WA.ensureContext();
        WA.playGuitarNote(midi, ctx.currentTime, 1.8, 'D', 1.0);
      });
    });

    // Visual Callbacks from Sample-Accurate Scheduler
    WA.engine.onVisualEvent = (evt) => {
      if (evt.type === 'beat' || evt.type === 'progBeat') {
        const beat = evt.payload.beat;
        document.querySelectorAll('.ws-beat-orb').forEach(orb => {
          const b = parseInt(orb.dataset.wsbeat, 10);
          orb.classList.toggle('beat-down', b === beat && beat === 1);
          orb.classList.toggle('beat-up', b === beat && beat !== 1);
        });
        const barHud = document.getElementById('ws-hud-bar');
        if (barHud) barHud.textContent = `Bar ${evt.payload.bar}`;
      }

      if (evt.type === 'drillNote' && ui.tab === 'speed') {
        updateLiveDrillHighlight(evt.payload);
      }

      if (evt.type === 'progBeat' && ui.tab === 'progressions') {
        document.querySelectorAll('.chord-card-playing').forEach(c => c.classList.remove('chord-card-playing'));
        const act = evt.payload.activeItem;
        const nxt = evt.payload.nextItem;
        if (act) {
          const card = document.getElementById(`ws-prog-card-${act.posNumber}-${act.chordIdx}`);
          if (card) card.classList.add('chord-card-playing');
          const hudStatus = document.getElementById('ws-hud-live-status');
          if (hudStatus) {
            hudStatus.textContent = `Pos ${act.posNumber}: ${act.voicing.chordName}` + (nxt ? ` → ${nxt.voicing.chordName}` : '');
          }
        }
      }
    };

    WA.engine.onTempoLadderBump = (newBpm) => {
      updateAudioDeckUI();
      notifyToast(`Speed Ladder +${WA.engine.ladderIncrement} BPM → Now at ${newBpm} BPM!`);
    };

    // Spacebar Play/Stop when in Woodshed Mode (unless typing in an input)
    document.addEventListener('keydown', (e) => {
      if (ui.mode !== 'woodshed') return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (WA.engine.isPlaying) stopWoodshedPlayback();
        else startWoodshedPlayback();
      }
    });
  }

  function init() {
    loadVault();
    syncRigToAudio();
    bindGlobalWoodshedEvents();

    const params = new URLSearchParams(window.location.search);
    const startInWoodshed = params.get('mode') === 'woodshed' || window.location.hash === '#woodshed';
    setAppMode(startInWoodshed ? 'woodshed' : 'studio');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.WoodshedApp = {
    ui: ui,
    setAppMode: setAppMode,
    stopWoodshedPlayback: stopWoodshedPlayback
  };
})();
