// Animated cabin displays, drawn to canvases and used as emissive maps.
// Design reference: reports/Pantallas de Crew Dragon.md.
//   V = verified in the public SpaceX ISS docking simulator source (iss-sim.spacex.com): the docking HUD
//       layout, the palette, the Lato typeface, number formats and the 0.5 / 0.7 deg/s rate thresholds.
//   I = inferred from the SpaceX HLS cabin render / 2023 prototype photos / NASA-STD-3001 required fields.
//   A = assumption for this visual prop (layouts of every page except docking, HLS values, banner format).
// Nothing here is flight software or a copy of SpaceX assets; pages replay scripted demo data.
import * as THREE from 'three';

export const SCREEN = {
  bg: '#000000', panel: '#151c23', border: '#455253', label: '#cccccc', textDim: '#818991', text: '#ffffff',
  error: '#2aff00', rate: '#24d2fd', accent: '#00d0ff', coarse: '#ffa100', caution: '#ffa500', warning: '#ff0000', stale: '#687581',
};
export const fmt = {
  attErr: v => v.toFixed(1) + '°', attRate: v => v.toFixed(1) + ' °/s', dist: v => v.toFixed(1) + ' m', rngRate: v => v.toFixed(3) + ' m/s',
};
export const rateColor = r => Math.abs(r) >= 0.7 ? SCREEN.warning : Math.abs(r) >= 0.5 ? SCREEN.caution : SCREEN.rate;

const FONT = `Lato, 'Helvetica Neue', Arial, sans-serif`;
const TAU = Math.PI * 2;
const noise = (t, k) => Math.sin(t * 0.37 + k * 1.7) * 0.6 + Math.sin(t * 0.11 + k * 4.1) * 0.4;   // smooth, deterministic
const pad = (n, w = 2) => String(Math.floor(n)).padStart(w, '0');
function met(t) { const s = 6 * 86400 + 14 * 3600 + 22 * 60 + 7 + t; return `${pad(s / 86400, 3)}:${pad(s / 3600 % 24)}:${pad(s / 60 % 60)}:${pad(s % 60)}`; }

export function createScreens({ anisotropy = 8 } = {}) {
  function surface(w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = anisotropy;
    return { c, g: c.getContext('2d'), t, w, h };
  }
  const S = { center: surface(1536, 960), left: surface(1024, 640), right: surface(1024, 640), systems: surface(1024, 640), strip: surface(2048, 128) };

  // ---------- shared drawing helpers
  const text = (g, s, x, y, size, color, align = 'left', weight = 400) => { g.font = `${weight} ${size}px ${FONT}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  function frame(sf, title, t, tabs, active, tag) {
    const { g, w, h } = sf, k = w / 1024;
    g.fillStyle = SCREEN.bg; g.fillRect(0, 0, w, h);
    g.fillStyle = SCREEN.panel; g.fillRect(0, 0, w, 40 * k); g.fillRect(0, h - 48 * k, w, 48 * k);
    g.fillStyle = SCREEN.border; g.fillRect(0, 40 * k, w, 2); g.fillRect(0, h - 48 * k, w, 2);
    text(g, title, 16 * k, 21 * k, 17 * k, SCREEN.text, 'left', 700);
    if (tag) text(g, tag, w / 2, 21 * k, 13 * k, SCREEN.textDim, 'center');
    text(g, 'MET ' + met(t), w - 16 * k, 21 * k, 15 * k, SCREEN.label, 'right');
    const tw = (w - 32 * k) / tabs.length;
    tabs.forEach((name, i) => { const x = 16 * k + i * tw; if (i === active) { g.fillStyle = SCREEN.rate; g.fillRect(x + 6 * k, h - 46 * k, tw - 12 * k, 3 * k); } text(g, name, x + tw / 2, h - 23 * k, 14 * k, i === active ? SCREEN.text : SCREEN.textDim, 'center', i === active ? 700 : 400); });
    return k;
  }
  function ring(g, x, y, r, frac, color, width) { g.lineWidth = width; g.strokeStyle = '#1d2328'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.strokeStyle = color; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, Math.max(0.001, frac))); g.stroke(); g.lineCap = 'butt'; }
  function tile(g, x, y, w, h) { g.fillStyle = SCREEN.panel; g.strokeStyle = SCREEN.border; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, w, h, 8); g.fill(); g.stroke(); }
  const stateColor = (v, cautionLo, cautionHi, warnLo = -Infinity, warnHi = Infinity) => v < warnLo || v > warnHi ? SCREEN.warning : v < cautionLo || v > cautionHi ? SCREEN.caution : SCREEN.rate;

  // ---------- DOCKING (V: layout, colours and formats from the simulator; A: that HLS reuses it)
  function docking(sf, t, T) {
    const { g, w, h } = sf; g.fillStyle = SCREEN.bg; g.fillRect(0, 0, w, h);
    const D = h * 0.82, s = D / 650, cx = w / 2, cy = h / 2, R = D / 2;
    const p = Math.min(1, t / (T - 6)), decay = Math.exp(-4.2 * p), drift = k => noise(t * 2, k) * 0.25 * decay;
    const roll = 15 * decay + drift(1), pitch = -20 * decay + drift(2), yaw = -10 * decay + drift(3);
    const range = Math.max(0.2, 200 * Math.pow(1 - p, 1.6)), rate = range > 0.25 ? -Math.max(0.02, 0.3 * Math.pow(1 - p, 0.6)) : 0;
    const rr = [-(15 * 4.2 / (T - 6)) * decay, (20 * 4.2 / (T - 6)) * decay, (10 * 4.2 / (T - 6)) * decay];
    const yOff = 12 * decay, zOff = 30 * decay;
    // vignette + approach corridor (three hexagonal rings) + target diamond
    const vg = g.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 2); vg.addColorStop(0, '#0b1014'); vg.addColorStop(1, '#000'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
    const tx = cx + yaw * 6 * s - yOff * 2 * s, ty = cy + pitch * 6 * s + zOff * 1.2 * s;
    [0.15, 0.2, 0.25].forEach((a, i) => { const rad = (60 + i * 70) * s * (1.2 - 0.5 * p); g.strokeStyle = `rgba(36,210,253,${a})`; g.lineWidth = 2; g.beginPath(); for (let q = 0; q < 6; q++) { const an = q * Math.PI / 3 + Math.PI / 6 + roll * Math.PI / 180; q ? g.lineTo(tx + Math.cos(an) * rad, ty + Math.sin(an) * rad) : g.moveTo(tx + Math.cos(an) * rad, ty + Math.sin(an) * rad); } g.closePath(); g.stroke(); });
    g.save(); g.translate(tx, ty); g.rotate(roll * Math.PI / 180); g.strokeStyle = SCREEN.error; g.lineWidth = 2 * s; const dm = 26 * s; g.beginPath(); g.moveTo(0, -dm); g.lineTo(dm, 0); g.lineTo(0, dm); g.lineTo(-dm, 0); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(-dm * 1.6, 0); g.lineTo(-dm * 0.4, 0); g.moveTo(dm * 0.4, 0); g.lineTo(dm * 1.6, 0); g.moveTo(0, -dm * 1.6); g.lineTo(0, -dm * 0.4); g.stroke(); g.restore();
    // ring with ticks, centre cross
    g.strokeStyle = SCREEN.border; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.beginPath(); g.arc(cx, cy, R * 0.86, 0, TAU); g.stroke();
    for (let i = 0; i < 72; i++) { const a = i * TAU / 72, r0 = R * (i % 6 ? 0.975 : 0.955); g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke(); }
    g.strokeStyle = SCREEN.label; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - 18 * s, cy); g.lineTo(cx + 18 * s, cy); g.moveTo(cx, cy - 18 * s); g.lineTo(cx, cy + 18 * s); g.stroke();
    // rate "worms": 10 px arcs on r=295 growing from top/right/bottom, clamped to ±6.65% of the circumference
    const worm = (base, r) => { const len = Math.sign(r || 1) * Math.max(0.03 * 0.0665, Math.min(0.0665, Math.abs(r) / 1.0 * 0.0665)) * TAU; g.strokeStyle = rateColor(r); g.lineWidth = 10 * s; g.beginPath(); g.arc(cx, cy, 295 * s, base, base + len, len < 0); g.stroke(); };
    worm(-Math.PI / 2, rr[0]); worm(0, rr[1]); worm(Math.PI / 2, rr[2]);
    // cardinal readouts
    const sh = () => { g.shadowColor = '#000'; g.shadowBlur = 10 * s; };
    sh();
    text(g, 'ROLL', cx, cy - R + 20 * s, 10 * s, SCREEN.label, 'center'); text(g, fmt.attErr(roll), cx, cy - R + 50 * s, 18 * s, SCREEN.error, 'center'); text(g, fmt.attRate(rr[0]), cx, cy - R + 72 * s, 12 * s, rateColor(rr[0]), 'center');
    text(g, 'YAW', cx, cy + R - 20 * s, 10 * s, SCREEN.label, 'center'); text(g, fmt.attErr(yaw), cx, cy + R - 50 * s, 18 * s, SCREEN.error, 'center'); text(g, fmt.attRate(rr[2]), cx, cy + R - 72 * s, 12 * s, rateColor(rr[2]), 'center');
    'PITCH'.split('').forEach((ch, i) => text(g, ch, cx + R - 25 * s, cy - 24 * s + i * 12 * s, 10 * s, SCREEN.label, 'center'));
    text(g, fmt.attErr(pitch), cx + R - 44 * s, cy - 10 * s, 18 * s, SCREEN.error, 'right'); text(g, fmt.attRate(rr[1]), cx + R - 44 * s, cy + 12 * s, 12 * s, rateColor(rr[1]), 'right');
    'XYZ'.split('').forEach((ch, i) => text(g, ch, cx - R + 25 * s, cy - 12 * s + i * 12 * s, 10 * s, SCREEN.label, 'center'));
    [range, yOff, zOff].forEach((v, i) => text(g, fmt.dist(v), cx - R + 50 * s, cy - 18 * s + i * 18 * s, 12 * s, SCREEN.error, 'left'));
    text(g, 'RANGE', cx - R * 0.7, cy + R * 0.4 - 16 * s, 10 * s, SCREEN.label, 'center'); text(g, fmt.dist(range), cx - R * 0.7, cy + R * 0.4 + 4 * s, 14 * s, SCREEN.error, 'center');
    text(g, 'RATE', cx + R * 0.7, cy + R * 0.4 - 16 * s, 10 * s, SCREEN.label, 'center'); text(g, fmt.rngRate(rate), cx + R * 0.7, cy + R * 0.4 + 4 * s, 12 * s, SCREEN.rate, 'center');
    g.shadowBlur = 0;
    // navball (top right), option icons (top left)
    const nx = w - 130 * s, ny = 130 * s, nr = 100 * s; g.save(); g.beginPath(); g.arc(nx, ny, nr, 0, TAU); g.clip(); g.translate(nx, ny); g.rotate(roll * Math.PI / 180); g.fillStyle = '#1b2a36'; g.fillRect(-nr, -nr, nr * 2, nr + pitch * 2 * s); g.fillStyle = '#2a2520'; g.fillRect(-nr, pitch * 2 * s, nr * 2, nr * 2); g.strokeStyle = SCREEN.label; g.lineWidth = 1.5; for (let q = -3; q <= 3; q++) { g.beginPath(); g.moveTo(-nr * (q ? 0.3 : 1), pitch * 2 * s + q * 22 * s); g.lineTo(nr * (q ? 0.3 : 1), pitch * 2 * s + q * 22 * s); g.stroke(); } g.restore();
    g.strokeStyle = SCREEN.border; g.lineWidth = 2; g.beginPath(); g.arc(nx, ny, nr, 0, TAU); g.stroke(); g.strokeStyle = SCREEN.coarse; g.beginPath(); g.moveTo(nx - 24 * s, ny); g.lineTo(nx - 8 * s, ny); g.lineTo(nx, ny + 8 * s); g.lineTo(nx + 8 * s, ny); g.lineTo(nx + 24 * s, ny); g.stroke();
    ['?', '↺', '⚙'].forEach((ic, i) => { const x = (44 + i * 62) * s, y = 44 * s; g.fillStyle = SCREEN.panel; g.strokeStyle = SCREEN.border; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 22 * s, 0, TAU); g.fill(); g.stroke(); text(g, ic, x, y + s, 18 * s, SCREEN.text, 'center'); });
    // control crosses, centred 180 px from the bottom corners
    const cross = (bx, by, glyphs, fine) => { const btn = (x, y, gl, small) => { const r = (small ? 24 : 34) * s, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, '#5d707c'); gr.addColorStop(0.4, '#546572'); gr.addColorStop(0.85, '#29323a'); gr.addColorStop(1, '#1d2328'); g.fillStyle = gr; g.strokeStyle = SCREEN.border; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke(); text(g, gl, x, y + s, (small ? 16 : 22) * s, SCREEN.text, 'center'); };
      const o = 78 * s; btn(bx, by - o, glyphs[0]); btn(bx + o, by, glyphs[1]); btn(bx, by + o, glyphs[2]); btn(bx - o, by, glyphs[3]); btn(bx - o, by - o * 1.25, glyphs[4], true); btn(bx + o, by - o * 1.25, glyphs[5], true);
      g.fillStyle = SCREEN.panel; g.strokeStyle = SCREEN.border; g.beginPath(); g.arc(bx, by, 22 * s, 0, TAU); g.fill(); g.stroke(); for (let q = 0; q < 4; q++) { const a = q * Math.PI / 2 + Math.PI / 4; g.fillStyle = fine ? SCREEN.accent : SCREEN.coarse; g.beginPath(); g.arc(bx + Math.cos(a) * 9 * s, by + Math.sin(a) * 9 * s, 2.6 * s, 0, TAU); g.fill(); } };
    cross(180 * s, h - 180 * s, ['▲', '▶', '▼', '◀', '−', '+'], true); cross(w - 180 * s, h - 180 * s, ['▲', '▶', '▼', '◀', '↺', '↻'], true);
    text(g, 'TRANSLATE', 180 * s, h - 40 * s, 10 * s, SCREEN.textDim, 'center'); text(g, 'ROTATE', w - 180 * s, h - 40 * s, 10 * s, SCREEN.textDim, 'center');
    text(g, 'DOCKING · TRAINING SIM', w / 2, 26 * s, 11 * s, SCREEN.textDim, 'center');
    if (range <= 0.25) { g.fillStyle = 'rgba(0,0,0,0.8)'; g.beginPath(); g.roundRect(cx - 190 * s, cy - 46 * s, 380 * s, 92 * s, 8); g.fill(); text(g, 'SUCCESS', cx, cy - 10 * s, 30 * s, '#00ccff', 'center', 300); text(g, 'SOFT CAPTURE CONFIRMED', cx, cy + 22 * s, 12 * s, SCREEN.textDim, 'center'); }
  }

  // ---------- LANDING (I: field set from the 2023 prototype photos; A: layout, values, Apollo-style vocabulary)
  const craters = Array.from({ length: 46 }, (_, i) => ({ x: (Math.sin(i * 12.9898) * 43758.5453) % 1, y: (Math.sin(i * 78.233) * 12345.678) % 1, r: 0.012 + Math.abs((Math.sin(i * 3.7) * 99.1) % 1) * 0.06 })).map(c => ({ x: Math.abs(c.x), y: Math.abs(c.y), r: c.r }));
  function landing(sf, t, T) {
    const k = frame(sf, 'LANDING', t, ['DOCKING', 'LANDING', 'ABORT', 'CAMERAS'], 1, 'DESCENT REPLAY'), { g, w, h } = sf;
    const p = Math.min(1, t / (T - 8)), alt = Math.max(0, 2000 * Math.pow(1 - p, 2.2)), vs = alt > 0.5 ? -Math.max(1.0, 42 * Math.pow(1 - p, 1.25)) : 0, hs = alt > 0.5 ? Math.max(0.1, 18 * Math.pow(1 - p, 2)) : 0;
    const rangeSite = 1500 * Math.pow(1 - p, 1.8), lox = 34 - 4 * p, ch4 = 35 - 4 * p, bingo = Math.max(0, 96 - t * 1.1);
    const phase = alt <= 0.5 ? 'TOUCHDOWN' : alt < 150 ? 'TERMINAL DESCENT' : alt < 900 ? 'APPROACH' : 'BRAKING';
    const top = 56 * k, bot = h - 62 * k, colW = 250 * k, mx = colW + 16 * k, mw = w - colW * 2 - 32 * k, mh = bot - top;
    // terrain map
    g.save(); g.beginPath(); g.roundRect(mx, top, mw, mh, 8); g.clip(); g.fillStyle = '#3b3e40'; g.fillRect(mx, top, mw, mh);
    const zoom = 1 + p * 2.2; for (const c of craters) { const x = mx + mw / 2 + (c.x - 0.5) * mw * zoom, y = top + mh / 2 + (c.y - 0.5) * mh * zoom, r = c.r * mw * zoom; const gr = g.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r); gr.addColorStop(0, '#26282a'); gr.addColorStop(0.8, '#34373a'); gr.addColorStop(1, '#5a5e61'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgba(36,210,253,0.18)'; g.lineWidth = 1; for (let q = 1; q < 8; q++) { g.beginPath(); g.moveTo(mx + mw * q / 8, top); g.lineTo(mx + mw * q / 8, bot); g.moveTo(mx, top + mh * q / 8); g.lineTo(mx + mw, top + mh * q / 8); g.stroke(); }
    const rx = mx + mw / 2 + noise(t, 5) * 6 * k * (1 - p), ry = top + mh / 2 + noise(t, 6) * 6 * k * (1 - p), rr = 46 * k; g.strokeStyle = SCREEN.error; g.lineWidth = 2.5 * k; g.beginPath(); g.arc(rx, ry, rr, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(rx - rr * 1.5, ry); g.lineTo(rx - rr * 0.5, ry); g.moveTo(rx + rr * 0.5, ry); g.lineTo(rx + rr * 1.5, ry); g.moveTo(rx, ry - rr * 1.5); g.lineTo(rx, ry - rr * 0.5); g.moveTo(rx, ry + rr * 0.5); g.lineTo(rx, ry + rr * 1.5); g.stroke();
    g.restore(); g.strokeStyle = SCREEN.border; g.lineWidth = 2; g.beginPath(); g.roundRect(mx, top, mw, mh, 8); g.stroke();
    text(g, 'LANDING POINT', rx, ry + rr * 1.5 + 14 * k, 11 * k, SCREEN.label, 'center'); text(g, 'HAZARD MAP · 1 m GRID', mx + 12 * k, top + 16 * k, 11 * k, SCREEN.textDim);
    g.fillStyle = 'rgba(0,0,0,0.8)'; g.beginPath(); g.roundRect(mx + mw / 2 - 130 * k, bot - 46 * k, 260 * k, 34 * k, 8); g.fill(); text(g, phase, mx + mw / 2, bot - 28 * k, 17 * k, phase === 'TOUCHDOWN' ? SCREEN.error : SCREEN.text, 'center', 700);
    // left column: flight values
    const row = (i, lab, val, unit, color) => { const y = top + i * 104 * k; tile(g, 16 * k, y, colW - 16 * k, 92 * k); text(g, lab, 30 * k, y + 20 * k, 12 * k, SCREEN.label); text(g, val, colW - 22 * k, y + 56 * k, 36 * k, color, 'right', 300); text(g, unit, 30 * k, y + 70 * k, 12 * k, SCREEN.textDim); };
    row(0, 'ALT AGL', alt.toFixed(0), 'm', SCREEN.error); row(1, 'V/S', vs.toFixed(1), 'm/s', alt < 10 && vs < -3 ? SCREEN.caution : SCREEN.rate); row(2, 'H/S', hs.toFixed(1), 'm/s', hs > 2 ? SCREEN.warning : hs > 1 && alt < 100 ? SCREEN.caution : SCREEN.rate); row(3, 'RANGE', rangeSite.toFixed(0), 'm', SCREEN.error);
    // right column: propellant + bingo + attitude
    const px = w - colW; tile(g, px, top, colW - 16 * k, 250 * k); text(g, 'PROPELLANT', px + 14 * k, top + 20 * k, 12 * k, SCREEN.label);
    [['LOX', lox], ['CH4', ch4]].forEach(([n, v], i) => { const bx = px + 34 * k + i * 100 * k, by = top + 44 * k, bh = 150 * k, bw = 46 * k; g.fillStyle = '#1d2328'; g.fillRect(bx, by, bw, bh); g.fillStyle = v < 31 ? SCREEN.caution : SCREEN.rate; g.fillRect(bx, by + bh * (1 - v / 100), bw, bh * v / 100); g.strokeStyle = SCREEN.border; g.strokeRect(bx, by, bw, bh); g.fillStyle = SCREEN.coarse; g.fillRect(bx - 6 * k, by + bh * 0.72, bw + 12 * k, 2 * k); text(g, n, bx + bw / 2, by + bh + 16 * k, 12 * k, SCREEN.label, 'center'); text(g, v.toFixed(0) + ' %', bx + bw / 2, by + bh + 36 * k, 15 * k, SCREEN.text, 'center'); });
    text(g, 'BINGO', px + colW - 26 * k, top + 44 * k + 150 * k * 0.72, 10 * k, SCREEN.coarse, 'right');
    tile(g, px, top + 262 * k, colW - 16 * k, 78 * k); text(g, 'TIME TO BINGO', px + 14 * k, top + 280 * k, 12 * k, SCREEN.label); text(g, `${pad(bingo / 60)}:${pad(bingo % 60)}`, px + colW - 30 * k, top + 314 * k, 30 * k, bingo < 30 ? SCREEN.caution : SCREEN.text, 'right', 300);
    const ay = top + 352 * k, ah = bot - ay; tile(g, px, ay, colW - 16 * k, ah); text(g, 'ATTITUDE', px + 14 * k, ay + 18 * k, 12 * k, SCREEN.label);
    const pitchA = 90 - 70 * Math.pow(1 - p, 1.4) * (alt > 0.5 ? 1 : 0), acx = px + (colW - 16 * k) / 2, acy = ay + ah / 2 + 10 * k; g.save(); g.translate(acx, acy); g.rotate((90 - pitchA) * Math.PI / 180 * -1); g.strokeStyle = SCREEN.text; g.lineWidth = 2.5 * k; g.beginPath(); g.moveTo(0, -ah * 0.3); g.lineTo(9 * k, -ah * 0.18); g.lineTo(9 * k, ah * 0.28); g.lineTo(-9 * k, ah * 0.28); g.lineTo(-9 * k, -ah * 0.18); g.closePath(); g.stroke(); g.restore(); text(g, `PITCH ${pitchA.toFixed(0)}°`, px + colW - 30 * k, ay + 18 * k, 12 * k, SCREEN.error, 'right');
  }

  // ---------- NAV (I: position, destinations, orbit tracking per SpaceX statements; A: layout and data)
  function nav(sf, t) {
    const k = frame(sf, 'NAVIGATION', t, ['ORBIT', 'SURFACE', 'COMMS', 'TIMELINE'], 1), { g, w, h } = sf;
    const cx = 330 * k, cy = h / 2 - 2 * k, r = 210 * k, gr = g.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r); gr.addColorStop(0, '#8b8f92'); gr.addColorStop(0.7, '#4c5053'); gr.addColorStop(1, '#17191b'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip(); for (const c of craters) { g.fillStyle = 'rgba(20,22,24,0.35)'; g.beginPath(); g.arc(cx + (c.x - 0.5) * r * 2, cy + (c.y - 0.5) * r * 2, c.r * r * 1.6, 0, TAU); g.fill(); } g.restore();
    g.strokeStyle = 'rgba(36,210,253,0.25)'; g.lineWidth = 1; for (let q = 1; q < 6; q++) { g.beginPath(); g.ellipse(cx, cy, r * q / 6, r, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(cx, cy, r, r * q / 6, 0, 0, TAU); g.stroke(); }
    g.strokeStyle = SCREEN.rate; g.lineWidth = 2 * k; g.setLineDash([8 * k, 6 * k]); g.beginPath(); g.ellipse(cx, cy, r * 1.16, r * 0.34, -0.5, 0, TAU); g.stroke(); g.setLineDash([]);
    const oa = t * 0.05, ox = cx + Math.cos(oa) * r * 1.16 * Math.cos(-0.5) - Math.sin(oa) * r * 0.34 * Math.sin(-0.5), oy = cy + Math.cos(oa) * r * 1.16 * Math.sin(-0.5) + Math.sin(oa) * r * 0.34 * Math.cos(-0.5); g.fillStyle = SCREEN.rate; g.beginPath(); g.arc(ox, oy, 5 * k, 0, TAU); g.fill(); text(g, 'ORION', ox + 10 * k, oy - 10 * k, 11 * k, SCREEN.rate);
    const sx = cx + r * 0.08, sy = cy + r * 0.86; g.strokeStyle = SCREEN.error; g.lineWidth = 2 * k; g.beginPath(); g.arc(sx, sy, 9 * k, 0, TAU); g.stroke(); g.fillStyle = SCREEN.error; g.beginPath(); g.arc(sx, sy, 3 * k, 0, TAU); g.fill(); text(g, 'HLS · SURFACE', sx + 16 * k, sy, 12 * k, SCREEN.error);
    const x0 = 620 * k, cw = w - x0 - 16 * k; tile(g, x0, 56 * k, cw, 150 * k); text(g, 'POSITION', x0 + 14 * k, 76 * k, 12 * k, SCREEN.label);
    [['LAT', '89.45° S'], ['LON', '136.20° W'], ['ELEV', '−1 120 m'], ['SUN EL', (1.4 + noise(t * 0.2, 9) * 0.05).toFixed(2) + '°']].forEach(([a, b], i) => { text(g, a, x0 + 14 * k, (104 + i * 26) * k, 14 * k, SCREEN.textDim); text(g, b, x0 + cw - 14 * k, (104 + i * 26) * k, 15 * k, SCREEN.text, 'right'); });
    tile(g, x0, 218 * k, cw, 190 * k); text(g, 'DESTINATIONS', x0 + 14 * k, 238 * k, 12 * k, SCREEN.label);
    [['ORION RENDEZVOUS', 'T−02:11:40', SCREEN.rate], ['NRHO INSERTION', 'T−04:52:05', SCREEN.textDim], ['EVA 2 SITE', '1.2 km', SCREEN.textDim], ['COMM RELAY PASS', 'AOS 00:14:' + pad(59 - (t % 60)), SCREEN.error]].forEach(([a, b, c], i) => { const y = (266 + i * 34) * k; g.fillStyle = c; g.fillRect(x0 + 14 * k, y - 7 * k, 4 * k, 14 * k); text(g, a, x0 + 28 * k, y, 14 * k, SCREEN.text); text(g, b, x0 + cw - 14 * k, y, 14 * k, c === SCREEN.textDim ? SCREEN.label : c, 'right'); });
    tile(g, x0, 420 * k, cw, h - 48 * k - 14 * k - 420 * k); text(g, 'SURFACE TIME', x0 + 14 * k, 440 * k, 12 * k, SCREEN.label); const st = 2 * 86400 + 5 * 3600 + 41 * 60 + t; text(g, `${pad(st / 86400)}d ${pad(st / 3600 % 24)}:${pad(st / 60 % 60)}:${pad(st % 60)}`, x0 + cw - 14 * k, 486 * k, 32 * k, SCREEN.text, 'right', 300); text(g, 'LUNAR GRAVITY 1.62 m/s²', x0 + 14 * k, 530 * k, 12 * k, SCREEN.textDim);
  }

  // ---------- ECLSS (V: the five parameters NASA-STD-3001 requires on the crew display; A: layout, thresholds)
  function eclss(sf, t) {
    const k = frame(sf, 'ENVIRONMENT', t, ['ECLSS', 'SUITS', 'AIRLOCKS', 'THERMAL'], 0), { g, w, h } = sf;
    const v = { press: 101.3 + noise(t, 1) * 0.25, o2: 21.3 + noise(t, 2) * 0.12, co2: 2.0 + noise(t, 3) * 0.35, temp: 22.0 + noise(t, 4) * 0.4, hum: 45 + noise(t, 5) * 2.5 };
    const G = [['CABIN PRESS', v.press, 'kPa', 1, v.press / 110, stateColor(v.press, 97, 103, 70), `${(v.press * 0.145038).toFixed(1)} psia`], ['ppO2', v.o2, 'kPa', 1, v.o2 / 30, stateColor(v.o2, 19.5, 24, 16.3), `${(v.o2 * 7.50062).toFixed(0)} mmHg`], ['ppCO2', v.co2, 'mmHg', 1, v.co2 / 6, stateColor(v.co2, -1, 3, -1, 5), 'LIMIT 3.0'], ['CABIN TEMP', v.temp, '°C', 1, (v.temp - 10) / 25, stateColor(v.temp, 18, 27, 15, 30), '18 – 27'], ['HUMIDITY', v.hum, '% RH', 0, v.hum / 100, stateColor(v.hum, 25, 75), '25 – 75']];
    const gw = (w - 32 * k) / 5; G.forEach(([lab, val, unit, dec, frac, col, sub], i) => { const x = 16 * k + gw * i + gw / 2, y = 190 * k, r = 72 * k; ring(g, x, y, r, frac, col, 10 * k); text(g, val.toFixed(dec), x, y - 4 * k, 34 * k, SCREEN.text, 'center', 300); text(g, unit, x, y + 26 * k, 13 * k, SCREEN.textDim, 'center'); text(g, lab, x, y + r + 28 * k, 14 * k, SCREEN.label, 'center', 700); text(g, sub, x, y + r + 48 * k, 12 * k, SCREEN.textDim, 'center'); });
    const y0 = 350 * k, th = h - 48 * k - 14 * k - y0, tw3 = (w - 32 * k - 24 * k) / 3;
    tile(g, 16 * k, y0, tw3, th); text(g, 'GAS STORAGE', 30 * k, y0 + 20 * k, 12 * k, SCREEN.label);
    [['O2 TANK', 85 - (t * 0.002) % 3], ['N2 TANK', 90]].forEach(([n, p], i) => { const y = y0 + 54 * k + i * 62 * k; text(g, n, 30 * k, y, 14 * k, SCREEN.text); text(g, p.toFixed(0) + ' %', 16 * k + tw3 - 14 * k, y, 16 * k, SCREEN.text, 'right'); g.fillStyle = '#1d2328'; g.fillRect(30 * k, y + 16 * k, tw3 - 28 * k, 8 * k); g.fillStyle = SCREEN.rate; g.fillRect(30 * k, y + 16 * k, (tw3 - 28 * k) * p / 100, 8 * k); });
    const x1 = 16 * k + tw3 + 12 * k; tile(g, x1, y0, tw3, th); text(g, 'AIR REVITALIZATION', x1 + 14 * k, y0 + 20 * k, 12 * k, SCREEN.label);
    [['AIRFLOW', (10 + noise(t, 7) * 0.6).toFixed(1) + ' m/min', SCREEN.text], ['CO2 SCRUBBER A', 'ACTIVE', SCREEN.error], ['CO2 SCRUBBER B', 'STANDBY', SCREEN.textDim], ['FANS', '2 / 2 ON', SCREEN.error]].forEach(([a, b, c], i) => { const y = y0 + 52 * k + i * 32 * k; text(g, a, x1 + 14 * k, y, 14 * k, SCREEN.text); text(g, b, x1 + tw3 - 14 * k, y, 14 * k, c, 'right'); });
    const x2 = x1 + tw3 + 12 * k; tile(g, x2, y0, tw3, th); text(g, 'AIRLOCKS', x2 + 14 * k, y0 + 20 * k, 12 * k, SCREEN.label);
    [['AIRLOCK 01', '101.2 kPa', 'EQUALIZED'], ['AIRLOCK 02', '101.3 kPa', 'EQUALIZED']].forEach(([a, b, c], i) => { const y = y0 + 56 * k + i * 62 * k; text(g, a, x2 + 14 * k, y, 14 * k, SCREEN.text); text(g, b, x2 + tw3 - 14 * k, y, 14 * k, SCREEN.text, 'right'); text(g, c, x2 + 14 * k, y + 22 * k, 12 * k, SCREEN.error); });
  }

  // ---------- SYSTEMS (A throughout: engine layout, bus voltage, loads and links are not public for HLS)
  function systems(sf, t) {
    const k = frame(sf, 'SYSTEMS', t, ['PROP', 'POWER', 'COMMS', 'THERMAL'], 0), { g, w, h } = sf;
    tile(g, 16 * k, 56 * k, 360 * k, 330 * k); text(g, 'ENGINES', 30 * k, 76 * k, 12 * k, SCREEN.label);
    const ecx = 196 * k, ecy = 228 * k; for (let i = 0; i < 6; i++) { const inner = i < 3, a = i * TAU / 3 + (inner ? -Math.PI / 2 : Math.PI / 2), rad = (inner ? 46 : 108) * k, x = ecx + Math.cos(a) * rad, y = ecy + Math.sin(a) * rad, r = (inner ? 30 : 40) * k; g.fillStyle = '#1d2328'; g.strokeStyle = SCREEN.border; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke(); text(g, String(i + 1), x, y - 6 * k, 15 * k, SCREEN.text, 'center', 700); text(g, 'OFF', x, y + 12 * k, 10 * k, SCREEN.textDim, 'center'); }
    text(g, 'SAFED · SURFACE CONFIG', ecx, 366 * k, 12 * k, SCREEN.error, 'center');
    const x1 = 388 * k, cw = w - x1 - 16 * k; tile(g, x1, 56 * k, cw, 160 * k); text(g, 'PROPELLANT', x1 + 14 * k, 76 * k, 12 * k, SCREEN.label);
    [['LOX', 30, (3.1 + noise(t, 11) * 0.05).toFixed(2) + ' bar'], ['CH4', 31, (2.8 + noise(t, 12) * 0.05).toFixed(2) + ' bar']].forEach(([n, p, u], i) => { const y = (108 + i * 50) * k; text(g, n, x1 + 14 * k, y, 15 * k, SCREEN.text, 'left', 700); text(g, p + ' %', x1 + 130 * k, y, 15 * k, SCREEN.text, 'right'); g.fillStyle = '#1d2328'; g.fillRect(x1 + 146 * k, y - 6 * k, cw - 290 * k, 12 * k); g.fillStyle = SCREEN.rate; g.fillRect(x1 + 146 * k, y - 6 * k, (cw - 290 * k) * p / 100, 12 * k); text(g, 'ULLAGE ' + u, x1 + cw - 14 * k, y, 13 * k, SCREEN.textDim, 'right'); });
    tile(g, x1, 228 * k, cw, 158 * k); text(g, 'POWER', x1 + 14 * k, 248 * k, 12 * k, SCREEN.label);
    const bus = 120 + noise(t, 13) * 0.4, soc = 92 - (t * 0.003) % 2; ring(g, x1 + 76 * k, 322 * k, 44 * k, soc / 100, SCREEN.rate, 8 * k); text(g, soc.toFixed(0) + '%', x1 + 76 * k, 322 * k, 20 * k, SCREEN.text, 'center', 300);
    [['MAIN BUS', bus.toFixed(1) + ' V DC'], ['LOAD', (4.2 + noise(t, 14) * 0.2).toFixed(1) + ' kW'], ['SOLAR ARRAY', (5.6 + noise(t, 15) * 0.3).toFixed(1) + ' kW']].forEach(([a, b], i) => { const y = (284 + i * 32) * k; text(g, a, x1 + 150 * k, y, 14 * k, SCREEN.textDim); text(g, b, x1 + cw - 14 * k, y, 15 * k, SCREEN.text, 'right'); }); text(g, 'BATT SOC', x1 + 76 * k, 378 * k - 4 * k, 10 * k, SCREEN.label, 'center');
    const y2 = 398 * k, th = h - 48 * k - 14 * k - y2; tile(g, 16 * k, y2, w - 32 * k, th); text(g, 'COMM LINKS', 30 * k, y2 + 20 * k, 12 * k, SCREEN.label);
    [['S-BAND · DTE', 'LOCK', SCREEN.error], ['KA-BAND · HIGH RATE', 'LOCK', SCREEN.error], ['ORION CROSSLINK', 'NO SIGNAL', SCREEN.stale], ['SURFACE EVA UHF', 'STANDBY', SCREEN.textDim]].forEach(([a, b, c], i) => { const x = 30 * k + (i % 2) * (w - 60 * k) / 2, y = y2 + 52 * k + Math.floor(i / 2) * 34 * k; g.fillStyle = c; g.beginPath(); g.arc(x + 6 * k, y, 5 * k, 0, TAU); g.fill(); text(g, a, x + 22 * k, y, 14 * k, SCREEN.text); text(g, b, x + (w - 60 * k) / 2 - 30 * k, y, 14 * k, c === SCREEN.textDim ? SCREEN.label : c, 'right'); });
  }

  // ---------- AMBIENT wall strip (I: two cyan ring gauges and small white icons in the SpaceX render)
  function strip(sf, t) {
    const { g, w, h } = sf; g.fillStyle = '#05080a'; g.fillRect(0, 0, w, h);
    for (let rep = 0; rep < 3; rep++) { const x0 = rep * w / 3 + 60; const temp = 22 + noise(t, 4) * 0.4, press = 101.3 + noise(t, 1) * 0.25;
      ring(g, x0 + 40, h / 2, 34, (temp - 10) / 25, SCREEN.rate, 6); text(g, temp.toFixed(0) + '°', x0 + 40, h / 2 + 1, 24, SCREEN.text, 'center', 300);
      ring(g, x0 + 150, h / 2, 34, press / 110, SCREEN.rate, 6); text(g, press.toFixed(0), x0 + 150, h / 2 + 1, 22, SCREEN.text, 'center', 300);
      for (let i = 0; i < 8; i++) { const x = x0 + 250 + i * 46, y = h / 2; g.strokeStyle = i === 2 ? SCREEN.rate : '#e8eef0'; g.lineWidth = 2.5; g.beginPath(); if (i % 4 === 0) { g.arc(x, y, 11, 0, TAU); } else if (i % 4 === 1) { g.rect(x - 10, y - 8, 20, 16); } else if (i % 4 === 2) { g.moveTo(x - 11, y + 8); g.lineTo(x, y - 10); g.lineTo(x + 11, y + 8); g.closePath(); } else { g.moveTo(x - 11, y); g.lineTo(x + 11, y); g.moveTo(x, y - 11); g.lineTo(x, y + 11); } g.stroke(); } }
  }

  // ---------- scheduler: one page per tick, so the per-frame cost stays small
  const CYCLE = 48; let phaseT = 0, mode = 0, tick = 0, acc = 0, time = 0;
  const jobs = [
    () => { (mode === 0 ? docking : landing)(S.center, phaseT, CYCLE); S.center.t.needsUpdate = true; },
    () => { nav(S.left, time); S.left.t.needsUpdate = true; },
    () => { (mode === 0 ? docking : landing)(S.center, phaseT, CYCLE); S.center.t.needsUpdate = true; },
    () => { eclss(S.right, time); S.right.t.needsUpdate = true; },
    () => { (mode === 0 ? docking : landing)(S.center, phaseT, CYCLE); S.center.t.needsUpdate = true; },
    () => { systems(S.systems, time); S.systems.t.needsUpdate = true; },
    () => { strip(S.strip, time); S.strip.t.needsUpdate = true; },
  ];
  function drawAll() { docking(S.center, phaseT, CYCLE); nav(S.left, time); eclss(S.right, time); systems(S.systems, time); strip(S.strip, time); for (const k in S) S[k].t.needsUpdate = true; }
  function update(dt) { time += dt; phaseT += dt; if (phaseT > CYCLE) { phaseT = 0; mode = 1 - mode; } acc += dt; if (acc < 0.06) return; acc = 0; jobs[tick++ % jobs.length](); }
  drawAll();
  // redraw once the webfont is available (canvas text silently falls back otherwise)
  document.fonts?.load(`400 18px Lato`).then(drawAll).catch(() => {});
  S.strip.t.wrapS = THREE.RepeatWrapping;
  return { textures: { center: S.center.t, nav: S.left.t, eclss: S.right.t, systems: S.systems.t, strip: S.strip.t }, update, drawAll };
}
