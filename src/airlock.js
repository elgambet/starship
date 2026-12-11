// Working airlocks: two hatches each, a pressure cycle and a control display with a progress readout.
// Rules: the outer (garage) hatch opens only at vacuum, the inner (cabin) hatch only at cabin pressure, and a
// cycle runs only with both hatches closed (starting one closes them). Real cycle times are far longer than
// is fun to wait, so the simulation compresses them to at most SIM_MAX seconds and shows the factor on screen.
import * as THREE from 'three';
import { SCREEN } from './screens.js';

// Real-time figures (see README, "Airlocks"):
//  - volume: SpaceX's published ~13 m³ per HLS airlock (cited).
//  - depress 8 min / repress 4 min: ESTIMATES. Nothing is public about how HLS cycles its airlocks, so these
//    scale Apollo LM flight values by volume (one dump valve took the ~6.7 m³ cabin from 5.0 to 0.08 psia in
//    180 s; repress took 2 min), assume a simple vent with a leak-check hold, and stay well inside NASA-STD-3001's
//    13.5 psi/min limit. An ISS-style pump-down that recovers the gas would be ~45 min or more instead.
export const AIRLOCK = { volume: 13, cabinKPa: 101.3, realDepressS: 8 * 60, realRepressS: 4 * 60, SIM_MAX: 15 };

const FONT = `Lato, 'Helvetica Neue', Arial, sans-serif`, TAU = Math.PI * 2;
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function createAirlocks(defs, { anisotropy = 8, getWalker = () => null, onSuitChange = () => {} } = {}) {
  // The walker arrives from the lunar surface wearing a suit. Suits go on and off only at a suit station
  // inside a pressurized airlock, and an airlock will not depressurize around an unsuited occupant.
  const crew = { suited: true };
  const inside = L => { const w = getWalker(); return !!w && Math.abs(w.x - L.def.cx) < 1.0 && Math.abs(w.z) < 1.42 && w.y > L.def.floorY - 0.3 && w.y < L.def.floorY + 2.3; };
  const unsafe = L => inside(L) && !crew.suited;
  const locks = defs.map(def => {
    const c = document.createElement('canvas'); c.width = 768; c.height = 480;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = anisotropy;
    def.screenMaterial.emissiveMap = tex; def.screenMaterial.needsUpdate = true;
    const L = { def, g: c.getContext('2d'), tex, f: 1, from: 1, target: 1, cycling: false, waitingDoors: false, t: 0, dur: 1, real: 1, dirty: true, clock: 0,
      doors: { outer: { ...def.doors.outer, open: 0, want: 0 }, inner: { ...def.doors.inner, open: 0, want: 0 } } };
    for (const d of Object.values(L.doors)) d.hinge.rotation.y = 0;
    return L;
  });

  const allowed = (L, which) => which === 'outer' ? L.f < 0.01 : L.f > 0.99;
  function startCycle(L, target) {
    if (L.cycling || Math.abs(L.f - target) < 0.01) return;
    if (target < L.f && unsafe(L)) { L.dirty = true; return; }   // depress inhibited: unsuited occupant
    L.doors.outer.want = L.doors.inner.want = 0;
    L.cycling = true; L.waitingDoors = true; L.from = L.f; L.target = target; L.t = 0;
    L.real = target < L.f ? AIRLOCK.realDepressS : AIRLOCK.realRepressS; L.dur = Math.min(L.real, AIRLOCK.SIM_MAX); L.dirty = true;
  }
  function doorAction(L, which) {
    const d = L.doors[which];
    if (d.want === 1) { d.want = 0; return; }
    if (L.cycling) return;
    if (allowed(L, which)) d.want = 1; else startCycle(L, which === 'outer' ? 0 : 1);
  }
  const pct = L => Math.round(100 * Math.min(1, L.t / L.dur));
  const doorLabel = (L, which) => { const d = L.doors[which]; if (d.want === 1) return 'Close hatch'; if (L.cycling) return `Airlock cycling… ${pct(L)} %`; if (allowed(L, which)) return 'Open hatch'; if (which === 'outer' && unsafe(L)) return 'Put on a suit before depressurizing'; return which === 'outer' ? 'Hatch locked · depressurize airlock' : 'Hatch locked · repressurize airlock'; };
  const panelLabel = (L, side) => { if (L.cycling) return `Airlock cycling… ${pct(L)} %`; const t = side === 'garage' ? 0 : side === 'cabin' ? 1 : (L.f > 0.5 ? 0 : 1); if (Math.abs(L.f - t) < 0.01) return t ? 'Airlock pressurized · ready' : 'Airlock at vacuum · ready'; if (!t && unsafe(L)) return 'Put on a suit before depressurizing'; return t ? 'Repressurize airlock' : 'Depressurize airlock'; };
  const panelAction = (L, side) => startCycle(L, side === 'garage' ? 0 : side === 'cabin' ? 1 : (L.f > 0.5 ? 0 : 1));

  const interactables = [];
  for (const L of locks) {
    for (const which of ['outer', 'inner']) interactables.push({ hit: L.doors[which].mesh, label: () => doorLabel(L, which), action: () => doorAction(L, which) });
    for (const p of L.def.panels) interactables.push({ hit: p.hit, label: () => panelLabel(L, p.side), action: () => panelAction(L, p.side) });
    for (const st of L.def.suitStations) interactables.push({ hit: st.hit,
      label: () => st.occupied ? (crew.suited ? 'Suit station in use' : 'Put on suit') : (crew.suited ? (L.f > 0.99 && !L.cycling ? 'Take off suit' : 'Repressurize before removing the suit') : 'Empty suit station'),
      action: () => { if (st.occupied && !crew.suited) { st.occupied = false; crew.suited = true; } else if (!st.occupied && crew.suited && L.f > 0.99 && !L.cycling) { st.occupied = true; crew.suited = false; } else return;
        st.anchor.visible = st.occupied; L.dirty = true; onSuitChange(crew.suited); } });
  }

  function draw(L) {
    const g = L.g, w = 768, h = 480, text = (s, x, y, size, color, align = 'left', weight = 400) => { g.font = `${weight} ${size}px ${FONT}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); };
    g.fillStyle = SCREEN.bg; g.fillRect(0, 0, w, h); g.fillStyle = SCREEN.panel; g.fillRect(0, 0, w, 54); g.fillStyle = SCREEN.border; g.fillRect(0, 54, w, 2);
    text(L.def.name, 20, 28, 24, SCREEN.text, 'left', 700); text(`${AIRLOCK.volume} m³`, w - 20, 28, 20, SCREEN.textDim, 'right');
    const kpa = L.f * AIRLOCK.cabinKPa, dep = L.target < L.from, p = L.cycling && !L.waitingDoors ? Math.min(1, L.t / L.dur) : (L.cycling ? 0 : 1);
    const state = L.cycling ? (L.waitingDoors ? 'CLOSING HATCHES' : dep ? 'DEPRESSURIZING' : 'REPRESSURIZING') : L.f < 0.01 ? 'VACUUM' : 'PRESSURIZED';
    const col = L.cycling ? SCREEN.caution : L.f < 0.01 ? SCREEN.rate : SCREEN.error;
    // progress ring
    const cx = 190, cy = 262, r = 128; g.lineWidth = 22; g.strokeStyle = '#1d2328'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke();
    g.strokeStyle = col; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.002, p)); g.stroke(); g.lineCap = 'butt';
    text(`${Math.round(p * 100)}`, cx + 6, cy - 6, 92, SCREEN.text, 'center', 300); text('% COMPLETE', cx, cy + 58, 17, SCREEN.textDim, 'center');
    // right column
    const x = 370; text(state, x, 104, 34, col, 'left', 700);
    text('PRESSURE', x, 160, 16, SCREEN.label); text(`${kpa.toFixed(1)} kPa`, w - 20, 160, 30, SCREEN.text, 'right', 300); text(`${(kpa * 0.145038).toFixed(1)} psia`, w - 20, 192, 16, SCREEN.textDim, 'right');
    if (L.cycling && !L.waitingDoors) { const factor = L.real / L.dur; text(`TIME ×${factor.toFixed(0)}`, x, 244, 30, SCREEN.coarse, 'left', 700); text(`REAL ${mmss(L.t * factor)} / ${mmss(L.real)}`, x, 280, 18, SCREEN.label); }
    else { text('REAL CYCLE TIME', x, 238, 16, SCREEN.label); text(`DEPRESS ${mmss(AIRLOCK.realDepressS)} · REPRESS ${mmss(AIRLOCK.realRepressS)}`, x, 266, 17, SCREEN.textDim); }
    const hatch = (lab, d, y) => { const open = d.open > 0.02; g.fillStyle = open ? SCREEN.caution : SCREEN.error; g.beginPath(); g.arc(x + 9, y, 8, 0, TAU); g.fill(); text(lab, x + 30, y, 18, SCREEN.text); text(open ? 'OPEN' : 'CLOSED · SEALED', w - 20, y, 18, open ? SCREEN.caution : SCREEN.label, 'right'); };
    hatch('OUTER HATCH · EVA', L.doors.outer, 318); hatch('INNER HATCH · CABIN', L.doors.inner, 350);
    { const occ = inside(L), bad = occ && !crew.suited, y = 382; g.fillStyle = !occ ? SCREEN.stale : bad ? SCREEN.caution : SCREEN.error; g.beginPath(); g.arc(x + 9, y, 8, 0, TAU); g.fill(); text('CREW', x + 30, y, 18, SCREEN.text); text(!occ ? 'AIRLOCK EMPTY' : bad ? 'NO SUIT · DEPRESS INHIBITED' : 'SUITED', w - 20, y, 18, bad ? SCREEN.caution : SCREEN.label, 'right'); }
    g.fillStyle = SCREEN.panel; g.fillRect(0, h - 62, w, 62); g.fillStyle = SCREEN.border; g.fillRect(0, h - 62, w, 2);
    text(L.cycling ? 'CYCLE IN PROGRESS · KEEP CLEAR OF HATCHES' : L.f > 0.5 ? 'PRESS TO DEPRESSURIZE' : 'PRESS TO REPRESSURIZE', w / 2, h - 31, 21, L.cycling ? SCREEN.caution : SCREEN.rate, 'center', 700);
    L.tex.needsUpdate = true;
  }

  function update(dt) {
    for (const L of locks) {
      for (const d of Object.values(L.doors)) if (d.open !== d.want) { d.open += Math.sign(d.want - d.open) * Math.min(Math.abs(d.want - d.open), dt / 1.2); const e = d.open * d.open * (3 - 2 * d.open); d.hinge.rotation.y = d.openAngle * e; L.dirty = true; }
      if (L.cycling) {
        if (L.waitingDoors) { if (L.doors.outer.open === 0 && L.doors.inner.open === 0) L.waitingDoors = false; }
        else { L.t += dt; const p = Math.min(1, L.t / L.dur); L.f = L.from + (L.target - L.from) * (dep(L) ? 1 - Math.pow(1 - p, 1.6) : p); if (p >= 1) { L.f = L.target; L.cycling = false; } }
        L.dirty = true;
      }
      const occ = inside(L) ? (crew.suited ? 2 : 1) : 0; if (occ !== L.occ) { L.occ = occ; L.dirty = true; }
      L.clock += dt; if (L.dirty && L.clock > 0.08) { L.clock = 0; L.dirty = false; draw(L); }
    }
  }
  const dep = L => L.target < L.from;

  // hatch leaves as moving walls for the first-person collider: segment from the hinge along the leaf
  const hingePos = new THREE.Vector3();
  function walls() {
    const out = [];
    for (const L of locks) for (const d of Object.values(L.doors)) {
      if (d.open > 0 && d.open < 1) continue;   // a moving leaf does not sweep the walker along
      d.hinge.getWorldPosition(hingePos); const th = d.hinge.rotation.y, len = 1.24;
      out.push({ ax: hingePos.x, az: hingePos.z, bx: hingePos.x + len * d.dir * Math.cos(th), bz: hingePos.z - len * d.dir * Math.sin(th), y0: hingePos.y - 0.1, y1: hingePos.y + 2.2 });
    }
    return out;
  }
  for (const L of locks) draw(L);
  document.fonts?.load('400 18px Lato').then(() => locks.forEach(draw)).catch(() => {});
  return { update, walls, interactables, locks, crew, startCycle: (i, target) => startCycle(locks[i], target), doorAction: (i, which) => doorAction(locks[i], which) };
}
