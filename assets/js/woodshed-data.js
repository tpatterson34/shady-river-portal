/**
 * The Woodshed — Algorithmic CAGED Chord, Progression, Technique Drill & Curriculum Engine
 * The Shady River Bard Portal (100% Universal Music Theory & Original Coaching Data)
 */
(function () {
  'use strict';

  // Standard tuning MIDI pitches: String 6 (Low E) -> String 1 (High e)
  // Index 0 = Low E (E2=40), 1 = A2(45), 2 = D3(50), 3 = G3(55), 4 = B3(59), 5 = E4(64)
  const STRING_MIDI = [40, 45, 50, 55, 59, 64];
  const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'e'];

  const KEYS = [
    { id: 'A',  label: 'A',      sharp: 'A',  flat: 'A',  semi: 9,  preferFlat: false },
    { id: 'Bb', label: 'A#/Bb',  sharp: 'A#', flat: 'Bb', semi: 10, preferFlat: true  },
    { id: 'B',  label: 'B',      sharp: 'B',  flat: 'B',  semi: 11, preferFlat: false },
    { id: 'C',  label: 'C',      sharp: 'C',  flat: 'C',  semi: 0,  preferFlat: false },
    { id: 'Db', label: 'C#/Db',  sharp: 'C#', flat: 'Db', semi: 1,  preferFlat: true  },
    { id: 'D',  label: 'D',      sharp: 'D',  flat: 'D',  semi: 2,  preferFlat: false },
    { id: 'Eb', label: 'D#/Eb',  sharp: 'D#', flat: 'Eb', semi: 3,  preferFlat: true  },
    { id: 'E',  label: 'E',      sharp: 'E',  flat: 'E',  semi: 4,  preferFlat: false },
    { id: 'F',  label: 'F',      sharp: 'F',  flat: 'F',  semi: 5,  preferFlat: true  },
    { id: 'Gb', label: 'F#/Gb',  sharp: 'F#', flat: 'Gb', semi: 6,  preferFlat: false },
    { id: 'G',  label: 'G',      sharp: 'G',  flat: 'G',  semi: 7,  preferFlat: false },
    { id: 'Ab', label: 'G#/Ab',  sharp: 'G#', flat: 'Ab', semi: 8,  preferFlat: true  }
  ];

  const NOTE_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const NOTE_FLAT  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const NOTE_DUAL  = ['C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B'];

  function noteName(semi, preferFlat, dual) {
    const s = ((semi % 12) + 12) % 12;
    if (dual) return NOTE_DUAL[s];
    return preferFlat ? NOTE_FLAT[s] : NOTE_SHARP[s];
  }

  /**
   * Movable Voicing Templates
   * Each template defines:
   * - refString: 0..5 (0=Low E, 1=A, 2=D, 3=G) where the chord root anchor sits
   * - refOffset: offset of refString relative to template's zero-nut anchor
   * - offsets: 6-element array (null = muted 'x', integer >= 0 = fret when base anchor = 0)
   * - fingers: 6-element array (0 = open/barre nut, 1..4 = index..pinky) when fretted (shifted when barred)
   * - barre: optional { from: stringIdx, to: stringIdx, offset: int }
   * - caged: 'E' | 'D' | 'C' | 'A' | 'G' | 'Shell' | 'Drop2' | 'Drop3' | ' Triad'
   * - label: short voicing descriptor
   */
  const VOICING_TEMPLATES = {
    maj: [
      { caged: 'E', label: 'E-Shape Barre',   refString: 0, refOffset: 0, offsets: [0, 2, 2, 1, 0, 0], fingers: [1, 3, 4, 2, 1, 1], barre: { from: 0, to: 5, offset: 0 } },
      { caged: 'D', label: 'D-Shape Voicing', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 3, 2], fingers: [0, 0, 1, 2, 4, 3] },
      { caged: 'C', label: 'C-Shape Voicing', refString: 1, refOffset: 3, offsets: [null, 3, 2, 0, 1, 0], fingers: [0, 4, 3, 1, 2, 1], barre: { from: 3, to: 5, offset: 0 } },
      { caged: 'A', label: 'A-Shape Barre',   refString: 1, refOffset: 0, offsets: [null, 0, 2, 2, 2, 0], fingers: [0, 1, 3, 3, 3, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'G-Shape Triad',   refString: 0, refOffset: 3, offsets: [null, null, 0, 0, 0, 3], fingers: [0, 0, 1, 1, 1, 4], barre: { from: 2, to: 4, offset: 0 }, openAlt: { offsets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] } }
    ],
    min: [
      { caged: 'E', label: 'Em-Shape Barre',   refString: 0, refOffset: 0, offsets: [0, 2, 2, 0, 0, 0], fingers: [1, 3, 4, 1, 1, 1], barre: { from: 0, to: 5, offset: 0 } },
      { caged: 'D', label: 'Dm-Shape Voicing', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 3, 1], fingers: [0, 0, 1, 3, 4, 2] },
      { caged: 'C', label: 'Cm-Shape Triad',   refString: 1, refOffset: 3, offsets: [null, 3, 1, 0, 1, null], fingers: [0, 4, 2, 1, 3, 0] },
      { caged: 'A', label: 'Am-Shape Barre',   refString: 1, refOffset: 0, offsets: [null, 0, 2, 2, 1, 0], fingers: [0, 1, 3, 4, 2, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'Gm-Shape Triad',   refString: 0, refOffset: 3, offsets: [3, null, 0, 3, 3, null], fingers: [2, 0, 1, 3, 4, 0], openAlt: { offsets: [3, 1, 0, 0, 3, 3], fingers: [2, 1, 0, 0, 3, 4] } }
    ],
    sus2: [
      { caged: 'E', label: 'E-Zone Sus2',  refString: 0, refOffset: 0, offsets: [0, 2, 4, 4, 0, 0], fingers: [1, 2, 3, 4, 1, 1], barre: { from: 0, to: 5, offset: 0 } },
      { caged: 'D', label: 'Dsus2 Shape',  refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 3, 0], fingers: [0, 0, 1, 3, 4, 1], barre: { from: 2, to: 5, offset: 0 } },
      { caged: 'A', label: 'Asus2 Barre',  refString: 1, refOffset: 0, offsets: [null, 0, 2, 2, 0, 0], fingers: [0, 1, 3, 4, 1, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'Gsus2 Voicing',refString: 0, refOffset: 3, offsets: [null, null, 0, 2, 3, 3], fingers: [0, 0, 1, 2, 3, 4], openAlt: { offsets: [3, 0, 0, 2, 3, 3], fingers: [2, 0, 0, 1, 3, 4] } }
    ],
    sus4: [
      { caged: 'E', label: 'Esus4 Barre',  refString: 0, refOffset: 0, offsets: [0, 2, 2, 2, 0, 0], fingers: [1, 2, 3, 4, 1, 1], barre: { from: 0, to: 5, offset: 0 } },
      { caged: 'D', label: 'Dsus4 Shape',  refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 3, 3], fingers: [0, 0, 1, 2, 3, 4] },
      { caged: 'C', label: 'Csus4 Shape',  refString: 1, refOffset: 3, offsets: [null, 3, 3, 0, 1, null], fingers: [0, 3, 4, 1, 2, 0] },
      { caged: 'A', label: 'Asus4 Barre',  refString: 1, refOffset: 0, offsets: [null, 0, 2, 2, 3, 0], fingers: [0, 1, 2, 3, 4, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'Gsus4 Shape',  refString: 0, refOffset: 3, offsets: [null, null, 0, 0, 1, 3], fingers: [0, 0, 1, 1, 2, 4] }
    ],
    add9: [
      { caged: 'E', label: 'Eadd9 Voicing', refString: 0, refOffset: 0, offsets: [0, 2, 4, 1, 0, 0], fingers: [1, 3, 4, 2, 1, 1], barre: { from: 0, to: 5, offset: 0 } },
      { caged: 'D', label: 'Dadd9 Triad',   refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 3, 0], fingers: [0, 0, 1, 3, 4, 1] },
      { caged: 'C', label: 'Cadd9 Shape',   refString: 1, refOffset: 3, offsets: [null, 3, 2, 0, 3, 0], fingers: [0, 3, 2, 1, 4, 1], openAlt: { offsets: [null, 3, 2, 0, 3, 3], fingers: [0, 2, 1, 0, 3, 4] } },
      { caged: 'A', label: 'Aadd9 Shape',   refString: 1, refOffset: 0, offsets: [null, 0, 2, 4, 2, 0], fingers: [0, 1, 2, 4, 3, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'Gadd9 Shape',   refString: 0, refOffset: 3, offsets: [3, null, 0, 2, 0, 3], fingers: [3, 0, 1, 2, 1, 4] }
    ],
    '5': [
      { caged: 'E', label: 'Root-6 Power 5', refString: 0, refOffset: 0, offsets: [0, 2, 2, null, null, null], fingers: [1, 3, 4, 0, 0, 0] },
      { caged: 'A', label: 'Root-5 Power 5', refString: 1, refOffset: 0, offsets: [null, 0, 2, 2, null, null], fingers: [0, 1, 3, 4, 0, 0] },
      { caged: 'D', label: 'Root-4 Power 5', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 3, null], fingers: [0, 0, 1, 3, 4, 0] }
    ],
    '6': [
      { caged: 'E', label: 'Root-6 Maj6', refString: 0, refOffset: 0, offsets: [0, null, 2, 1, 2, null], fingers: [1, 0, 3, 2, 4, 0] },
      { caged: 'A', label: 'Root-5 Maj6', refString: 1, refOffset: 0, offsets: [null, 0, 2, 2, 2, 2], fingers: [0, 1, 3, 3, 3, 3], barre: { from: 2, to: 5, offset: 2 } },
      { caged: 'D', label: 'Root-4 Maj6', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 0, 2], fingers: [0, 0, 1, 3, 1, 4] },
      { caged: 'C', label: 'C6 Voicing',  refString: 1, refOffset: 3, offsets: [null, 3, 2, 2, 1, null], fingers: [0, 4, 2, 3, 1, 0] }
    ],
    m6: [
      { caged: 'E', label: 'Root-6 Min6', refString: 0, refOffset: 0, offsets: [0, null, 2, 0, 2, null], fingers: [1, 0, 3, 1, 4, 0] },
      { caged: 'A', label: 'Root-5 Min6', refString: 1, refOffset: 0, offsets: [null, 0, 2, 2, 1, 2], fingers: [0, 1, 3, 3, 2, 4] },
      { caged: 'D', label: 'Root-4 Min6', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 0, 1], fingers: [0, 0, 1, 3, 1, 2] }
    ],
    maj7: [
      { caged: 'E', label: 'E-Shape Maj7', refString: 0, refOffset: 0, offsets: [0, null, 1, 1, 0, null], fingers: [1, 0, 3, 4, 2, 0] },
      { caged: 'D', label: 'D-Shape Maj7', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 2, 2], fingers: [0, 0, 1, 3, 3, 3], barre: { from: 3, to: 5, offset: 2 } },
      { caged: 'C', label: 'C-Shape Maj7', refString: 1, refOffset: 3, offsets: [null, 3, 2, 0, 0, 0], fingers: [0, 4, 3, 1, 1, 1], barre: { from: 3, to: 5, offset: 0 } },
      { caged: 'A', label: 'A-Shape Maj7', refString: 1, refOffset: 0, offsets: [null, 0, 2, 1, 2, 0], fingers: [0, 1, 3, 2, 4, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'G-Shape Maj7', refString: 0, refOffset: 3, offsets: [3, null, 0, 0, 0, 2], fingers: [3, 0, 1, 1, 1, 2] }
    ],
    maj7_jazz: [
      { caged: 'Shell', label: 'Shell Maj7 (R-7-3)', refString: 0, refOffset: 0, offsets: [0, null, 1, 1, null, null], fingers: [1, 0, 2, 3, 0, 0] },
      { caged: 'Shell', label: 'Shell Maj7 (A-Str)', refString: 1, refOffset: 3, offsets: [null, 3, 2, 4, null, null], fingers: [0, 2, 1, 4, 0, 0] },
      { caged: 'Drop2', label: 'Drop 2 Maj7 (Top 4)',refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 2, 2], fingers: [0, 0, 1, 3, 3, 3] },
      { caged: 'Drop2', label: 'Drop 2 Maj7 (1st Inv)',refString: 4, refOffset: 0, offsets: [null, null, 1, 3, 0, 2], fingers: [0, 0, 2, 4, 1, 3] },
      { caged: 'Drop3', label: 'Drop 3 Maj7 (6-432)',refString: 0, refOffset: 0, offsets: [0, null, 1, 1, 0, null], fingers: [1, 0, 3, 4, 2, 0] }
    ],
    '7': [
      { caged: 'E', label: 'E-Shape Dom7', refString: 0, refOffset: 0, offsets: [0, 2, 0, 1, 0, 0], fingers: [1, 3, 1, 2, 1, 1], barre: { from: 0, to: 5, offset: 0 } },
      { caged: 'D', label: 'D-Shape Dom7', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4] },
      { caged: 'C', label: 'C-Shape Dom7', refString: 1, refOffset: 3, offsets: [null, 3, 2, 3, 1, null], fingers: [0, 3, 2, 4, 1, 0] },
      { caged: 'A', label: 'A-Shape Dom7', refString: 1, refOffset: 0, offsets: [null, 0, 2, 0, 2, 0], fingers: [0, 1, 3, 1, 4, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'G-Shape Dom7', refString: 0, refOffset: 3, offsets: [3, null, 0, 0, 0, 1], fingers: [3, 0, 1, 1, 1, 2] }
    ],
    '7_jazz': [
      { caged: 'Shell', label: 'Shell Dom7 (6-Str)', refString: 0, refOffset: 0, offsets: [0, null, 0, 1, null, null], fingers: [1, 0, 2, 3, 0, 0] },
      { caged: 'Shell', label: 'Shell Dom7 (5-Str)', refString: 1, refOffset: 2, offsets: [null, 2, 1, 2, null, null], fingers: [0, 2, 1, 3, 0, 0] },
      { caged: 'Drop2', label: 'Drop 2 Dom7 (Root)', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 1, 2], fingers: [0, 0, 1, 3, 2, 4] },
      { caged: 'Drop2', label: 'Drop 2 Dom7 (1st Inv)', refString: 4, refOffset: 0, offsets: [null, null, 1, 2, 0, 2], fingers: [0, 0, 2, 3, 1, 4] },
      { caged: 'Drop3', label: 'Drop 3 Dom7 (6-432)', refString: 0, refOffset: 0, offsets: [0, null, 0, 1, 0, null], fingers: [1, 0, 2, 4, 3, 0] }
    ],
    m7: [
      { caged: 'E', label: 'Em7 Barre',    refString: 0, refOffset: 0, offsets: [0, 2, 0, 0, 0, 0], fingers: [1, 3, 1, 1, 1, 1], barre: { from: 0, to: 5, offset: 0 } },
      { caged: 'D', label: 'Dm7 Voicing',  refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 1, 1], fingers: [0, 0, 1, 3, 2, 2] },
      { caged: 'C', label: 'Cm7 Voicing',  refString: 1, refOffset: 3, offsets: [null, 3, 1, 3, 1, null], fingers: [0, 3, 1, 4, 1, 0] },
      { caged: 'A', label: 'Am7 Barre',    refString: 1, refOffset: 0, offsets: [null, 0, 2, 0, 1, 0], fingers: [0, 1, 3, 1, 2, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'G', label: 'Gm7 Jazz Box', refString: 0, refOffset: 0, offsets: [0, null, 0, 0, 0, null], fingers: [1, 0, 2, 3, 4, 0] }
    ],
    m7_jazz: [
      { caged: 'Shell', label: 'Shell m7 (6-Str)',   refString: 0, refOffset: 0, offsets: [0, null, 0, 0, null, null], fingers: [1, 0, 2, 3, 0, 0] },
      { caged: 'Shell', label: 'Shell m7 (5-Str)',   refString: 1, refOffset: 2, offsets: [null, 2, 0, 2, null, null], fingers: [0, 2, 1, 3, 0, 0] },
      { caged: 'Drop2', label: 'Drop 2 m7 (Top 4)',  refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 1, 1], fingers: [0, 0, 1, 4, 2, 3] },
      { caged: 'Drop3', label: 'Drop 3 m7 (6-432)',  refString: 0, refOffset: 0, offsets: [0, null, 0, 0, 0, null], fingers: [1, 0, 2, 3, 4, 0] }
    ],
    m7b5: [
      { caged: 'E', label: 'Root-6 Half-Dim', refString: 0, refOffset: 1, offsets: [1, null, 1, 1, 0, null], fingers: [2, 0, 3, 4, 1, 0] },
      { caged: 'A', label: 'Root-5 Half-Dim', refString: 1, refOffset: 0, offsets: [null, 0, 1, 0, 1, null], fingers: [0, 1, 3, 2, 4, 0] },
      { caged: 'D', label: 'Root-4 Half-Dim', refString: 2, refOffset: 0, offsets: [null, null, 0, 1, 1, 1], fingers: [0, 0, 1, 2, 2, 2], barre: { from: 3, to: 5, offset: 1 } }
    ],
    dim: [
      { caged: 'A', label: 'Root-5 Dim Triad', refString: 1, refOffset: 0, offsets: [null, 0, 1, 2, 1, null], fingers: [0, 1, 2, 4, 3, 0] },
      { caged: 'D', label: 'Root-4 Dim Triad', refString: 2, refOffset: 0, offsets: [null, null, 0, 1, 3, 1], fingers: [0, 0, 1, 2, 4, 3] },
      { caged: 'E', label: 'Root-6 Dim Triad', refString: 0, refOffset: 0, offsets: [0, 1, 2, 0, null, null], fingers: [1, 2, 4, 1, 0, 0] }
    ],
    dim7: [
      { caged: 'E', label: 'Root-6 Dim7', refString: 0, refOffset: 1, offsets: [1, null, 0, 1, 0, null], fingers: [2, 0, 1, 4, 3, 0] },
      { caged: 'A', label: 'Root-5 Dim7', refString: 1, refOffset: 1, offsets: [null, 1, 2, 0, 2, null], fingers: [0, 2, 3, 1, 4, 0] },
      { caged: 'D', label: 'Root-4 Dim7', refString: 2, refOffset: 0, offsets: [null, null, 0, 1, 0, 1], fingers: [0, 0, 1, 3, 2, 4] }
    ],
    aug: [
      { caged: 'D', label: 'Root-4 Aug Triad', refString: 2, refOffset: 3, offsets: [null, null, 3, 2, 2, 1], fingers: [0, 0, 4, 2, 3, 1] },
      { caged: 'A', label: 'Root-5 Aug Triad', refString: 1, refOffset: 3, offsets: [null, 3, 2, 1, 1, null], fingers: [0, 4, 3, 1, 2, 0] },
      { caged: 'E', label: 'Root-6 Aug Triad', refString: 0, refOffset: 1, offsets: [1, null, 3, 2, 2, null], fingers: [1, 0, 4, 2, 3, 0] }
    ],
    aug7: [
      { caged: 'E', label: 'Root-6 7#5', refString: 0, refOffset: 0, offsets: [0, null, 0, 1, 1, null], fingers: [1, 0, 2, 3, 4, 0] },
      { caged: 'A', label: 'Root-5 7#5', refString: 1, refOffset: 1, offsets: [null, 1, 0, 1, null, 2], fingers: [0, 2, 1, 3, 0, 4] },
      { caged: 'D', label: 'Root-4 7#5', refString: 2, refOffset: 0, offsets: [null, null, 0, 3, 1, 2], fingers: [0, 0, 1, 4, 2, 3] }
    ],
    maj9: [
      { caged: 'A', label: 'Root-5 Maj9', refString: 1, refOffset: 1, offsets: [null, 1, 0, 2, 1, null], fingers: [0, 2, 1, 4, 3, 0] },
      { caged: 'E', label: 'Root-6 Maj9', refString: 0, refOffset: 0, offsets: [0, null, 1, 1, 0, 2], fingers: [1, 0, 2, 3, 1, 4] },
      { caged: 'D', label: 'Root-4 Maj9', refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 2, 0], fingers: [0, 0, 1, 3, 4, 1] }
    ],
    '9': [
      { caged: 'A', label: 'Root-5 Funk Dom9', refString: 1, refOffset: 1, offsets: [null, 1, 0, 1, 1, 1], fingers: [0, 2, 1, 3, 3, 3], barre: { from: 3, to: 5, offset: 1 } },
      { caged: 'E', label: 'Root-6 Dom9',      refString: 0, refOffset: 0, offsets: [0, null, 0, 1, 0, 2], fingers: [1, 0, 2, 3, 1, 4] },
      { caged: 'D', label: 'Root-4 Dom9',      refString: 2, refOffset: 0, offsets: [null, null, 0, 2, 1, 0], fingers: [0, 0, 1, 4, 3, 1] }
    ],
    m9: [
      { caged: 'A', label: 'Root-5 Min9', refString: 1, refOffset: 2, offsets: [null, 2, 0, 2, 2, null], fingers: [0, 2, 1, 3, 4, 0] },
      { caged: 'E', label: 'Root-6 Min9', refString: 0, refOffset: 0, offsets: [0, null, 0, 0, 0, 2], fingers: [1, 0, 1, 1, 1, 4], barre: { from: 0, to: 4, offset: 0 } }
    ],
    m11: [
      { caged: 'E', label: 'Root-6 Min11', refString: 0, refOffset: 0, offsets: [0, null, 0, 0, 0, 0], fingers: [1, 0, 2, 3, 4, 4] },
      { caged: 'A', label: 'Root-5 Min11', refString: 1, refOffset: 2, offsets: [null, 2, 0, 2, 0, 0], fingers: [0, 3, 1, 4, 1, 1] }
    ],
    '11': [
      { caged: 'A', label: 'Root-5 Dom11 (9sus4)', refString: 1, refOffset: 0, offsets: [null, 0, 0, 0, 0, 0], fingers: [0, 1, 1, 1, 1, 1], barre: { from: 1, to: 5, offset: 0 } },
      { caged: 'E', label: 'Root-6 Dom11',         refString: 0, refOffset: 0, offsets: [0, null, 0, 2, 0, null], fingers: [1, 0, 2, 4, 3, 0] }
    ],
    '13': [
      { caged: 'E', label: 'Root-6 Jazz Dom13', refString: 0, refOffset: 0, offsets: [0, null, 0, 1, 2, null], fingers: [1, 0, 2, 3, 4, 0] },
      { caged: 'A', label: 'Root-5 Dom13',      refString: 1, refOffset: 1, offsets: [null, 1, 0, 1, 3, 3], fingers: [0, 2, 1, 3, 4, 4] }
    ]
  };

  // All Chords Explorer Catalog (22 Chord Types matching All the Chords scope)
  const CHORD_QUALITIES = [
    { id: 'maj',       suffix: '',      name: 'Major Triad (CAGED)',     group: 'Triads & Sus' },
    { id: 'min',       suffix: 'm',     name: 'Minor Triad (CAGED)',     group: 'Triads & Sus' },
    { id: 'sus2',      suffix: 'sus2',  name: 'Suspended 2nd',           group: 'Triads & Sus' },
    { id: 'sus4',      suffix: 'sus4',  name: 'Suspended 4th',           group: 'Triads & Sus' },
    { id: 'add9',      suffix: 'add9',  name: 'Added 9th',               group: 'Triads & Sus' },
    { id: '5',         suffix: '5',     name: 'Power Chord (5th)',       group: 'Triads & Sus' },
    { id: '6',         suffix: '6',     name: 'Major 6th',               group: 'Triads & Sus' },
    { id: 'm6',        suffix: 'm6',    name: 'Minor 6th',               group: 'Triads & Sus' },
    { id: 'aug',       suffix: 'aug',   name: 'Augmented Triad',         group: 'Triads & Sus' },
    { id: 'dim',       suffix: 'dim',   name: 'Diminished Triad',        group: 'Triads & Sus' },
    { id: 'maj7',      suffix: 'maj7',  name: 'Major 7th (CAGED)',       group: '7th & Jazz Voicings' },
    { id: 'maj7_jazz', suffix: 'maj7',  name: 'Major 7th (Shell/Drop)',  group: '7th & Jazz Voicings' },
    { id: '7',         suffix: '7',     name: 'Dominant 7th (CAGED)',    group: '7th & Jazz Voicings' },
    { id: '7_jazz',    suffix: '7',     name: 'Dominant 7th (Shell/Drop)',group: '7th & Jazz Voicings' },
    { id: 'm7',        suffix: 'm7',    name: 'Minor 7th (CAGED)',       group: '7th & Jazz Voicings' },
    { id: 'm7_jazz',   suffix: 'm7',    name: 'Minor 7th (Shell/Drop)',  group: '7th & Jazz Voicings' },
    { id: 'm7b5',      suffix: 'm7b5',  name: 'Half-Diminished (m7b5)',  group: '7th & Jazz Voicings' },
    { id: 'dim7',      suffix: 'dim7',  name: 'Diminished 7th',          group: '7th & Jazz Voicings' },
    { id: 'aug7',      suffix: '7#5',   name: 'Augmented 7th (7#5)',     group: '7th & Jazz Voicings' },
    { id: 'maj9',      suffix: 'maj9',  name: 'Major 9th',               group: 'Extended (9 / 11 / 13)' },
    { id: '9',         suffix: '9',     name: 'Dominant 9th',            group: 'Extended (9 / 11 / 13)' },
    { id: 'm9',        suffix: 'm9',    name: 'Minor 9th',               group: 'Extended (9 / 11 / 13)' },
    { id: 'm11',       suffix: 'm11',   name: 'Minor 11th',              group: 'Extended (9 / 11 / 13)' },
    { id: '11',        suffix: '11',    name: 'Dominant 11th',           group: 'Extended (9 / 11 / 13)' },
    { id: '13',        suffix: '13',    name: 'Dominant 13th',           group: 'Extended (9 / 11 / 13)' }
  ];

  /**
   * Realize a voicing template for a target root semitone (0..11).
   * Optionally chooses the octave closest to targetZoneFret (0..13).
   */
  function realizeTemplate(tpl, rootSemi, chordDisplayName, targetZoneFret) {
    const openStringSemi = STRING_MIDI[tpl.refString] % 12;
    // Fret where the chord root lands on refString
    let rootFret = ((rootSemi - openStringSemi) % 12 + 12) % 12;
    let baseAnchor = rootFret - tpl.refOffset;

    if (baseAnchor < 0) {
      baseAnchor += 12;
    }

    // Consider baseAnchor and baseAnchor + 12 if targetZoneFret prefers higher neck
    const candidates = [baseAnchor];
    if (baseAnchor + 12 <= 14) candidates.push(baseAnchor + 12);

    let chosenAnchor = candidates[0];
    if (typeof targetZoneFret === 'number') {
      let bestDist = Infinity;
      candidates.forEach(anc => {
        const activeOffsets = tpl.offsets.filter(o => o !== null);
        const avg = anc + (activeOffsets.reduce((a, b) => a + b, 0) / activeOffsets.length);
        const dist = Math.abs(avg - targetZoneFret);
        if (dist < bestDist) {
          bestDist = dist;
          chosenAnchor = anc;
        }
      });
    }

    const useOpenAlt = (chosenAnchor === 0 && tpl.openAlt);
    const rawOffsets = useOpenAlt ? tpl.openAlt.offsets : tpl.offsets;
    const rawFingers = useOpenAlt ? tpl.openAlt.fingers : tpl.fingers;

    const frets = rawOffsets.map(o => (o === null ? null : chosenAnchor + o));
    let fingers = rawFingers.slice();

    // If landed at open nut (chosenAnchor === 0) and not openAlt, any fret 0 is open string (finger 0)
    if (chosenAnchor === 0 && !useOpenAlt) {
      fingers = frets.map((f, idx) => {
        if (f === null || f === 0) return 0;
        return Math.max(1, rawFingers[idx] > 1 ? rawFingers[idx] - 1 : 1);
      });
    }

    const playedFrets = frets.filter(f => f !== null);
    const nonZeroFrets = playedFrets.filter(f => f > 0);
    const minFret = nonZeroFrets.length ? Math.min.apply(null, nonZeroFrets) : 0;
    const maxFret = nonZeroFrets.length ? Math.max.apply(null, nonZeroFrets) : 0;
    const avgFret = playedFrets.length
      ? playedFrets.reduce((a, b) => a + b, 0) / playedFrets.length
      : 0;

    let barre = null;
    if (tpl.barre && chosenAnchor > 0 && !useOpenAlt) {
      const barreFret = chosenAnchor + tpl.barre.offset;
      if (barreFret > 0) {
        barre = { from: tpl.barre.from, to: tpl.barre.to, fret: barreFret };
      }
    }

    const midiNotes = [];
    frets.forEach((f, sIdx) => {
      if (f !== null) {
        midiNotes.push({ string: sIdx, fret: f, midi: STRING_MIDI[sIdx] + f });
      }
    });

    return {
      chordName: chordDisplayName,
      rootSemi: rootSemi,
      caged: tpl.caged,
      label: (chosenAnchor === 0) ? ('Open ' + tpl.caged + '-Shape') : tpl.label,
      frets: frets,
      fingers: fingers,
      barre: barre,
      minFret: minFret,
      maxFret: maxFret,
      avgFret: avgFret,
      midiNotes: midiNotes
    };
  }

  /**
   * Return all voicings for (rootSemi, qualityId) sorted up the neck
   */
  function getVoicingsForChord(rootSemi, qualityId, preferFlat) {
    const qMeta = CHORD_QUALITIES.find(q => q.id === qualityId) || { id: qualityId, suffix: '' };
    const templates = VOICING_TEMPLATES[qualityId] || VOICING_TEMPLATES.maj;
    const rName = noteName(rootSemi, preferFlat, false);
    const displayName = rName + qMeta.suffix;

    const list = templates.map(tpl => realizeTemplate(tpl, rootSemi, displayName));
    // Sort by low-to-high neck position (open chords first, then ascending minFret)
    list.sort((a, b) => (a.avgFret - b.avgFret));
    return list;
  }

  /**
   * Compute the 5 CAGED Positions (Pos 1..5 = E, D, C, A, G order of the I chord,
   * sorted or kept in canonical 1..5 CAGED climb order just like Progressions Classics!)
   */
  const DEGREE_INFO = {
    'I':   { semi: 0, stdQual: 'maj', stdSuffix: '',  altOptions: [ { qual: 'maj', suf: '' }, { qual: 'add9', suf: 'add9' }, { qual: 'sus2', suf: 'sus2' }, { qual: 'maj7', suf: 'maj7' }, { qual: '5', suf: '5' } ] },
    'ii':  { semi: 2, stdQual: 'min', stdSuffix: 'm', altOptions: [ { qual: 'm7',  suf: 'm7' }, { qual: 'm11',  suf: 'm11' }, { qual: 'm7',   suf: 'm7' },   { qual: 'min',  suf: 'm' },    { qual: 'm7', suf: 'm7' } ] },
    'iii': { semi: 4, stdQual: 'min', stdSuffix: 'm', altOptions: [ { qual: 'm7',  suf: 'm7' }, { qual: 'min',  suf: 'm' },   { qual: 'm7',   suf: 'm7' },   { qual: 'm7',   suf: 'm7' },   { qual: 'min', suf: 'm' } ] },
    'IV':  { semi: 5, stdQual: 'maj', stdSuffix: '',  altOptions: [ { qual: 'sus2',suf: 'sus2'},{ qual: 'add9', suf: 'add9'}, { qual: 'maj9', suf: 'maj9' }, { qual: 'add9', suf: 'add9' }, { qual: 'maj7', suf: 'maj7' } ] },
    'V':   { semi: 7, stdQual: 'maj', stdSuffix: '',  altOptions: [ { qual: 'maj', suf: '' },   { qual: 'sus4', suf: 'sus4'}, { qual: '6',    suf: '6' },    { qual: '5',    suf: '5' },    { qual: 'add9', suf: 'add9' } ] },
    'vi':  { semi: 9, stdQual: 'min', stdSuffix: 'm', altOptions: [ { qual: 'm7',  suf: 'm7' }, { qual: 'min',  suf: 'm' },   { qual: 'm7',   suf: 'm7' },   { qual: 'm11',  suf: 'm11' },  { qual: 'm7', suf: 'm7' } ] }
  };

  function buildProgressionPositions(progDegrees, keyId, flavor) {
    const keyObj = KEYS.find(k => k.id === keyId) || KEYS[0];
    const tonicSemi = keyObj.semi;
    const preferFlat = keyObj.preferFlat;

    // Canonical 5 CAGED templates of the I chord: Pos 1=E, Pos 2=D, Pos 3=C, Pos 4=A, Pos 5=G
    const iTemplates = VOICING_TEMPLATES.maj; // ordered E, D, C, A, G
    const positions = [];

    for (let posIdx = 0; posIdx < 5; posIdx++) {
      const anchorTpl = iTemplates[posIdx];
      const anchorRefVoicing = realizeTemplate(anchorTpl, tonicSemi, noteName(tonicSemi, preferFlat) );
      const zoneFret = anchorRefVoicing.avgFret;

      const chords = progDegrees.map((deg) => {
        const dInfo = DEGREE_INFO[deg] || DEGREE_INFO['I'];
        const cSemi = (tonicSemi + dInfo.semi) % 12;

        let qual = dInfo.stdQual;
        let suf  = dInfo.stdSuffix;
        if (flavor === 'alternate') {
          const alt = dInfo.altOptions[posIdx % dInfo.altOptions.length];
          qual = alt.qual;
          suf  = alt.suf;
        }
        const cName = noteName(cSemi, preferFlat) + suf;

        // If this is the I chord in standard mode, prefer the exact canonical CAGED shape for this position
        if (deg === 'I' && qual === 'maj') {
          const v = realizeTemplate(anchorTpl, cSemi, cName, zoneFret);
          v.degree = deg;
          return v;
        }

        // Otherwise find the voicing template of `qual` closest to zoneFret!
        const candidateTpls = VOICING_TEMPLATES[qual] || VOICING_TEMPLATES[dInfo.stdQual];
        let bestVoicing = null;
        let bestScore = Infinity;
        candidateTpls.forEach(tpl => {
          const v = realizeTemplate(tpl, cSemi, cName, zoneFret);
          const dist = Math.abs(v.avgFret - zoneFret);
          if (dist < bestScore) {
            bestScore = dist;
            bestVoicing = v;
          }
        });
        bestVoicing.degree = deg;
        return bestVoicing;
      });

      positions.push({
        positionNumber: posIdx + 1,
        cagedAnchor: anchorTpl.caged,
        zoneLabel: Math.round(zoneFret) <= 2 ? 'Open / Low Neck' : ('Fret ' + Math.max(1, Math.round(zoneFret) - 1) + '–' + (Math.round(zoneFret) + 2) + ' Zone'),
        chords: chords
      });
    }

    return positions;
  }

  // =========================================================================
  // 18 CLASSIC PROGRESSIONS (Volumes 1 - 6) + Verified Shady River Bard Songs
  // =========================================================================
  const PROGRESSIONS = [
    // Volume 1
    {
      id: 'I-vi-IV-V', volume: 1, numerals: ['I', 'vi', 'IV', 'V'],
      title: 'I – vi – IV – V', subtitle: 'Classic Ballad & 50s Turnaround',
      vibe: 'Warm, nostalgic storytelling cadence used across Americana, soul ballads, and classic rock.',
      bardSongs: [
        { id: 'the-revolving-door', title: 'The Revolving Door', key: 'C', tempo: 83 },
        { id: 'the-world-before-the-mill-went-down', title: 'The World Before the Mill Went Down', key: 'Eb', tempo: 78 },
        { id: 'the-longest-walk', title: 'The Longest Walk', key: 'Bb', tempo: 89 }
      ]
    },
    {
      id: 'I-V-vi-IV', volume: 1, numerals: ['I', 'V', 'vi', 'IV'],
      title: 'I – V – vi – IV', subtitle: 'The Four-Chord Anthem',
      vibe: 'The single most iconic modern folk-rock and pop chorus progression—heroic, open, and endlessly singable.',
      bardSongs: [
        { id: 'the-great-awakening', title: 'The Great Awakening', key: 'G', tempo: 144 },
        { id: 'common-ground-beneath-our-feet', title: 'Common Ground Beneath Our Feet', key: 'C', tempo: 161 },
        { id: 'a-giant-sucking-sound', title: 'A Giant Sucking Sound', key: 'Bb', tempo: 68 }
      ]
    },
    {
      id: 'I-IV-V', volume: 1, numerals: ['I', 'IV', 'V'],
      title: 'I – IV – V', subtitle: 'Three-Chord Roots, Folk & Blues',
      vibe: 'The bedrock of acoustic folk, country, blues, and rock & roll.',
      bardSongs: [
        { id: 'the-long-drive-home-kyles-song', title: "The Long Drive Home (Kyle's Song)", key: 'E', tempo: 66 },
        { id: 'this-sacred-ground-reprise', title: 'This Sacred Ground (Reprise)', key: 'Eb', tempo: 112 },
        { id: 'the-bridge-builders', title: 'The Bridge Builders', key: 'Ab', tempo: 78 }
      ]
    },
    // Volume 2
    {
      id: 'I-vi-ii-V', volume: 2, numerals: ['I', 'vi', 'ii', 'V'],
      title: 'I – vi – ii – V', subtitle: 'Rhythm Changes & Soul Turnaround',
      vibe: 'Swinging circle-of-fifths motion moving smoothly from vi through ii into the dominant V.',
      bardSongs: [
        { id: 'except-as-a-punishment-amendment-13', title: 'Except as a Punishment (Amendment 13)', key: 'C', tempo: 64 },
        { id: 'the-unwavering-gaze', title: 'The Unwavering Gaze', key: 'Eb', tempo: 86 },
        { id: 'the-man-who-stayed', title: 'The Man Who Stayed', key: 'Eb', tempo: 70 }
      ]
    },
    {
      id: 'I-IV-vi-V', volume: 2, numerals: ['I', 'IV', 'vi', 'V'],
      title: 'I – IV – vi – V', subtitle: 'Modern Heartland & Arena Lift',
      vibe: 'Opens wide onto the IV chord before dipping to vi and driving home on V.',
      bardSongs: [
        { id: 'whispers-across-the-wire', title: 'Whispers Across the Wire', key: 'Bb', tempo: 76 },
        { id: 'the-unwritten-vow', title: 'The Unwritten Vow', key: 'Bb', tempo: 78 },
        { id: 'the-great-unfriending', title: 'The Great Unfriending', key: 'Bb', tempo: 64 }
      ]
    },
    {
      id: 'I-IV-I-V', volume: 2, numerals: ['I', 'IV', 'I', 'V'],
      title: 'I – IV – I – V', subtitle: 'Traditional Folk & Front-Porch Ballad',
      vibe: 'Grounded tonic return between subdominant and dominant—pure Americana and Celtic balladry.',
      bardSongs: [
        { id: 'the-farmers-market-on-saturday-morning', title: 'The Farmers Market on Saturday Morning', key: 'F', tempo: 86 },
        { id: 'the-long-slow-collapse', title: 'The Long Slow Collapse', key: 'D', tempo: 74 },
        { id: 'the-green-flag-of-san-patricio', title: 'The Green Flag of San Patricio', key: 'G', tempo: 117 }
      ]
    },
    // Volume 3
    {
      id: 'I-V-vi-iii', volume: 3, numerals: ['I', 'V', 'vi', 'iii'],
      title: 'I – V – vi – iii', subtitle: 'Canon Descent',
      vibe: 'Stepwise bass/harmonic cascade inspired by Pachelbel—reflective, cinematic, and stately.',
      bardSongs: [
        { id: 'the-undisclosed-files', title: 'The Undisclosed Files', key: 'G', tempo: 83 },
        { id: 'the-foxwoods-deal', title: 'The Foxwoods Deal', key: 'C', tempo: 112 },
        { id: 'the-great-awakening', title: 'The Great Awakening', key: 'G', tempo: 144 }
      ]
    },
    {
      id: 'I-IV-ii-V', volume: 3, numerals: ['I', 'IV', 'ii', 'V'],
      title: 'I – IV – ii – V', subtitle: 'Motown & Classic Songbook Cadence',
      vibe: 'Substitutes ii right after IV to deepen the pre-dominant tension before V.',
      bardSongs: [
        { id: 'the-other-side-of-town', title: 'The Other Side of Town', key: 'D', tempo: 68 },
        { id: 'the-long-drive-home-kyles-song', title: "The Long Drive Home (Kyle's Song)", key: 'E', tempo: 66 },
        { id: 'the-unbroken-thread', title: 'The Unbroken Thread', key: 'Ab', tempo: 72 }
      ]
    },
    {
      id: 'I-iii-IV-V', volume: 3, numerals: ['I', 'iii', 'IV', 'V'],
      title: 'I – iii – IV – V', subtitle: 'Rising Diatonic Climb',
      vibe: 'Bittersweet iii chord stepping upward half-step into IV and surging into V.',
      bardSongs: [
        { id: 'the-quiet-spaces', title: 'The Quiet Spaces', key: 'G', tempo: 136 }
      ]
    },
    // Volume 4
    {
      id: 'I-vi-V-IV', volume: 4, numerals: ['I', 'vi', 'V', 'IV'],
      title: 'I – vi – V – IV', subtitle: 'Backwards Plagal Resolve',
      vibe: 'Steps downward from vi through V to rest warmly on IV before looping back to I.',
      bardSongs: [
        { id: 'common-ground', title: 'Common Ground', key: 'C', tempo: 152 },
        { id: 'common-ground-beneath-our-feet', title: 'Common Ground Beneath Our Feet', key: 'C', tempo: 161 },
        { id: 'the-poison-we-trust', title: 'The Poison We Trust', key: 'Bb', tempo: 76 }
      ]
    },
    {
      id: 'I-IV-V-vi', volume: 4, numerals: ['I', 'IV', 'V', 'vi'],
      title: 'I – IV – V – vi', subtitle: 'Deceptive Cadence Hook',
      vibe: 'Builds classic I–IV–V momentum then twists unexpectedly onto minor vi.',
      bardSongs: [
        { id: 'common-ground', title: 'Common Ground', key: 'C', tempo: 152 },
        { id: 'the-great-awakening', title: 'The Great Awakening', key: 'G', tempo: 144 }
      ]
    },
    {
      id: 'I-V-IV', volume: 4, numerals: ['I', 'V', 'IV'],
      title: 'I – V – IV', subtitle: 'Roots Rock & Rebel Plagal Drive',
      vibe: 'Punchy reverse three-chord rock cadence resolving IV straight back into I.',
      bardSongs: [
        { id: 'the-studebaker-promise', title: 'The Studebaker Promise', key: 'G', tempo: 83 },
        { id: 'company-town', title: 'Company Town', key: 'Eb', tempo: 78 },
        { id: 'the-silent-mine-a-miners-elegy', title: "The Silent Mine (A Miner's Elegy)", key: 'Gb', tempo: 161 }
      ]
    },
    // Volume 5
    {
      id: 'I-V-vi-V', volume: 5, numerals: ['I', 'V', 'vi', 'V'],
      title: 'I – V – vi – V', subtitle: 'Driving Verse Pendulum',
      vibe: 'Keeps forward narrative momentum by pivoting back through V on beats 2 and 4 of the cycle.',
      bardSongs: [
        { id: 'the-daily-grind-redeemed', title: 'The Daily Grind, Redeemed', key: 'Bb', tempo: 74 },
        { id: 'digital-dust-and-analog-bones', title: 'Digital Dust and Analog Bones', key: 'D', tempo: 89 },
        { id: 'his-fathers-son', title: "His Father's Son", key: 'Eb', tempo: 72 }
      ]
    },
    {
      id: 'I-V-IV-V', volume: 5, numerals: ['I', 'V', 'IV', 'V'],
      title: 'I – V – IV – V', subtitle: 'High-Energy Rock Bounce',
      vibe: 'Classic upbeat verse/chorus engine rocking between IV and V.',
      bardSongs: [
        { id: 'company-town', title: 'Company Town', key: 'Eb', tempo: 78 },
        { id: 'this-sacred-ground-reprise', title: 'This Sacred Ground (Reprise)', key: 'Eb', tempo: 112 }
      ]
    },
    {
      id: 'I-V-I-IV', volume: 5, numerals: ['I', 'V', 'I', 'IV'],
      title: 'I – V – I – IV', subtitle: 'Hymnal & Gospel Storyteller',
      vibe: 'Establishes home key immediately with I–V–I before opening to IV for the next line.',
      bardSongs: [
        { id: 'the-farmers-market-on-saturday-morning', title: 'The Farmers Market on Saturday Morning', key: 'F', tempo: 86 },
        { id: 'the-green-flag-of-san-patricio', title: 'The Green Flag of San Patricio', key: 'G', tempo: 117 },
        { id: 'the-great-unfriending', title: 'The Great Unfriending', key: 'Bb', tempo: 64 }
      ]
    },
    // Volume 6
    {
      id: 'I-iii-vi-IV', volume: 6, numerals: ['I', 'iii', 'vi', 'IV'],
      title: 'I – iii – vi – IV', subtitle: 'Poignant Double-Minor Arc',
      vibe: 'Two consecutive minor colors (iii and vi) framed by warm major I and IV pillars.',
      bardSongs: [
        { id: 'the-pill-trap', title: 'The Pill Trap', key: 'G', tempo: 78 },
        { id: 'the-revolving-door', title: 'The Revolving Door', key: 'C', tempo: 83 },
        { id: 'man-enough-to-cry', title: 'Man Enough to Cry', key: 'Eb', tempo: 74 }
      ]
    },
    {
      id: 'I-ii-IV-V', volume: 6, numerals: ['I', 'ii', 'IV', 'V'],
      title: 'I – ii – IV – V', subtitle: 'Soulful Pre-Dominant Climb',
      vibe: 'Smooth ascending bass motion I -> ii -> IV -> V loved in soul, indie folk, and British rock.',
      bardSongs: [
        { id: 'a-different-kind-of-love', title: 'A Different Kind of Love', key: 'A', tempo: 110 }
      ]
    },
    {
      id: 'I-vi-iii-IV', volume: 6, numerals: ['I', 'vi', 'iii', 'IV'],
      title: 'I – vi – iii – IV', subtitle: 'Atmospheric Acoustic Drift',
      vibe: 'Gentle introspective progression where iii resolves up a half-step into IV.',
      bardSongs: [
        { id: 'the-great-unlearning', title: 'The Great Unlearning', key: 'C', tempo: 72 },
        { id: 'sweet-deception', title: 'Sweet Deception', key: 'Eb', tempo: 68 }
      ]
    }
  ];

  // =========================================================================
  // SPEED & TECHNIQUE DRILL GENERATOR (7 Categories, 30+ Playable Drills)
  // Note format: { s: stringIdx(0=LowE..5=HighE), f: fret, fn: finger(0..4), p: 'D'|'U'|'H'|'P' }
  // subdiv: 2 = 8th notes, 3 = triplets, 4 = 16th notes
  // =========================================================================
  function makeNotes(seq) {
    return seq.map((n, idx) => ({
      s: n[0],
      f: n[1],
      fn: n[2] !== undefined ? n[2] : 0,
      p: n[3] || (idx % 2 === 0 ? 'D' : 'U')
    }));
  }

  function buildChromaticWalk(fingers, startFret) {
    const seq = [];
    // Ascend strings 0 -> 5
    for (let s = 0; s <= 5; s++) {
      fingers.forEach(fn => seq.push([s, startFret + fn - 1, fn]));
    }
    // Descend strings 5 -> 0
    const rev = fingers.slice().reverse();
    for (let s = 5; s >= 0; s--) {
      rev.forEach(fn => seq.push([s, startFret + fn - 1, fn]));
    }
    return makeNotes(seq);
  }

  function buildTwoNoteIsolation(fA, fB, baseFret) {
    const seq = [];
    for (let s = 0; s <= 5; s++) {
      seq.push([s, baseFret + fA - 1, fA], [s, baseFret + fB - 1, fB]);
    }
    for (let s = 5; s >= 0; s--) {
      seq.push([s, baseFret + fB - 1, fB], [s, baseFret + fA - 1, fA]);
    }
    return makeNotes(seq);
  }

  function buildTrillDrill(fA, fB, stringIdx, baseFret) {
    const seq = [];
    for (let i = 0; i < 8; i++) {
      seq.push([stringIdx, baseFret + fA - 1, fA, i === 0 || i % 2 === 0 ? 'D' : 'P']);
      seq.push([stringIdx, baseFret + fB - 1, fB, 'H']);
    }
    return makeNotes(seq);
  }

  const TECHNIQUE_CATEGORIES = [
    { id: 'picking',    num: '01', name: 'Alternate Picking',       icon: 'fa-arrows-up-down' },
    { id: 'isolation',  num: '02', name: 'Finger Isolation & Spiders', icon: 'fa-hand-sparkles' },
    { id: 'legato',     num: '03', name: 'Hammer-Ons & Pull-Offs',  icon: 'fa-wave-square' },
    { id: 'pentatonic', num: '04', name: 'Pentatonic Sequences',    icon: 'fa-stairs' },
    { id: 'endurance',  num: '05', name: 'Strength & Endurance',    icon: 'fa-fire-flame-curved' },
    { id: 'soloing',    num: '06', name: 'Lead Sequencing Runs',    icon: 'fa-bolt' },
    { id: 'scales',     num: '07', name: 'Scales & Arpeggios',      icon: 'fa-compass' }
  ];

  const TECHNIQUE_DRILLS = [
    // 01: Alternate Picking
    {
      id: 'ap-open-pulse', category: 'picking', code: '1.1',
      title: 'Open-String Alternate Tremolo',
      subdiv: 2, defaultBpmAcoustic: 84, defaultBpmElectric: 100, targetBpmAcoustic: 120, targetBpmElectric: 150,
      transposable: false, endurance60s: false,
      cue: 'Play 8 even eighth notes per open string (Down-Up-Down-Up) from Low E to High e with tiny, relaxed wrist motion.',
      notes: (function () {
        const seq = [];
        for (let s = 0; s <= 5; s++) {
          for (let k = 0; k < 8; k++) seq.push([s, 0, 0, k % 2 === 0 ? 'D' : 'U']);
        }
        return makeNotes(seq);
      })()
    },
    {
      id: 'ap-123-walk', category: 'picking', code: '1.2',
      title: 'Three-Finger 1–2–3 Cross-String Walk',
      subdiv: 2, defaultBpmAcoustic: 76, defaultBpmElectric: 92, targetBpmAcoustic: 112, targetBpmElectric: 140,
      transposable: true, endurance60s: false,
      cue: 'Keep strict Down-Up alternate picking—notice how a 3-note group flips your starting pick stroke on every adjacent string!',
      notes: buildChromaticWalk([1, 2, 3], 1)
    },
    {
      id: 'ap-1234-chromatic', category: 'picking', code: '1.3',
      title: 'Classic 1–2–3–4 Chromatic Caterpillar',
      subdiv: 4, defaultBpmAcoustic: 68, defaultBpmElectric: 84, targetBpmAcoustic: 104, targetBpmElectric: 132,
      transposable: true, endurance60s: false,
      cue: 'Keep each fretting finger hovering millimeters above the string; release shoulder and thumb tension as you cross strings.',
      notes: buildChromaticWalk([1, 2, 3, 4], 1)
    },
    {
      id: 'ap-single-string-climb', category: 'picking', code: '1.4',
      title: 'Single-String Position Shifter',
      subdiv: 4, defaultBpmAcoustic: 66, defaultBpmElectric: 82, targetBpmAcoustic: 100, targetBpmElectric: 128,
      transposable: false, endurance60s: false,
      cue: 'Climb High e four frets at a time, shifting your index finger smoothly up one fret after every pinky note.',
      notes: makeNotes([
        [5,1,1],[5,2,2],[5,3,3],[5,4,4], [5,2,1],[5,3,2],[5,4,3],[5,5,4],
        [5,3,1],[5,4,2],[5,5,3],[5,6,4], [5,4,1],[5,5,2],[5,6,3],[5,7,4],
        [5,8,4],[5,7,3],[5,6,2],[5,5,1], [5,7,4],[5,6,3],[5,5,2],[5,4,1],
        [5,6,4],[5,5,3],[5,4,2],[5,3,1], [5,5,4],[5,4,3],[5,3,2],[5,2,1]
      ])
    },
    {
      id: 'ap-open-pedal', category: 'picking', code: '1.5',
      title: 'Open High-E Pedal Melody',
      subdiv: 2, defaultBpmAcoustic: 80, defaultBpmElectric: 96, targetBpmAcoustic: 116, targetBpmElectric: 144,
      transposable: false, endurance60s: false,
      cue: 'Anchor melodic fretted notes on Beat 1 & 3 against ringing open High-e pedal strokes.',
      notes: makeNotes([
        [5,7,1],[5,0,0],[5,0,0],[5,0,0], [5,8,2],[5,0,0],[5,0,0],[5,0,0],
        [5,5,1],[5,0,0],[5,0,0],[5,0,0], [5,7,3],[5,0,0],[5,0,0],[5,0,0],
        [5,3,1],[5,0,0],[5,0,0],[5,0,0], [5,12,4],[5,0,0],[5,10,2],[5,0,0],
        [5,8,1],[5,0,0],[5,7,1],[5,0,0], [5,5,1],[5,0,0],[5,3,1],[5,0,0]
      ])
    },
    {
      id: 'ap-triplet-burn', category: 'picking', code: '1.6',
      title: '60-Second Triplet Speed & Stamina',
      subdiv: 3, defaultBpmAcoustic: 72, defaultBpmElectric: 88, targetBpmAcoustic: 108, targetBpmElectric: 136,
      transposable: false, endurance60s: true,
      cue: 'Three notes per click (Open–Index–Ring) climbing the High e string. Keep alternate picking strict across every triplet!',
      notes: makeNotes([
        [5,0,0],[5,3,1],[5,5,3], [5,0,0],[5,4,1],[5,6,3], [5,0,0],[5,5,1],[5,7,3], [5,0,0],[5,6,1],[5,8,3],
        [5,0,0],[5,7,1],[5,9,3], [5,0,0],[5,8,1],[5,10,3],[5,0,0],[5,7,1],[5,9,3], [5,0,0],[5,5,1],[5,7,3]
      ])
    },
    {
      id: 'ap-string-skip', category: 'picking', code: '1.7',
      title: 'Wide String-Skipping Arpeggio Jumps',
      subdiv: 2, defaultBpmAcoustic: 72, defaultBpmElectric: 84, targetBpmAcoustic: 104, targetBpmElectric: 126,
      transposable: true, endurance60s: false,
      cue: 'Train your picking hand to leap cleanly over middle strings without looking down at your pick.',
      notes: makeNotes([
        [0,3,2,'D'],[2,0,0,'U'],[4,0,0,'D'],[2,0,0,'U'], [0,3,2,'D'],[3,0,0,'U'],[5,3,3,'D'],[3,0,0,'U'],
        [1,3,2,'D'],[3,0,0,'U'],[5,0,0,'D'],[3,0,0,'U'], [0,2,1,'D'],[2,0,0,'U'],[4,3,3,'D'],[2,0,0,'U']
      ])
    },

    // 02: Finger Isolation & Spiders
    {
      id: 'fi-12-pair', category: 'isolation', code: '2.1',
      title: 'Index–Middle (1–2) Isolation Walk',
      subdiv: 2, defaultBpmAcoustic: 80, defaultBpmElectric: 96, targetBpmAcoustic: 120, targetBpmElectric: 144,
      transposable: true, endurance60s: false,
      cue: 'Lock in spotless sync between pick attack and your strongest two fretting fingers.',
      notes: buildTwoNoteIsolation(1, 2, 1)
    },
    {
      id: 'fi-13-pair', category: 'isolation', code: '2.2',
      title: 'Index–Ring (1–3) Two-Note Isolation',
      subdiv: 2, defaultBpmAcoustic: 78, defaultBpmElectric: 92, targetBpmAcoustic: 116, targetBpmElectric: 140,
      transposable: true, endurance60s: false,
      cue: 'Keep your middle and pinky fingers relaxed and hovering close to the fretboard—no flying pinky!',
      notes: buildTwoNoteIsolation(1, 3, 1)
    },
    {
      id: 'fi-24-pair', category: 'isolation', code: '2.3',
      title: 'Middle–Pinky (2–4) Control Builder',
      subdiv: 2, defaultBpmAcoustic: 72, defaultBpmElectric: 84, targetBpmAcoustic: 108, targetBpmElectric: 132,
      transposable: true, endurance60s: false,
      cue: 'Isolates fingers 2 and 4 right behind the fret wire for crisp, buzz-free tone.',
      notes: buildTwoNoteIsolation(2, 4, 1)
    },
    {
      id: 'fi-34-weak', category: 'isolation', code: '2.4',
      title: 'Ring–Pinky (3–4) Tendon Independence',
      subdiv: 2, defaultBpmAcoustic: 64, defaultBpmElectric: 76, targetBpmAcoustic: 96, targetBpmElectric: 120,
      transposable: true, endurance60s: false,
      cue: 'Fingers 3 & 4 share forearm tendon pathways—go slow and focus on clean separation.',
      notes: buildTwoNoteIsolation(3, 4, 1)
    },
    {
      id: 'fi-spider-crawl', category: 'isolation', code: '2.5',
      title: 'The Classic Spider Crawl (Cross-String)',
      subdiv: 2, defaultBpmAcoustic: 66, defaultBpmElectric: 78, targetBpmAcoustic: 100, targetBpmElectric: 124,
      transposable: true, endurance60s: false,
      cue: 'Alternate strings inside every 4-note group—leave each finger planted until it absolutely needs to move!',
      notes: makeNotes([
        [0,1,1],[1,2,2],[0,3,3],[1,4,4], [1,1,1],[2,2,2],[1,3,3],[2,4,4],
        [2,1,1],[3,2,2],[2,3,3],[3,4,4], [3,1,1],[4,2,2],[3,3,3],[4,4,4],
        [4,1,1],[5,2,2],[4,3,3],[5,4,4], [5,4,4],[4,3,3],[5,2,2],[4,1,1],
        [4,4,4],[3,3,3],[4,2,2],[3,1,1], [3,4,4],[2,3,3],[3,2,2],[2,1,1]
      ])
    },
    {
      id: 'fi-skip-spider', category: 'isolation', code: '2.6',
      title: 'String-Skipping Spider Matrix',
      subdiv: 2, defaultBpmAcoustic: 60, defaultBpmElectric: 72, targetBpmAcoustic: 92, targetBpmElectric: 116,
      transposable: true, endurance60s: false,
      cue: 'Wide cross-string spider alternating across a skipped middle string for ultimate left/right hand coordination.',
      notes: makeNotes([
        [0,1,1],[2,2,2],[0,3,3],[2,4,4], [1,1,1],[3,2,2],[1,3,3],[3,4,4],
        [2,1,1],[4,2,2],[2,3,3],[4,4,4], [3,1,1],[5,2,2],[3,3,3],[5,4,4]
      ])
    },
    {
      id: 'fi-diagonal-1fps', category: 'isolation', code: '2.7',
      title: 'One-Finger-Per-String Diagonal Sweep',
      subdiv: 2, defaultBpmAcoustic: 68, defaultBpmElectric: 80, targetBpmAcoustic: 102, targetBpmElectric: 126,
      transposable: true, endurance60s: false,
      cue: 'Each finger lands on a different string diagonally across four strings—keep alternate picking steady.',
      notes: makeNotes([
        [0,1,1],[1,2,2],[2,3,3],[3,4,4], [3,1,1],[2,2,2],[1,3,3],[0,4,4],
        [1,1,1],[2,2,2],[3,3,3],[4,4,4], [4,1,1],[3,2,2],[2,3,3],[1,4,4],
        [2,1,1],[3,2,2],[4,3,3],[5,4,4], [5,1,1],[4,2,2],[3,3,3],[2,4,4]
      ])
    },

    // 03: Hammer-Ons & Pull-Offs (Legato)
    {
      id: 'lg-trill-12', category: 'legato', code: '3.1',
      title: '60s Legato Trill: Index–Middle (1–2)',
      subdiv: 4, defaultBpmAcoustic: 70, defaultBpmElectric: 86, targetBpmAcoustic: 104, targetBpmElectric: 132,
      transposable: true, endurance60s: true,
      cue: 'Pick only the first note, then hammer down firmly and snap off slightly downward for equal volume.',
      notes: buildTrillDrill(1, 2, 3, 2)
    },
    {
      id: 'lg-trill-13', category: 'legato', code: '3.2',
      title: '60s Legato Trill: Index–Ring (1–3)',
      subdiv: 4, defaultBpmAcoustic: 68, defaultBpmElectric: 84, targetBpmAcoustic: 100, targetBpmElectric: 128,
      transposable: true, endurance60s: true,
      cue: 'Whole-step rock/blues trill—aim for drum-machine evenness between hammered and pulled notes.',
      notes: buildTrillDrill(1, 3, 3, 2)
    },
    {
      id: 'lg-trill-24', category: 'legato', code: '3.3',
      title: '60s Legato Trill: Middle–Pinky (2–4)',
      subdiv: 4, defaultBpmAcoustic: 60, defaultBpmElectric: 74, targetBpmAcoustic: 92, targetBpmElectric: 118,
      transposable: true, endurance60s: true,
      cue: 'Feel the forearm burn! Keep your thumb centered on the back of the neck for leverage.',
      notes: buildTrillDrill(2, 4, 3, 3)
    },
    {
      id: 'lg-trill-34', category: 'legato', code: '3.4',
      title: '60s Legato Trill: Ring–Pinky (3–4) Forger',
      subdiv: 4, defaultBpmAcoustic: 56, defaultBpmElectric: 68, targetBpmAcoustic: 86, targetBpmElectric: 110,
      transposable: true, endurance60s: true,
      cue: 'The ultimate weak-finger equalizer. Keep finger 3 planted firmly while finger 4 hammers and snaps off.',
      notes: buildTrillDrill(3, 4, 3, 4)
    },
    {
      id: 'lg-triplet-hp', category: 'legato', code: '3.5',
      title: 'Triplet Hammer-Pull Melodic Cascade',
      subdiv: 3, defaultBpmAcoustic: 76, defaultBpmElectric: 92, targetBpmAcoustic: 110, targetBpmElectric: 138,
      transposable: true, endurance60s: false,
      cue: 'Pick only the first note of each 3-note triplet (Pick -> Hammer -> Pull-Off) descending down the strings.',
      notes: makeNotes([
        [5,5,1,'D'],[5,8,4,'H'],[5,5,1,'P'], [4,5,1,'D'],[4,8,4,'H'],[4,5,1,'P'],
        [3,5,1,'D'],[3,7,3,'H'],[3,5,1,'P'], [2,5,1,'D'],[2,7,3,'H'],[2,5,1,'P'],
        [1,5,1,'D'],[1,7,3,'H'],[1,5,1,'P'], [0,5,1,'D'],[0,8,4,'H'],[0,5,1,'P']
      ])
    },
    {
      id: 'lg-3nps-wave', category: 'legato', code: '3.6',
      title: '3-Note-Per-String Legato Scale Flow',
      subdiv: 3, defaultBpmAcoustic: 74, defaultBpmElectric: 92, targetBpmAcoustic: 108, targetBpmElectric: 140,
      transposable: true, endurance60s: false,
      cue: 'One pick stroke per string—let hammer-ons carry you up and pull-offs carry you back down.',
      notes: makeNotes([
        [0,5,1,'D'],[0,7,2,'H'],[0,8,4,'H'], [1,5,1,'D'],[1,7,2,'H'],[1,8,4,'H'],
        [2,5,1,'D'],[2,7,3,'H'],[2,9,4,'H'], [3,5,1,'D'],[3,7,3,'H'],[3,9,4,'H'],
        [3,9,4,'D'],[3,7,3,'P'],[3,5,1,'P'], [2,9,4,'D'],[2,7,3,'P'],[2,5,1,'P'],
        [1,8,4,'D'],[1,7,2,'P'],[1,5,1,'P'], [0,8,4,'D'],[0,7,2,'P'],[0,5,1,'P']
      ])
    },

    // 04: Pentatonic Sequences
    {
      id: 'pt-box1-base', category: 'pentatonic', code: '4.1',
      title: 'A Minor Pentatonic Box 1 (Alternate Picked)',
      subdiv: 2, defaultBpmAcoustic: 84, defaultBpmElectric: 100, targetBpmAcoustic: 120, targetBpmElectric: 150,
      transposable: true, endurance60s: false,
      cue: 'Master the foundational 2-note-per-string minor pentatonic box with crisp Down-Up picking.',
      notes: makeNotes([
        [0,5,1],[0,8,4],[1,5,1],[1,7,3],[2,5,1],[2,7,3],[3,5,1],[3,7,3],[4,5,1],[4,8,4],[5,5,1],[5,8,4],
        [5,8,4],[5,5,1],[4,8,4],[4,5,1],[3,7,3],[3,5,1],[2,7,3],[2,5,1],[1,7,3],[1,5,1],[0,8,4],[0,5,1]
      ])
    },
    {
      id: 'pt-groups-of-4', category: 'pentatonic', code: '4.2',
      title: 'Pentatonic Sequence in Groups of 4',
      subdiv: 4, defaultBpmAcoustic: 68, defaultBpmElectric: 84, targetBpmAcoustic: 100, targetBpmElectric: 132,
      transposable: true, endurance60s: false,
      cue: 'Climb four scale notes, step back one string, and climb four more—instant classic rock & blues lead vocabulary!',
      notes: makeNotes([
        [0,5,1],[0,8,4],[1,5,1],[1,7,3], [0,8,4],[1,5,1],[1,7,3],[2,5,1],
        [1,5,1],[1,7,3],[2,5,1],[2,7,3], [1,7,3],[2,5,1],[2,7,3],[3,5,1],
        [2,5,1],[2,7,3],[3,5,1],[3,7,3], [2,7,3],[3,5,1],[3,7,3],[4,5,1],
        [3,5,1],[3,7,3],[4,5,1],[4,8,4], [4,5,1],[4,8,4],[5,5,1],[5,8,4]
      ])
    },
    {
      id: 'pt-double-16ths', category: 'pentatonic', code: '4.3',
      title: 'Double-Picked 16th Pentatonic Drive',
      subdiv: 4, defaultBpmAcoustic: 72, defaultBpmElectric: 90, targetBpmAcoustic: 108, targetBpmElectric: 138,
      transposable: true, endurance60s: false,
      cue: 'Double-pick every note in the pentatonic box to lock your right-hand tremolo to left-hand shifts.',
      notes: (function () {
        const base = [[0,5,1],[0,8,4],[1,5,1],[1,7,3],[2,5,1],[2,7,3],[3,5,1],[3,7,3],[4,5,1],[4,8,4],[5,5,1],[5,8,4]];
        const seq = [];
        base.forEach(n => { seq.push(n, n); });
        return makeNotes(seq);
      })()
    },
    {
      id: 'pt-triplet-cascade', category: 'pentatonic', code: '4.4',
      title: 'Rolling 6-Note Pentatonic Triplets',
      subdiv: 3, defaultBpmAcoustic: 74, defaultBpmElectric: 90, targetBpmAcoustic: 106, targetBpmElectric: 136,
      transposable: true, endurance60s: false,
      cue: 'Flowing 3-string pentatonic cascades descending down Box 1—roll your index finger cleanly across adjacent strings.',
      notes: makeNotes([
        [5,8,4],[5,5,1],[4,8,4], [4,5,1],[3,7,3],[3,5,1],
        [4,8,4],[4,5,1],[3,7,3], [3,5,1],[2,7,3],[2,5,1],
        [3,7,3],[3,5,1],[2,7,3], [2,5,1],[1,7,3],[1,5,1],
        [2,7,3],[2,5,1],[1,7,3], [1,5,1],[0,8,4],[0,5,1]
      ])
    },

    // 05: Strength & Endurance
    {
      id: 'se-ostinato-burn', category: 'endurance', code: '5.1',
      title: '60s Single-String Stamina Ostinato',
      subdiv: 4, defaultBpmAcoustic: 70, defaultBpmElectric: 86, targetBpmAcoustic: 102, targetBpmElectric: 130,
      transposable: true, endurance60s: true,
      cue: 'Continuous 16th-note pedal ostinato testing left-hand stamina without tensing your forearm.',
      notes: makeNotes([
        [2,5,1],[2,8,4],[2,5,1],[2,7,3], [2,5,1],[2,8,4],[2,5,1],[2,7,3],
        [2,4,1],[2,7,4],[2,4,1],[2,5,2], [2,4,1],[2,7,4],[2,4,1],[2,5,2]
      ])
    },
    {
      id: 'se-wide-stretch', category: 'endurance', code: '5.2',
      title: 'Wide 1–3–5 Whole-Step Stretch Climb',
      subdiv: 3, defaultBpmAcoustic: 64, defaultBpmElectric: 78, targetBpmAcoustic: 96, targetBpmElectric: 124,
      transposable: true, endurance60s: false,
      cue: 'Five-fret span (Index, Middle, Pinky)—keep your thumb low behind the neck so your hand opens effortlessly.',
      notes: makeNotes([
        [0,3,1],[0,5,2],[0,7,4], [1,3,1],[1,5,2],[1,7,4],
        [2,4,1],[2,6,2],[2,8,4], [3,4,1],[3,6,2],[3,8,4],
        [4,5,1],[4,7,2],[4,9,4], [5,5,1],[5,7,2],[5,9,4]
      ])
    },

    // 06: Lead Sequencing Runs
    {
      id: 'sl-diatonic-weave', category: 'soloing', code: '6.1',
      title: 'Diatonic Four-Note Melodic Weave',
      subdiv: 4, defaultBpmAcoustic: 68, defaultBpmElectric: 84, targetBpmAcoustic: 100, targetBpmElectric: 132,
      transposable: true, endurance60s: false,
      cue: 'Fluid melodic run moving smoothly across strings—prioritize zero hesitation across string changes.',
      notes: makeNotes([
        [2,4,1],[2,5,2],[2,7,4],[3,4,1], [2,5,2],[2,7,4],[3,4,1],[3,5,2],
        [2,7,4],[3,4,1],[3,5,2],[3,7,4], [3,5,2],[3,7,4],[4,5,1],[4,7,3],
        [3,7,4],[4,5,1],[4,7,3],[4,8,4], [4,7,3],[4,8,4],[5,5,1],[5,7,3]
      ])
    },
    {
      id: 'sl-sixtuplet-climb', category: 'soloing', code: '6.2',
      title: 'Ascending Scalar Triplet Surge',
      subdiv: 3, defaultBpmAcoustic: 74, defaultBpmElectric: 92, targetBpmAcoustic: 108, targetBpmElectric: 140,
      transposable: true, endurance60s: false,
      cue: 'Repeating 6-note scalar surge climbing from Low E to High e for dramatic solo builds.',
      notes: makeNotes([
        [0,3,1],[0,5,2],[0,7,4],[1,3,1],[1,5,2],[1,7,4],
        [1,3,1],[1,5,2],[1,7,4],[2,4,1],[2,5,2],[2,7,4],
        [2,4,1],[2,5,2],[2,7,4],[3,4,1],[3,5,2],[3,7,4],
        [4,5,1],[4,7,3],[4,8,4],[5,5,1],[5,7,3],[5,8,4]
      ])
    },

    // 07: Scales & Arpeggios
    {
      id: 'sc-g-major-run', category: 'scales', code: '7.1',
      title: 'Two-Octave Major Scale Run (G Major)',
      subdiv: 2, defaultBpmAcoustic: 80, defaultBpmElectric: 96, targetBpmAcoustic: 118, targetBpmElectric: 148,
      transposable: true, endurance60s: false,
      cue: 'Three-note-per-string major scale ascending and descending cleanly across all six strings.',
      notes: makeNotes([
        [0,3,1],[0,5,2],[0,7,4], [1,3,1],[1,5,2],[1,7,4], [2,4,1],[2,5,2],[2,7,4],
        [3,4,1],[3,5,2],[3,7,4], [4,5,1],[4,7,3],[4,8,4], [5,5,1],[5,7,3],[5,8,4],
        [5,7,3],[5,5,1],[4,8,4], [4,7,3],[4,5,1],[3,7,4], [3,5,2],[3,4,1],[2,7,4],
        [2,5,2],[2,4,1],[1,7,4], [1,5,2],[1,3,1],[0,7,4], [0,5,2],[0,3,1],[0,3,1]
      ])
    },
    {
      id: 'sc-g-minor-run', category: 'scales', code: '7.2',
      title: 'Two-Octave Natural Minor Run (G Minor)',
      subdiv: 2, defaultBpmAcoustic: 78, defaultBpmElectric: 94, targetBpmAcoustic: 116, targetBpmElectric: 146,
      transposable: true, endurance60s: false,
      cue: 'Compare the b3, b6, and b7 intervals by ear against the Major Scale run on the exact same root.',
      notes: makeNotes([
        [0,3,1],[0,5,3],[0,6,4], [1,3,1],[1,5,3],[1,6,4], [2,3,1],[2,5,3],[2,7,4],
        [3,3,1],[3,5,3],[3,7,4], [4,4,1],[4,6,3],[4,8,4], [5,5,1],[5,6,2],[5,8,4],
        [5,6,2],[5,5,1],[4,8,4], [4,6,3],[4,4,1],[3,7,4], [3,5,3],[3,3,1],[2,7,4],
        [2,5,3],[2,3,1],[1,6,4], [1,5,3],[1,3,1],[0,6,4], [0,5,3],[0,3,1],[0,3,1]
      ])
    },
    {
      id: 'sc-caged-c-major', category: 'scales', code: '7.3',
      title: 'CAGED Open C-Shape Major Scale',
      subdiv: 2, defaultBpmAcoustic: 84, defaultBpmElectric: 96, targetBpmAcoustic: 120, targetBpmElectric: 144,
      transposable: false, endurance60s: false,
      cue: 'Essential acoustic flatpicking & CAGED position 1 major scale anchored around the open C chord.',
      notes: makeNotes([
        [1,3,3],[2,0,0],[2,2,2],[2,3,3],[3,0,0],[3,2,2],[4,0,0],[4,1,1],
        [4,3,3],[5,0,0],[5,1,1],[5,3,3],[5,1,1],[5,0,0],[4,3,3],[4,1,1],
        [4,0,0],[3,2,2],[3,0,0],[2,3,3],[2,2,2],[2,0,0],[1,3,3],[1,3,3]
      ])
    },
    {
      id: 'sc-maj-arpeggio', category: 'scales', code: '7.4',
      title: 'Two-Octave Major Triad Arpeggio (R–3–5)',
      subdiv: 2, defaultBpmAcoustic: 72, defaultBpmElectric: 88, targetBpmAcoustic: 108, targetBpmElectric: 136,
      transposable: true, endurance60s: false,
      cue: 'Outline chord tones cleanly across all six strings without letting adjacent notes bleed together.',
      notes: makeNotes([
        [0,3,2],[1,2,1],[1,5,4],[2,5,3],[3,4,2],[4,3,1],[5,3,1],[5,7,4],
        [5,3,1],[4,3,1],[3,4,2],[2,5,3],[1,5,4],[1,2,1],[0,3,2],[0,3,2]
      ])
    },
    {
      id: 'sc-min-arpeggio', category: 'scales', code: '7.5',
      title: 'Two-Octave Minor Triad Arpeggio (R–b3–5)',
      subdiv: 2, defaultBpmAcoustic: 72, defaultBpmElectric: 88, targetBpmAcoustic: 108, targetBpmElectric: 136,
      transposable: true, endurance60s: false,
      cue: 'Target the minor third cleanly so every arpeggio tone rings distinct and articulate.',
      notes: makeNotes([
        [0,3,1],[0,6,4],[1,5,3],[2,5,3],[3,3,1],[4,3,1],[5,3,1],[5,6,4],
        [5,3,1],[4,3,1],[3,3,1],[2,5,3],[1,5,3],[0,6,4],[0,3,1],[0,3,1]
      ])
    }
  ];

  // =========================================================================
  // 6-STAGE GUIDED CURRICULUM (24 Playable Lessons — Independent Acoustic/Electric)
  // =========================================================================
  const CURRICULUM_STAGES = [
    {
      stage: 1,
      title: 'Stage 1: Rhythm Pulse & First CAGED Foundations',
      summary: 'Lock your right-hand alternate picking to the metronome and master essential three-chord transitions.',
      lessons: [
        { id: 'L01', title: 'Right-Hand Clockwork (Open-String Pulse)', type: 'drill', refId: 'ap-open-pulse', goalMinutes: 4, desc: 'Train effortless Down-Up wrist motion across all 6 open strings.' },
        { id: 'L02', title: 'Three-Chord Roots in Open & Low Zone (G Major I–IV–V)', type: 'progression', refId: 'I-IV-V', key: 'G', position: 5, flavor: 'standard', goalMinutes: 5, desc: 'Play G – C – D smoothly on the beat with zero pause between chord changes.' },
        { id: 'L03', title: 'Index–Middle Sync Walk (1–2 Isolation)', type: 'drill', refId: 'fi-12-pair', goalMinutes: 4, desc: 'Synchronize pick stroke and left-hand finger landing on every string.' },
        { id: 'L04', title: 'Open C-Shape Major Scale Flatpicking', type: 'drill', refId: 'sc-caged-c-major', goalMinutes: 5, desc: 'Connect chord shapes to melody using the open C major scale.' }
      ]
    },
    {
      stage: 2,
      title: 'Stage 2: Four-Chord Anthems & Chromatic Dexterity',
      summary: 'Expand across all four fretting fingers and unlock the two biggest progressions in modern songwriting.',
      lessons: [
        { id: 'L05', title: 'Three-Finger Cross-String Walk (1–2–3)', type: 'drill', refId: 'ap-123-walk', goalMinutes: 4, desc: 'Navigate odd note groupings while keeping strict Down-Up alternate picking.' },
        { id: 'L06', title: 'The Four-Chord Anthem (C Major I–V–vi–IV)', type: 'progression', refId: 'I-V-vi-IV', key: 'C', position: 3, flavor: 'standard', goalMinutes: 5, desc: 'Groove through C – G – Am – F with drums & bass backing.' },
        { id: 'L07', title: 'Full 1–2–3–4 Chromatic Caterpillar', type: 'drill', refId: 'ap-1234-chromatic', goalMinutes: 5, desc: 'Engage the pinky with relaxed, low finger height across all strings.' },
        { id: 'L08', title: 'Storyteller Ballad Turnaround (A Major I–vi–IV–V)', type: 'progression', refId: 'I-vi-IV-V', key: 'A', position: 4, flavor: 'standard', goalMinutes: 5, desc: 'Master A – F#m – D – E in Position 4, then audition Position 1 at the 5th fret.' }
      ]
    },
    {
      stage: 3,
      title: 'Stage 3: Spider Independence, Legato & Color Voicings',
      summary: 'Break tendon habits in fingers 3 & 4, build hammer-on/pull-off snap, and upgrade triads to lush extensions.',
      lessons: [
        { id: 'L09', title: 'The Classic Spider Crawl', type: 'drill', refId: 'fi-spider-crawl', goalMinutes: 5, desc: 'Keep fretting fingers planted until needed while alternating strings.' },
        { id: 'L10', title: '60-Second Whole-Step Trill Burn (1–3)', type: 'drill', refId: 'lg-trill-13', goalMinutes: 3, desc: 'Build hammer-on and pull-off snap without relying on pick attack.' },
        { id: 'L11', title: 'Colorful Sus2 & Add9 Voicings (A Major I–vi–IV–V Alt)', type: 'progression', refId: 'I-vi-IV-V', key: 'A', position: 4, flavor: 'alternate', goalMinutes: 5, desc: 'Swap plain major/minor chords for ringing Asus2, F#m11, Dadd9, and E5 textures.' },
        { id: 'L12', title: 'Ring–Pinky Independence Forger (3–4)', type: 'drill', refId: 'fi-34-weak', goalMinutes: 4, desc: 'Targeted slow-tempo precision drill for your two weakest fingers.' }
      ]
    },
    {
      stage: 4,
      title: 'Stage 4: Pentatonic Velocity & Mid-Neck CAGED',
      summary: 'Move freely off the first three frets into mid-neck CAGED shapes and classic rock/blues pentatonic sequences.',
      lessons: [
        { id: 'L13', title: 'A Minor Pentatonic Box 1 Speed Ladder', type: 'drill', refId: 'pt-box1-base', goalMinutes: 4, desc: 'Use the Auto-Tempo Ladder to push your clean pentatonic speed.' },
        { id: 'L14', title: 'Mid-Neck CAGED Position 1 & 2 (G Major I–IV–vi–V)', type: 'progression', refId: 'I-IV-vi-V', key: 'G', position: 2, flavor: 'standard', goalMinutes: 6, desc: 'Play G – C – Em – D around the 5th–7th frets without returning to open chords.' },
        { id: 'L15', title: 'Pentatonic Groups of 4 Lead Sequence', type: 'drill', refId: 'pt-groups-of-4', goalMinutes: 5, desc: 'Turn raw scale boxes into musical four-note melodic phrases.' },
        { id: 'L16', title: 'Triplet Hammer-Pull Melodic Cascade', type: 'drill', refId: 'lg-triplet-hp', goalMinutes: 4, desc: 'Combine pick control with rapid triplet legato phrasing.' }
      ]
    },
    {
      stage: 5,
      title: 'Stage 5: String Skipping, Triplets & Jazz/Soul Turnarounds',
      summary: 'Develop blind right-hand string accuracy, triplet stamina, and warm 7th / Shell voicings.',
      lessons: [
        { id: 'L17', title: 'Wide String-Skipping Arpeggio Jumps', type: 'drill', refId: 'ap-string-skip', goalMinutes: 5, desc: 'Hit non-adjacent strings cleanly without glancing at your picking hand.' },
        { id: 'L18', title: 'Soul & Jazz Turnaround (C Major I–vi–ii–V Color)', type: 'progression', refId: 'I-vi-ii-V', key: 'C', position: 3, flavor: 'alternate', goalMinutes: 5, desc: 'Play lush 7th and 9th color voicings through the classic circle turnaround.' },
        { id: 'L19', title: '60-Second Triplet Stamina Run', type: 'drill', refId: 'ap-triplet-burn', goalMinutes: 3, desc: 'Sustain clean three-note-per-beat alternate picking up the High e string.' },
        { id: 'L20', title: '60-Second Ring–Pinky Trill Burn (3–4)', type: 'drill', refId: 'lg-trill-34', goalMinutes: 3, desc: 'Unlock effortless upper-finger legato endurance.' }
      ]
    },
    {
      stage: 6,
      title: 'Stage 6: Full-Neck Arpeggios & 5-Position CAGED Mastery',
      summary: 'Connect all five CAGED zones continuously up the fretboard and sweep two-octave scales & arpeggios.',
      lessons: [
        { id: 'L21', title: 'Two-Octave 3-NPS Major Scale Run', type: 'drill', refId: 'sc-g-major-run', goalMinutes: 5, desc: 'Cover 12 frets diagonally across all six strings in one fluid motion.' },
        { id: 'L22', title: 'Two-Octave Major & Minor Triad Arpeggios', type: 'drill', refId: 'sc-maj-arpeggio', goalMinutes: 5, desc: 'Target chord tones cleanly across every string group.' },
        { id: 'L23', title: '3-Note-Per-String Legato Scale Flow', type: 'drill', refId: 'lg-3nps-wave', goalMinutes: 5, desc: 'High-speed liquid legato runs ascending and descending.' },
        { id: 'L24', title: 'Full 5-Position CAGED Neck Climb (D Major I–V–vi–IV)', type: 'progression', refId: 'I-V-vi-IV', key: 'D', position: 0, flavor: 'alternate', goalMinutes: 7, desc: 'Climb continuously through Positions 1 -> 2 -> 3 -> 4 -> 5 without dropping a beat!' }
      ]
    }
  ];

  window.WoodshedData = {
    STRING_MIDI: STRING_MIDI,
    STRING_NAMES: STRING_NAMES,
    KEYS: KEYS,
    CHORD_QUALITIES: CHORD_QUALITIES,
    PROGRESSIONS: PROGRESSIONS,
    TECHNIQUE_CATEGORIES: TECHNIQUE_CATEGORIES,
    TECHNIQUE_DRILLS: TECHNIQUE_DRILLS,
    CURRICULUM_STAGES: CURRICULUM_STAGES,
    noteName: noteName,
    getVoicingsForChord: getVoicingsForChord,
    buildProgressionPositions: buildProgressionPositions
  };
})();
