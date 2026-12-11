# SpaceX ISS Docking Simulator (iss-sim.spacex.com, May 2020): HUD and UI reference

Method note: most of this comes from the live page's own source, read as text on 2026-12-11: `index.html`, `css/layout.min.css` and `js/threed.min.js` (the main app bundle; ~63 KB, minified). These are cited as [HTML](https://iss-sim.spacex.com/), [CSS](https://iss-sim.spacex.com/css/layout.min.css) and [JS](https://iss-sim.spacex.com/js/threed.min.js). Image assets (PNG/JPG/GLB) were **not** downloaded, so anything drawn only in raster images (the HUD ring artwork, the target diamond, the navball texture) is described from file names, CSS sizing and press/forum descriptions, and marked as such. "Verified" means seen in source. "Inference" means reasoned from source but not seen rendered.

Stack (verified): Three.js (`three.min.js`, `GLTFLoader`, `CSS2DRenderer`), GSAP 3 with `DrawSVGPlugin` and `ScrambleTextPlugin`, Google Font Lato. The HUD is plain HTML/CSS/SVG layered over a full-screen WebGL canvas. It is not rendered in 3D — [HTML](https://iss-sim.spacex.com/).

---

## 1. Overall layout (panels and positions)

### Takeaway
A 650×650 px square HUD sits centred on the screen over a 1300 px radial "darken" vignette. Attitude errors sit around the ring at the cardinal points: ROLL at the top, PITCH on the right, YAW at the bottom, and the XYZ position block on the left. RANGE and RATE sit at the lower left and lower right inside the ring. The translation cluster is at the bottom left of the screen, the rotation cluster at the bottom right, three round option icons at the top left and a 3D navball at the top right.

### Cited Findings
**Layer stack, back to front (verified, [HTML](https://iss-sim.spacex.com/) + [CSS](https://iss-sim.spacex.com/css/layout.min.css)):**
1. `#interactive`: the full-screen WebGL canvas. Clear colour is black (`setClearColor(0,1)`). The camera is a `PerspectiveCamera(35°, aspect, 0.5, 6e7)` with rotation order `"YXZ"` — [JS](https://iss-sim.spacex.com/js/threed.min.js).
2. `#hud-darken`: an `img/hud-darken.png` 1300×1300 px, centred. Inferred to be a radial dark vignette behind the HUD.
3. `#iss_labels` / `#iss_target`: a 100×100 px `img/target-iss.png`, positioned by `CSS2DObject` at the ISS docking target, so it tracks the port in 3D. This is the "Green Diamond" — [CSS](https://iss-sim.spacex.com/css/layout.min.css), [JS](https://iss-sim.spacex.com/js/threed.min.js), [HTML instructions](https://iss-sim.spacex.com/).
4. `#hud-worms`: a 650×650 SVG of rate "worm" arcs (see section 3).
5. `#hud-tips`: a 300×300 centre area of animated feedback arcs and chevrons.
6. `#hud`: a 650×650 px box, centred with `translate(-50%,-50%)`. It holds `img/hud-ring.png` and `img/hud-ring-inner.png`, both scaled to 100%, plus all the numeric readouts.
7. `#navball`: top 0, right 30 px, a 300×200 box with a 200×200 WebGL canvas, rotated 180°.
8. `#options`: top 30 px, left 30 px, 300 px wide, centred row of icons.
9. `#translation-controls`: `bottom:180px; left:180px` (the cluster centre point). `#rotation-controls`: `bottom:180px; right:180px`.
10. Overlays: `#intro`, `#fail`, `#success` (centred, max-width 500 px), plus full-screen `.modal` for instructions (z-index 5512) and settings (z-index 5510).

**Readout positions inside the 650 px HUD box (verified CSS, desktop):**
| Element | Position | Width / align |
|---|---|---|
| `#roll-label` "ROLL" | top 20 px, centred horizontally | 80 px, centre, 12 px |
| `#roll` (value + rate) | top 50 px, centred | 80 px, centre |
| `#pitch-label` "PITCH" | right 25 px, vertically centred | **10 px wide, letters stacked vertically** (`word-wrap:break-word; line-height:12px`) |
| `#pitch` | right 40 px, vertically centred | 100 px, centre |
| `#yaw-label` "YAW" | bottom 20 px, centred | 80 px, centre |
| `#yaw` | bottom 50 px, centred | 80 px, centre |
| `#pyr-label` (shows "XYZ") | left 25 px, vertically centred | 10 px wide, stacked letters, `line-height:18px` |
| `#pyr` (X/Y/Z distances) | left 50 px, vertically centred | 80 px, **left-aligned** |
| `#range` | top 70%, left 15% | 80 px, centre |
| `#rate` | top 70%, right 15% | 80 px, centre |

All readouts have `text-shadow: 0 0 10px #000` — [CSS](https://iss-sim.spacex.com/css/layout.min.css).

**Control clusters (verified CSS, desktop sizes; positions are offsets from each cluster's centre):**
- Rotation cluster (right): pitch-up (160×96) at −110 px Y, pitch-down at +110 px Y, yaw-left (96×160) at −110 px X, yaw-right at +110 px X. Roll-left / roll-right (85×85) sit at (∓75 px, −200 px), i.e. two small buttons **above** the cross. A circular precision toggle (80 px) is at the centre.
- Translation cluster (left): the same cross geometry (up/down/left/right), with translate-backward (−75, −200) and translate-forward (+75, −200) above it. A **square** precision toggle (72 px, radius 8) is at the centre.
- Each cluster has a 250×250 `img/shadow.png` behind it at 0.5 opacity.
- The instructions say rotation is on the **right** and position/translation on the **left** — [HTML](https://iss-sim.spacex.com/).

**Responsive breakpoints (verified CSS):** at `max-width:1200px` or `max-height:650px` the HUD becomes 450 px, labels 8 px, buttons 120×72 / 72×120 / 64×64, clusters at 125 px from the corners. At `max-width:850px` or `max-height:450px` the HUD becomes 325 px, error values 14 px/16 px, labels 6 px, buttons 80×48, clusters at 80 px. At `max-width:320px` or `max-height:400px` buttons are 64×38 and clusters sit at 70 px — [CSS](https://iss-sim.spacex.com/css/layout.min.css).

### Inferences
- For a cockpit texture, the canonical composition is: a square central reticle with four cardinal readouts, vertical text labels on the left and right edges, and two symmetric button crosses in the lower corners. A 16:9 canvas with the 650 px ring centred, plus clusters at roughly 180 px from the bottom corners, reproduces the desktop proportions.
- Only the left (PYR/XYZ) and right (PITCH) labels are written vertically, one letter per line. ROLL and YAW are horizontal.

### Gaps
- The exact artwork of `hud-ring.png` and `hud-ring-inner.png` (tick marks, notches, stroke weights) is not in the source as vectors and was not downloaded. The only vector clue is the worm clip-path (section 3): a ring with flat notches at 12, 3, 6 and 9 o'clock, which suggests the ring has gaps where the labels sit.

---

## 2. Labels, units, number formats, colours, and docking criteria

### Takeaway
Green (`#2aff00`) shows the "errors" to drive to zero: attitude in degrees with one decimal, XYZ offsets and range in metres with one decimal. Blue (`#24d2fd`) shows rates: `°/s` with one decimal, and RATE in `m/s` with **three** decimals. Rates turn orange, then red, as they grow. Success needs range < 0.2, every attitude error ≤ 0.2°, and every per-axis translational speed under a small threshold.

### Cited Findings
**Exact strings and formats (verified, [JS](https://iss-sim.spacex.com/js/threed.min.js) / [HTML](https://iss-sim.spacex.com/)):**
- Attitude error: `fixedRotation.toFixed(1) + "°"`, written to `#pitch .error`, `#yaw .error`, `#roll .error`. Example: `-20.0°`. The HTML placeholder before the first update is `180.0`.
- Attitude rate: `(0.1*rate).toFixed(1) + " °/s"` (note the space before `°/s`). Example: `0.3 °/s`. It sits on the line below the error value.
- Position block: three rows, `#x-range`, `#y-range`, `#z-range`, each `value.toFixed(1) + " m"`. Example: `200.0 m`. The value strings contain **no "X/Y/Z" prefix**. The letters come from the vertical side label, which the intro animation scrambles to `"XYZ"` (the HTML source says `PYR`). Axis mapping: the X row = camera.z − ISS.z (along the docking axis), the Y row = Δx, the Z row = Δy.
- RANGE: label `RANGE` (10 px, `#ccc`) above a value `distance.toFixed(1) + " m"` in **green** (`#range .rate{color:#2aff00}`).
- RATE: label `RATE` above `smoothRangeRate.toFixed(3) + " m/s"` in blue. Example: `-0.150 m/s`. The value is a smoothed derivative of range, recomputed every 20 frames, scaled by 0.75 × 1000 / Δms.
- The labels ROLL, PITCH, YAW, XYZ, RANGE and RATE are all uppercase Lato.

**Colours of the readouts (verified CSS):**
| Class | Font size | Colour |
|---|---|---|
| `.error` (attitude value) | 18 px | `#2aff00` (green) |
| `.distance` (XYZ rows) | 12 px / 18 px line | `#2aff00` |
| `.rate` (°/s, m/s) | 12 px | `#24d2fd` (cyan-blue), `transition: color 1s` |
| `.rate.caution` | | `orange` (CSS keyword = `#ffa500`) |
| `.rate.warning` | | `red` (`#ff0000`) |
| `.label` | 10 px | `#cccccc` |
| `span.green` (body copy) | bold | `#2aff00` |
| `span.blue` | | `#24d2fd` |
| `.readout` (unused class) | 18 px | `#ffffff` |

**Rate colour thresholds (verified JS):**
- Rotation (per axis): caution when |rate| ≥ 5 internal units (= **0.5 °/s** displayed). Warning when ≥ 7 (= **0.7 °/s**). The same classes recolour the matching worm arc. (`wormRateCaution=5, wormRateWarning=7`.)
- RATE (translation): warning if any axis |velocity| ≥ 0.02 units/frame. Caution if any axis > `toleranceRate` = 0.004. Otherwise normal blue.

**Docking logic (verified, `checkCollision()` in JS):**
- Success when distance to the ISS target < 0.2 (and camera z > −150), AND |pitch|, |yaw|, |roll| ≤ `toleranceRotation` = **0.2°**, AND each axis of the motion vector ≤ `toleranceRate` = **0.004** units/frame.
- Fail messages (exact strings):
  - `"You made contact with the International Space Station."` (raycast hit against the ISS mesh; the ray is 1 unit long, or 0.1 within 0.5 m).
  - `"You are too far away from the International Space Station."` (distance > 500).
  - `"The following errors occurred: <span class='red'>ROTATION, SPEED</span>"` (either or both words) when the docking point is reached out of tolerance.
- The on-page copy says: "Successful docking is achieved when all **green numbers** are below 0.2 and your **RATE** is below -0.2 m/s." It also says to keep "RATE below -0.2 m/s when your range from the ISS is below 5 meters." — [HTML](https://iss-sim.spacex.com/).

**Starting state (verified JS):** the camera is created at z = 50. On BEGIN, or on reset, it animates over 5 s (expo) to position (x 12, y 30, z 50) and rotation pitch −20°, yaw −10°, roll +15°. So the opening readouts are roughly ROLL 15.0°, PITCH −20.0°, YAW −10.0°, Y 12.0 m and Z 30.0 m.

### Inferences
- The docking point is near world z ≈ −150. The success check requires `camera.z > −150`, and a hidden key sequence (section 4) snaps the camera to z = −149.5. With a start at z = 50, the X/RANGE readout therefore starts around **200 m**, which matches the commonly quoted "X 200.0 m". This is inferred and not observed on screen.
- 0.004 units/frame × 60 fps ≈ 0.24 m/s, so the "-0.2 m/s" rule in the copy is a rounded description of the per-axis tolerance. The sign is negative because a closing range gives a negative derivative.
- For procedural textures: use sign-aware `toFixed(1)` strings with a degree sign (no space) for errors, `" °/s"` (with a space) for rates, `" m"` for distances, and `" m/s"` with 3 decimals for RATE.

### Gaps
- The ISS object is created at z = −1000 with scale 0.001 before the GLB loads. The final docking-port world position was not fully traced, so the exact initial X/RANGE value was not verified from source.

---

## 3. Colours (hex), fonts, line weights, iconography, transparency

### Takeaway
There is one font: **Lato** (Google Fonts, weights 300/400/700), with no monospace and no letter-spacing anywhere. The palette is near-black blue-greys for chrome, neon green `#2aff00` for errors, cyan `#24d2fd` / `#00d0ff` / `#00ccff` for rates and accents, orange `#ffa100` for the LARGE precision state, and red for warnings and fail. Line work is thin: 2 px strokes for tips and chevrons, 10 px for the worm arcs in the 650 px space.

### Cited Findings
**Typography (verified):**
- `<link href="https://fonts.googleapis.com/css?family=Lato:300,400,700">`. No `@font-face` for any other family — [HTML](https://iss-sim.spacex.com/).
- Body: `12px/20px Lato, Verdana, Arial, geneva, sans-serif`, weight 400, colour `#818991`, background `#000`.
- `h2` 24/28 bold `#fff`. `h3` 16/20 bold `#fff`. Instruction titles 24/28.
- The CSS sets **no `letter-spacing`** and no `text-transform` on the HUD; the labels are typed in uppercase. `.text-button` is 10/16 bold uppercase — [CSS](https://iss-sim.spacex.com/css/layout.min.css).
- Numbers render in proportional Lato, not tabular or monospace.

**Full palette extracted from the source:**
| Hex | Use | Source |
|---|---|---|
| `#000000` | page and WebGL background, text-shadow | CSS/JS |
| `#2aff00` | errors, distances, range value, "green numbers" | CSS |
| `#24d2fd` | rates, worm arcs, tip arcs and chevrons, preloader arc, active setting value, approach-corridor hex rings (`0x24D2FD` = 2413309 in JS) | CSS/JS |
| `#00d0ff` | precision dots and triangles (small mode) | CSS |
| `#00ccff` (`#0cf`) | links, SUCCESS heading | CSS |
| `#ffa100` | LARGE-mode dots and triangles, "LARGE" status text, LARGE-mode tip arcs and chevrons | CSS |
| `orange` (`#ffa500`) / `red` (`#ff0000`) | caution / warning rates, FAIL heading, error list | CSS |
| `#cccccc` | HUD labels | CSS |
| `#818991` | body text, status text | CSS |
| `#687581` | WebGL-unsupported message | CSS |
| `#999ea2` | intro `<strong>` | CSS |
| `#151c23` | message-button and option-icon fill | CSS |
| `#455253` | 2 px borders on buttons and icons | CSS |
| `#232b33` | pressed-button glyph colour | CSS |
| `#b8babb` | LARGE-mode button tip strip | CSS |
| `#232323` | preloader track | CSS |
| Button gradient stops `#5d707c` → `#546572` (25%) → `#29323a` (75%) → `#1d2328` | radial fill of every control button | HTML (inline SVG) |
| Toggle `#687582` → `#232b33` (outer), `#000000` → `#151c22` (inner) | precision toggles | CSS |
| 3D lights `0xCCFFFF`, `0xFFD491`, `0x659799`, white | scene lights and starfield tints | JS |

**Control buttons (verified inline SVG):**
- Each button is an SVG on a 400×240 / 240×400 / 280×280 viewBox with `path.bg` (radial gradient above), `path.edge` (a linear white-to-black bevel gradient at `opacity .25`), `path.fg` (a white glyph), `path.tip` (an outer rim strip) and, on rotation buttons, `rate1..3` chevron marks (transparent by default).
- Shapes: the pitch and yaw buttons are curved "lens/kidney" shapes. The translate up/down/left/right buttons are trapezoids with rounded corners. Roll and forward/back are rounded quarter shapes.
- Glyphs: curved arc strokes for pitch/yaw, curved arrows for roll, open chevrons for translate. The forward glyph is a **"+"** and the backward glyph is a **"−"** (horizontal bar).
- Pressed state (`.active` / `:active`): `.bg` fill turns `#fff` and `.fg` turns `#232b33`, an inverted look with no transition.
- Hidden/intro state: the buttons are flipped 90° in 3D (`rotateX/rotateY(90deg)`, `translateZ(-100px)`) and fade in with `cubic-bezier(.19,1,.22,1)` over 2 s.

**Precision toggles (verified):**
- The default is SMALL (fine). The status text says `LARGE` but is `#000` (invisible) at the centre. In LARGE mode it slides 55 px down and turns `#ffa100`, 10 px.
- Rotation: 4 dots (8 px, `#00d0ff`) on a 210 px frame at ±38 px, rotated −45°. In LARGE mode they spread to ±70 px, turn `#ffa100` and rotate to 0°.
- Translation: 4 corner triangles (8 px CSS-border triangles, `#00d0ff`) at ±35 px, rotated 45°. In LARGE mode they go to ±68 px, turn orange and rotate to 0°.
- Toggle body: rotation is a circle, 80 px. Translation is a rounded square, 72 px, radius 8. Both have a 20%-size white centre square (radius 2) that grows to 35% when pressed.
- Effect: rotation pulse 0.5° becomes 1.0° per press. Translation impulse 0.001 becomes 0.005 per press — [JS](https://iss-sim.spacex.com/js/threed.min.js).

**Rate "worms" (verified HTML/CSS/JS):**
- Three SVG circles r = 295 in a 650 viewBox, stroke `#24d2fd`, **stroke-width 10**. They are clipped by a ring-shaped clip path (outer radius about 297, inner about 282) with notches at the four cardinal points.
- Roll is drawn at the top, pitch on the right and yaw at the bottom (start rotations 90°, 180°, −90°).
- Each arc grows from its cardinal point in the direction of the rate. Its length is clamped to ±6.65 % of the circumference, and it collapses to a 3 % stub (48.5 %–51.5 %) at zero rate.
- Colour turns orange or red with the caution/warning thresholds above.

**Centre feedback tips (verified):**
- On each rotation press, a 300 px circle (r 145, stroke `#24d2fd` 2 px, showing only 60–90 % of the circle) spins and fades out.
- Translation presses fire three chevrons (40×70 px, `M35,5 L4,35 l31,30`, 2 px stroke) that fly outward and shrink. Forward/backward presses use chevrons tilted in perspective (`rotateX(65deg)`) at the four diagonals to suggest depth.
- Everything turns `#ffa100` in LARGE mode.

**Other chrome (verified):**
- Option icons: 30 px circles, `#151c23` fill, 2 px `#455253` border, white 18 px bold "?" or a 20 px SVG icon (reset, settings).
- Message buttons: 150 px wide, 15 px padding, `#151c23` fill, 2 px `#455253` border, radius 5, white text ("BEGIN", "PLAY AGAIN").
- Fail/success panels: `rgba(0,0,0,.8)`, radius 8, 10 px padding. There is **no backdrop blur** anywhere in the CSS.
- Preloader: a 50 px ring (track `#232323` 2 px, progress `#24d2fd` 3 px drawn with DrawSVG), with the percentage in 10 px white in the middle.
- Intro: a line-drawn SPACEX logo SVG (`stroke:#fff; stroke-width:.5`) that animates from black to white and then fills.

**HUD motion language (verified JS):**
- The outer ring rotates in from 180° and the inner ring from −180° over 1.5 s with expo-out.
- Labels appear via ScrambleText using the characters `0123456789!@#$%^&*()`.
- Values fade in with a 0.1 s stagger.

**3D scene overlays (verified JS):**
- The approach corridor is three hexagonal torus rings (`TorusGeometry(10,0.3,5,6)`, colour `#24d2fd`, opacities 0.15 / 0.2 / 0.25) at 20 / 40 / 80 units in front of the port, scaled 1× / 2× / 4×.
- The navball is a textured sphere (`img/navball.png`) in its own 200×200 canvas, counter-rotated by the camera quaternion. An attitude indicator also appears in forum screenshots ([Physics Forums](https://www.physicsforums.com/threads/spacex-dragon-docking-simulator.988984/post-6340980)).

### Inferences
- The look is "dark glass + neon numerals". Opaque black panels at 80 % alpha, thin 2 px outlines and saturated green and cyan text are enough to evoke it. The HUD has no glow apart from the 10 px black text-shadow, so any bloom is a stylistic addition.
- For a Three.js CanvasTexture: draw Lato 400 at the sizes above (scaled to texture resolution), apply `shadowBlur=10, shadowColor='#000'` on the text, and use `lineWidth = 10/650 × ring diameter` for the worm arcs.

### Gaps
- Bitmap-only elements are not described from pixels: the ring tick marks, the target diamond and the navball markings.
- Forum users say the target is a green diamond that can disappear near the port, after which you align on a "black cross" ([Physics Forums](https://www.physicsforums.com/threads/spacex-dragon-docking-simulator.988984/post-6340980)). The exact reticle drawing (crosshair arms, centre mark) is not available as vectors in the source.

---

## 4. Settings, easter eggs, camera and controls

### Takeaway
Settings has two toggles: GRAVITY (ON/OFF) and EARTH (OBLATE SPHEROID / FLAT). Typing "EARTH" or "FLATEARTH" also flips the flat Earth. A Tesla Roadster appears when you yaw the craft around. A digit sequence snaps you almost to the docked position. The view is first-person from the capsule, with a 35° FOV.

### Cited Findings
- **Settings modal (verified HTML/JS):** a full-screen black modal showing `GRAVITY:` / `ON` and `EARTH:` / `OBLATE SPHEROID`. The label is 10/18 px and the value is 12/18 px bold, coloured `#24d2fd` when active. Toggling EARTH swaps `earthObject` for `flatEarthObject` and the text to `FLAT`. Gravity ON subtracts a small constant from camera y every frame — [JS](https://iss-sim.spacex.com/js/threed.min.js). A forum user independently reported the flat Earth option in settings ([Physics Forums](https://www.physicsforums.com/threads/spacex-dragon-docking-simulator.988984/post-6340980)).
- **Typed easter eggs (verified JS; key codes decoded by me):**
  - The keydown buffer prepends key codes. `"7284826569"` reads as typing **E-A-R-T-H**, and `"728482656984657670"` as **F-L-A-T-E-A-R-T-H**. Both call `toggleEarthShape()`.
  - `"50495353"` decodes to typing **5, 5, 1, 2**. It zeroes all motion and tweens the camera to (0, 0, −149.5) with zero rotation over 5 s, i.e. almost docked.
- **Tesla Roadster (verified JS):**
  - `tesla.glb` loads at (12, 42, 80), rotated 90°, with its own white point light. It is shown only when |yaw| > 2.5 rad (about 143°), i.e. when you turn around.
  - It is in the hit-test array, so touching it counts as ISS contact. A forum user reported flying into it gave a "collided with the ISS" message ([Physics Forums](https://www.physicsforums.com/threads/spacex-dragon-docking-simulator.988984/post-6340980)). Inverse reported it was spotted on Twitter ([Inverse](https://inverse.com/innovation/spacex-crew-dragon-play-the-simulator)).
- **Keyboard (verified JS):**
  - Translate: W/S = up/down, A/D = left/right, E = forward, Q = backward.
  - Pitch: ↑/↓ or numpad 8/5. Yaw: ←/→ or numpad 4/6. Roll: `,`/`.` or numpad 7/9.
  - A forum user summarised this as "QWE/ASD" on the left and "<>" plus the arrows on the right ([Physics Forums](https://www.physicsforums.com/threads/spacex-dragon-docking-simulator.988984/post-6340980)).
- **Control model (verified JS):**
  - Each rotation press adds 1 rate unit (0.1 °/s displayed) and nudges the target attitude by 0.5° (1° in LARGE mode).
  - Each translation press adds an impulse of 0.001 (0.005 in LARGE mode) along the camera-relative axis.
  - Motion persists (no damping), as an inertial model would.
- **Instructions modal (verified HTML):** 7 pages with the counter `1 / 7`:
  1. DOCKING TIPS
  2. ROTATION CONTROLS
  3. POSITION CONTROLS
  4. PRECISION
  5. REACH YOUR TARGET
  6. HEADS UP DISPLAY
  7. SLOW DOWN
- **End states (verified HTML/CSS/JS):**
  - FAIL panel: heading `FAIL` in red, the reason text, then the criteria paragraph and `PLAY AGAIN`.
  - SUCCESS panel: heading `SUCCESS` in `#00ccff`, a message linking SpaceX and NASA on Twitter and the "actual interface" video, then `PLAY AGAIN`.
  - On game end, the HUD rings spin out (outer to 180°), the labels scramble to blank and the control clusters flip away.

### Inferences
- The JS scrambles `#fail h3` to "GAME OVER" and `#success h3` to "SUCCESS", but the HTML headings are `h2`. The scramble probably never runs on visible text, so the user most likely sees the static "FAIL" / "SUCCESS" headings.
- `.tip{display:none}` is declared, which would hide the LARGE-mode rim highlight (`#b8babb`) on buttons. Whether the rim ever shows is uncertain.

### Gaps
- Forum users also mention flyable ISS modules containing cargo containers ([Physics Forums](https://www.physicsforums.com/threads/spacex-dragon-docking-simulator.988984/post-6340980)). This was not traced in the source.

---

## 5. Relationship to the real Crew Dragon interface

### Takeaway
SpaceX's own page copy calls it "the actual interface used by NASA Astronauts to manually pilot" Dragon 2 and links a SpaceX video of the real display. Press repeated the claim without verifying it. The real cockpit uses three large touchscreens plus physical backup buttons, and the touch-flying interface was built for manual flying near the ISS.

### Cited Findings
- The page meta description and intro text call it a simulator that "will familiarize you with the controls of the actual interface used by NASA Astronauts to manually pilot the SpaceX Dragon 2". The words "actual interface" link to YouTube `watch?v=MdJDBHzJF8E` — [HTML](https://iss-sim.spacex.com/).
- TechCrunch (2020-05-12) relays SpaceX's "actual interface" and "actual UI" claims. It describes a central targeting reticle with simple visual feedback, directional arrows on either side and a large/small toggle. The goal is to get all reticle figures green, and it calls the UI "surprisingly simple" — [TechCrunch](https://techcrunch.com/2020/05/12/spacex-simulator-shows-you-what-its-actually-like-to-dock-crew-dragon-with-the-space-station/).
- Press summaries say the real Crew Dragon centre console is three large touchscreens, with two rows of physical backup buttons (38 total). Behnken said the touchscreen flying interface was developed specifically for manual flying near the station. Hurley and Behnken flew a manual test after orbit insertion and another "near-field" test near the ISS on Demo-2 (30–31 May 2020). These points come from search-result summaries of [Space.com](https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html), [Spaceflight Now](https://spaceflightnow.com/2020/05/30/dragon-astronauts-name-their-spacecraft-endeavour-complete-first-manual-flight-test/) and [TechCrunch](https://techcrunch.com/2020/05/30/nasa-astronauts-successfully-pilot-spacexs-crew-dragon-spacecraft-manually-for-the-first-time); the full articles were not read.
- Space.com coverage of the simulator itself is at [space.com](https://www.space.com/spacex-crew-dragon-docking-simulator-online.html) (it returned 403 to automated fetch, so it was not read).

### Inferences
- The simulator is a web restyling of the real manual-flight display's *layout and control logic*: ring reticle, cardinal attitude errors, XYZ/range/rate, and translation and rotation crosses with a coarse/fine toggle. The exact flight-software graphics and fonts are not public. A cockpit model should treat the simulator's palette and Lato typography as "the public SpaceX look", not as verified flight-display specifications.

### Gaps
- I found no designer portfolio (Behance or similar) or SpaceX statement describing design decisions or credits for the simulator.
- The real Dragon display's colours and fonts could not be verified from primary sources.
- The NASA blog post on Crew Dragon displays (2020-05-12) now redirects to nasa.gov/blogs and could not be read.
