# Dragon's Docking HUD Anchors HLS Screens

The only pixel-exact public evidence of the SpaceX crew interface is the official ISS docking simulator, so the HLS cabin textures should copy its docking page literally and treat every other page as a labelled design assumption. The simulator's source gives a complete, verified specification: a 650 px square ring HUD with ROLL at the top, PITCH on the right, YAW at the bottom and an XYZ block on the left, drawn in Lato with neon green `#2aff00` for errors, cyan `#24d2fd` for rates, and orange then red as rates grow ([CSS](https://iss-sim.spacex.com/css/layout.min.css), [JS](https://iss-sim.spacex.com/js/threed.min.js)). SpaceX calls this "the actual interface" used to pilot Dragon, but its own engineers said the simulator does not run the flight code, so it is a faithful approximation of layout and control logic, not a dump of the flight graphics ([simulator](https://iss-sim.spacex.com/), [Hackaday](https://hackaday.com/2020/06/08/displaying-html-interfaces-and-managing-network-nodes-in-space)). The real Dragon console is three touchscreens over a band of physical backup buttons, rendered with HTML, CSS and JavaScript in Chromium; no official page-by-page breakdown, font or colour table for the flight screens is public ([InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)). Starship HLS follows the same pattern: SpaceX's cabin render and NASA's 2023 prototype photos both show three landscape screens in front of two centre seats, dark UI with cyan ring gauges, and physical buttons below ([SpaceX](https://www.spacex.com/humanspaceflight/moon), [Naked Science](https://naked-science.ru/article/cosmonautics/starship-hls-ui)). For everything the screens must show besides docking, NASA-STD-3001 supplies defensible content: it requires real-time pressure, humidity, temperature, ppO2 and ppCO2 on the crew display and gives numeric limits for each ([NASA TB-003](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-003-habitable-atmosphere.pdf)). The practical result is a three-tier reference: a verified docking page, a standards-backed environment page, and clearly marked prop pages for landing, propulsion, power and comms.

## The simulator's source is a complete spec for one page

The docking simulator is plain HTML, CSS and SVG layered over a full-screen Three.js canvas, which means its layout, colours and number formats can be read directly rather than estimated from screenshots ([HTML](https://iss-sim.spacex.com/)). Everything in this section is **verified from source** unless marked otherwise. The raster artwork (`hud-ring.png`, `hud-ring-inner.png`, `target-iss.png`, `navball.png`) was not inspected, so ring tick marks, the diamond's exact drawing and the navball markings remain unverified.

### A 650 px ring carries four cardinal readouts

The HUD is a **650×650 px box centred on screen** over a 1300 px dark vignette. ROLL sits at the top and YAW at the bottom as horizontal labels; PITCH on the right and XYZ on the left are written vertically, one letter per line. RANGE sits at 70% height on the left inside the ring and RATE mirrors it on the right ([CSS](https://iss-sim.spacex.com/css/layout.min.css)). Three "worm" arcs on a radius of 295 px, with a **10 px stroke**, grow from the top, right and bottom cardinal points in the direction of the roll, pitch and yaw rates; each is clamped to ±6.65% of the circumference and collapses to a 3% stub at zero rate ([JS](https://iss-sim.spacex.com/js/threed.min.js)). A green diamond target tracks the ISS docking port in 3D, and a 200 px navball sits in the top-right corner ([HTML](https://iss-sim.spacex.com/)). The translation button cross sits 180 px from the bottom-left corner and the rotation cross 180 px from the bottom-right, each with a coarse/fine precision toggle at its centre ([CSS](https://iss-sim.spacex.com/css/layout.min.css)).

| Element | Position in the 650 px box | Text spec | Format and example |
|---|---|---|---|
| ROLL label / value / rate | top 20 px / top 50 px, centred | label 10 px `#cccccc`; value 18 px `#2aff00`; rate 12 px `#24d2fd` | `15.0°` then `0.3 °/s` |
| PITCH label / value / rate | right 25 px (vertical letters) / right 40 px, mid-height | same | `-20.0°` then `0.0 °/s` |
| YAW label / value / rate | bottom 20 px / bottom 50 px, centred | same | `-10.0°` then `0.0 °/s` |
| XYZ label / three rows | left 25 px (vertical letters) / left 50 px, left-aligned | rows 12 px on 18 px line, `#2aff00` | `200.0 m`, `12.0 m`, `30.0 m` |
| RANGE | top 70%, left 15% | label 10 px `#cccccc`; value `#2aff00` | `200.0 m` |
| RATE | top 70%, right 15% | label 10 px `#cccccc`; value 12 px `#24d2fd` | `-0.150 m/s` |

Sources for the table: [CSS](https://iss-sim.spacex.com/css/layout.min.css) for positions, sizes and colours; [JS](https://iss-sim.spacex.com/js/threed.min.js) for formats. The opening attitude (roll +15°, pitch −20°, yaw −10°) and the lateral offsets (12 m, 30 m) are in the source; the **~200 m starting range is inferred** from the camera start and docking-point coordinates, not observed.

### Number formats and colour thresholds are exact

Attitude errors print with one decimal and a degree sign with no space (`-20.0°`); attitude rates print with one decimal and a space before the unit (`0.3 °/s`); distances print with one decimal and ` m`; the closing rate prints with **three decimals** and ` m/s` ([JS](https://iss-sim.spacex.com/js/threed.min.js)). The XYZ rows carry no letter prefix; the letters come only from the vertical side label. All readouts carry a 10 px black text shadow and no glow, and the CSS sets no letter-spacing and no backdrop blur anywhere ([CSS](https://iss-sim.spacex.com/css/layout.min.css)).

Colour encodes meaning, not decoration. **Green numbers are errors to drive to zero and blue numbers are rates**, a reading the press confirmed from the simulator's own instructions ([Space.com](https://www.space.com/spacex-crew-dragon-docking-simulator-online.html)). A rotation rate turns orange at **0.5 °/s** and red at **0.7 °/s**, and the matching worm arc recolours with it. Docking succeeds when range is under 0.2, every attitude error is at most **0.2°**, and per-axis speed is under 0.004 units per frame, which the on-page copy rounds to keeping RATE within 0.2 m/s inside 5 m ([JS](https://iss-sim.spacex.com/js/threed.min.js), [HTML](https://iss-sim.spacex.com/)). The 0.004 units/frame figure works out to roughly 0.24 m/s at 60 fps; that conversion is an inference.

### One font and a sixteen-colour palette

The simulator loads a single typeface, **Lato at weights 300, 400 and 700**, with body text at 12/20 px in `#818991` on black. Numbers are proportional, not monospaced ([HTML](https://iss-sim.spacex.com/), [CSS](https://iss-sim.spacex.com/css/layout.min.css)).

| Hex | Role in the simulator |
|---|---|
| `#000000` | Background, text shadow |
| `#2aff00` | Errors, distances, RANGE value |
| `#24d2fd` | Rates, worm arcs, feedback arcs and chevrons, approach-corridor rings, active setting |
| `#00d0ff` | Precision dots and triangles (fine mode) |
| `#00ccff` | Links, SUCCESS heading |
| `#ffa100` | LARGE (coarse) precision state |
| `#ffa500` (`orange`) | Rate caution |
| `#ff0000` (`red`) | Rate warning, FAIL heading |
| `#cccccc` | HUD labels |
| `#818991` | Body and status text |
| `#151c23` | Button and icon fill |
| `#455253` | 2 px borders on buttons and icons |
| `#232b33` | Glyph on a pressed button |
| `#5d707c` → `#546572` → `#29323a` → `#1d2328` | Radial gradient of every control button |
| `#232323` | Preloader track |
| `rgba(0,0,0,0.8)` | Message panels, radius 8 px |

All values come from the stylesheet and inline SVG ([CSS](https://iss-sim.spacex.com/css/layout.min.css), [HTML](https://iss-sim.spacex.com/)). Line work is thin: 2 px for borders, feedback arcs and chevrons, 10 px for the worms. Buttons are lens-shaped (pitch, yaw) or trapezoidal (translate) with white glyphs, and they invert to a white fill with a dark glyph when pressed. The approach corridor is three hexagonal rings in `#24d2fd` at 15%, 20% and 25% opacity ([JS](https://iss-sim.spacex.com/js/threed.min.js)).

## The real Dragon console is three screens and a button strip

Outside the docking page, public knowledge of the flight displays is about hardware and behaviour, not pixels. Crew Dragon has **three touchscreens on one console in front of the commander and pilot**, and 2018 coverage described two rows of manual backup buttons below them, 38 in total ([Slashdot summary of Ars Technica](https://science.slashdot.org/story/18/08/15/0455239/spacex-reveals-the-controls-of-its-dragon-spacecraft-for-the-first-time)). SpaceX engineer Wendy Shimata explained the buttons: they let the crew start critical actions, such as responding to a cabin fire, if the displays fail ([InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)). A handle labelled "Eject" sits at the centre of the console and triggers the launch escape system when twisted and pulled ([Tesmanian](https://www.tesmanian.com/blogs/tesmanian-blog/an-inside-look-at-how-spacex-is-training-nasa-astronauts-to-fly-aboard-the-crew-dragon-spacecraft)). The 38-button count dates from 2018 and was not re-confirmed for later vehicles, and screen diagonal, resolution and aspect ratio have no official figure.

What the screens show is confirmed only in broad strokes. SpaceX said the displays provide real-time information on Dragon's position, possible destinations and the onboard environment, with orbital tracking, switchable Earth views and a manual attitude-control view in which a single tap fires thrusters ([Tesmanian](https://www.tesmanian.com/blogs/tesmanian-blog/an-inside-look-at-how-spacex-is-training-nasa-astronauts-to-fly-aboard-the-crew-dragon-spacecraft)). Doug Hurley noted that controls and readouts share one place and that touch input must be "very deliberate", and Bob Behnken worked with SpaceX on how touches register ([TechCrunch](https://techcrunch.com/?p=1983603)). On Inspiration4 the touchscreen flight controls used arrow keys to steer and to start the deorbit burn ([AOPA](https://aopa.org/news-and-media/all-news/2021/september/21/a-heck-of-a-ride)). A forum post lists crew-selectable contingency responses (Water Deorbit, Deorbit Now, Breakout, Depress Response, Suppress Fire, Fire Response); this is unofficial and should be treated as flavour text ([NASASpaceflight forum](https://forum.nasaspaceflight.com/index.php?topic=46136.560)).

The software stack explains why the screens look like a web app. The displays render HTML, CSS and JavaScript in Chromium, used "as a UI rendering engine only", with Web Components and an in-house reactive library, while fault-tolerant C++ flight software sits outside the display boundary ([InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)). NASA and SpaceX tuned the screens for gloved use, and SpaceX gave all UI buttons a minimum size that works with thick gloved fingers ([Space.com](https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html)). The design consequence is flat vector UI, large touch targets and no skeuomorphic gauges.

One number set for the real vehicle is solid. SpaceX's own ECLSS paper gives Dragon's nominal cabin requirements: **pressure 96.5–102.7 kPa (14.0–14.9 psia), ppO2 19.4–22.7 kPa, ppCO2 at most 4 mmHg, temperature 18.3–26.7 °C and relative humidity 25–75%**, and it writes SI first with imperial in parentheses ([ICES-2020-333](https://web.mit.edu/2.70/Reading%20Materials/SpaceX%20Dragon%20capsule%20ICES-2020-333.pdf)). In a depress contingency the system tries to hold the cabin above 8 psia (55 kPa) ([ICES-2020-333](https://web.mit.edu/2.70/Reading%20Materials/SpaceX%20Dragon%20capsule%20ICES-2020-333.pdf)). The research found no verified Dragon caution-and-warning message format, on-board time format, or field names for power, propulsion and comms pages.

## HLS repeats the three-screen console and adds lunar content

The HLS evidence is thinner than Dragon's but points the same way. The project's local copy of SpaceX's official cabin render (`research/screenshots/spacex-hls-cabin-concept.jpg`) shows **one console of three landscape screens side by side, roughly 16:9 to 16:10**, angled slightly inward in front of the two centre seats, with a row of about six small square buttons under each screen ([SpaceX](https://www.spacex.com/humanspaceflight/moon)). The UI is near-black with cyan and blue ring gauges, small white text lists in left-hand columns and lunar terrain image tiles, with a large grey crater map on the centre screen. A separate wall-mounted glass strip shows two cyan ring gauges and about eight small white icons. These are observations of a render too small to read, so the content is a layout guide, not a label source.

Photos of an early prototype cabin, posted by NASA officials after a May 2023 visit, showed three touchscreen monitors as in Dragon plus three large portrait panels behind them showing lunar surface views. A secondary analysis read the interface as similar but not identical to Dragon's, with an engine status diagram, attitude indicators, the landing site, speed and altitude above the surface ([Naked Science](https://naked-science.ru/article/cosmonautics/starship-hls-ui)). That engine diagram (six Raptors plus four pylon engines) reflects a 2023 configuration and is unconfirmed for the current vehicle, so any engine schematic on a texture is an estimate. NASA's October 2026 update mentions two demonstrations of "Cabin 1" without any display detail, and the project's saved Cabin 1 frames show no screens ([NASA](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/)).

### NASA standards supply the numbers the render cannot

NASA-STD-3001 Volume 2 makes one page non-negotiable: requirement V2 6021 says the system shall display real-time pressure, humidity, temperature, ppO2 and ppCO2 to the crew, and V2 6022 requires alerts when they leave safe limits ([NASA TB-003](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-003-habitable-atmosphere.pdf)). The table below gives each field with its unit, a prop value and thresholds. The "basis" column separates cited limits from assumptions; the HLS cabin atmosphere itself is not public, so the ISS-like 101.3 kPa nominal is an assumption.

| Field label | Unit and format | Nominal prop value | Caution (amber) | Warning (red) | Basis |
|---|---|---|---|---|---|
| `CABIN PRESS` | kPa, 1 decimal (psia in brackets) | 101.3 (14.7) | < 97 or > 103 | < 70 | Limit 34.5–103 kPa cited ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)); thresholds assumed |
| `ppO2` | kPa, 1 decimal (mmHg) | 21.3 (160) | < 19.5 or > 24 | < 16.3 (122 mmHg) | Lower limit 122 mmHg cited ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)); caution band assumed |
| `ppCO2` | mmHg, 1 decimal | 1.5–2.5 | > 3.0 | > 5.0 | 3 mmHg 1-hour limit cited ([NASA TB-004](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-004-carbon-dioxide.pdf)); warning assumed |
| `CABIN TEMP` | °C, 1 decimal | 22.0 | < 18 or > 27 | < 15 or > 30 | 18–27 °C envelope cited ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)); warning assumed |
| `HUMIDITY` | % RH, integer | 45 | < 25 or > 75 | none | 25–75% cited ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)) |
| `AIRFLOW` | m/min, 1 decimal | 10.0 | < 4.6 | 0.0 | 4.57–36.58 m/min cited ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)) |
| `O2 TANK` / `N2 TANK` | %, integer | 85 / 90 | < 25 | < 10 | Assumed |
| `MAIN BUS` | V DC, 1 decimal | 120.0 | ±5% | ±10% | Assumed; HLS bus voltage not public |
| `BATT SOC` | %, integer | 92 | < 40 | < 20 | Assumed |
| `LOX` / `CH4` | % load, integer; ullage in bar | 30 / 31 at landing; 2–4 bar | near reserve | below reserve (`BINGO`) | Assumed; HLS loads not public |
| `ENGINE n` | state word: `READY` / `RUN` / `OFF` / `FAIL` | `RUN` or `OFF` | n/a | `FAIL` | Assumed; engine layout uncertain |
| `ALT AGL` | m, integer | 2000 → 0 | n/a | n/a | Assumed |
| `V/S` | m/s, 1 decimal, signed | −1.0 to −3.0 near touchdown | faster than −3 below 10 m | faster than −5 | Assumed |
| `H/S` | m/s, 1 decimal | < 0.5 at touchdown | > 1 | > 2 | Assumed |
| `RANGE` (to site) | m, integer | 1500 → 0 | n/a | n/a | Assumed |
| `MET` | `DDD:HH:MM:SS` | `006:14:22:07` | none | none | Assumed format |

One conflict matters for the CO2 row: Dragon's own requirement allows up to 4 mmHg while the current NASA standard sets a 3 mmHg one-hour average. Using 3.0 mmHg as the caution line satisfies both ([ICES-2020-333](https://web.mit.edu/2.70/Reading%20Materials/SpaceX%20Dragon%20capsule%20ICES-2020-333.pdf), [NASA TB-004](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-004-carbon-dioxide.pdf)).

The landing page borrows vocabulary from Apollo, the only crewed lunar landing interface with public documentation. In the approach phase the lunar module computer displayed a landing point designator angle so the commander could identify and redesignate the site, and Apollo 17's data cards define a **bingo fuel** call tied to the low-level light or fuel quantity under 2% ([Eyles](https://ibiblio.org/apollo/Documents/Eyles-LgcAstronautInterfacesDuringLandingLuminary1D_text.pdf), [Apollo 17 LM Data Card Book](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a17/a17DataCardBookChngA.pdf)). A phase label sequence of `BRAKING`, `APPROACH`, `TERMINAL DESCENT` and `TOUCHDOWN`, a target reticle over a terrain map, a `TIME TO BINGO` countdown and the 2023 prototype's confirmed quartet of orientation, landing site, speed and altitude form a credible page. No public HLS landing UI exists, so this page is a prop by construction.

### Alert conventions come from NASA, not from Dragon

No source confirms how Dragon or HLS draws an alert, so the convention has to come from NASA's crew-interface requirements. The standard requires distinct visual and audio annunciation for emergency, warning and caution events, prioritised, with the highest-priority alert shown until acknowledged; its indicator-light table assigns **flashing red to emergency and green to a good state**, and it requires a redundant cue such as a label or icon whenever colour carries critical meaning ([Vol 2 §10](https://www.nasa.gov/reference/10-0-crew-interfaces-vol-2)). It also requires a visible indication when data is stale or missing, and a minimum label height of 12 points or 0.4° of visual angle ([Vol 2 §10](https://www.nasa.gov/reference/10-0-crew-interfaces-vol-2)). A NASA requirement surfaced in search calls for a yellow or red up or down arrow after a telemetry value that is outside its thresholds; its exact location in the handbook was not verified ([NASA HIDP](https://www.nasa.gov/sites/default/files/atoms/files/human_integration_design_processes.pdf)).

These rules agree with the simulator, which already uses orange for caution and red for warning on rates. The recommended convention is therefore a persistent banner strip at the top of each screen, text of the form `CAUTION  CO2 HIGH  3.4 mmHg ▲`, amber for caution, red for warning, red flashing at 1–2 Hz for emergency, a `▲` or `▼` after any out-of-limit value, and a grey `STALE` tag on dead data. The banner position, flash rate and wording are design assumptions.

## A build reference for the Three.js textures

This section converts the evidence into decisions. Each choice is tagged in the tables as V (verified from source), I (inferred from sourced evidence) or A (assumption for the prop).

### Four surfaces, six page types

Model the flight deck as three landscape screens with six buttons under each, plus one wall strip; both the render and the 2023 prototype support this ([SpaceX](https://www.spacex.com/humanspaceflight/moon), [Naked Science](https://naked-science.ru/article/cosmonautics/starship-hls-ui)). Assign pages by flight phase so the three screens show different content at once.

| Surface | Page | Content | Confidence |
|---|---|---|---|
| Centre screen | `DOCKING` | Simulator HUD: ring, four cardinal readouts, worms, RANGE/RATE, diamond target, corner button crosses | V for layout, colours, formats; A that HLS reuses it |
| Centre screen | `LANDING` | Terrain map with reticle, `ALT AGL`, `V/S`, `H/S`, `RANGE`, attitude, propellant bar with `BINGO`, phase label | I for the field set (2023 photos); A for layout |
| Left screen | `NAV` | Globe or Moon with orbit line, ground track, destination list, `MET` | I (SpaceX statement on position and destinations); A for layout |
| Right screen | `ECLSS` | Five required parameters as tiles or ring gauges, tank levels, airflow | V that the five fields must be displayed; A for layout |
| Right screen | `SYSTEMS` | Engine status circles, `LOX`/`CH4`, `MAIN BUS`, `BATT SOC`, comm links | A throughout |
| Wall strip | `AMBIENT` | Two cyan ring gauges (temperature, pressure) and about eight white icons | I from the render; A for which values |

### Canvas sizes and layout grid

Use a **1024×640 canvas (16:10)** per console screen and a 1024×128 canvas for the wall strip; double both for close-up first-person views. All of this is assumption, chosen to match the render's aspect ratio and power-of-two friendly widths. On a 1024×640 canvas use a 16 px outer margin, a 12-column grid with 12 px gutters (about 71 px columns), a 40 px top status bar (page title left, alert banner centre, `MET` right), and a 48 px bottom tab bar with tabs at least 96 px wide to respect the gloved-finger minimum SpaceX described ([Space.com](https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html)).

For the docking page, scale every simulator dimension by `s = D / 650`, where `D` is the ring diameter in canvas pixels. At `D = 520` on a 640 px tall canvas, `s = 0.8`: worm stroke 8 px on radius 236 px, error values 14 px, rates and XYZ rows 10 px, labels 8 px, text shadow blur 8 px. Those sizes are too small to read in-world, so render the docking page at 2048×1280 with `D = 1040` (`s = 1.6`): worm stroke 16 px, values 29 px, rates 19 px, labels 16 px. Place the button crosses with their centres `180 × s` px from the bottom corners and the navball in the top-right corner.

### Typography

Use **Lato 400 for values and labels and Lato 700 for headings** on every page. Lato is verified for the simulator only; the flight displays' typeface is not public, and extending Lato to the other pages is an assumption made for consistency. Type labels in uppercase with no letter-spacing, keep numbers proportional as the simulator does, and right-align numeric columns so changing values do not jitter visibly. Load the font before first draw (`document.fonts.load('18px Lato')`), otherwise the canvas falls back silently to a system face.

### Palette tokens

```js
// Screen palette. V = verified in iss-sim.spacex.com source, A = design assumption.
export const SCREEN = {
  bg:         '#000000', // V  page and canvas background
  panel:      '#151c23', // V  button / tile fill
  border:     '#455253', // V  2 px outlines
  label:      '#cccccc', // V  HUD labels
  textDim:    '#818991', // V  body and status text
  text:       '#ffffff', // V  headings, glyphs
  error:      '#2aff00', // V  values to drive to zero; reuse as nominal/ON (A)
  rate:       '#24d2fd', // V  rates, arcs, active elements, ring gauges
  accent:     '#00d0ff', // V  fine-mode markers
  coarse:     '#ffa100', // V  LARGE precision state
  caution:    '#ffa500', // V  rate caution; reuse for all cautions (A)
  warning:    '#ff0000', // V  rate warning; reuse for all warnings (A)
  stale:      '#687581', // A  stale-data text (hex borrowed from the sim's muted grey)
  overlay:    'rgba(0,0,0,0.8)', // V message panels, radius 8
};

// Number formats, verified against the simulator's own toFixed calls.
export const fmt = {
  attErr:  v => v.toFixed(1) + '°',     // -20.0°
  attRate: v => v.toFixed(1) + ' °/s',  // 0.3 °/s
  dist:    v => v.toFixed(1) + ' m',    // 200.0 m
  rngRate: v => v.toFixed(3) + ' m/s',  // -0.150 m/s
};

// Rate colour thresholds for rotation, verified: caution 0.5 °/s, warning 0.7 °/s.
export const rateColor = r =>
  Math.abs(r) >= 0.7 ? SCREEN.warning : Math.abs(r) >= 0.5 ? SCREEN.caution : SCREEN.rate;
```

The simulator palette covers every role the other pages need, so no estimated hex values are required. The research notes also contain remembered approximations of the flight displays' colours (dark blue-grey backgrounds, softer cyan and green); those were never measured against a photo and are deliberately left out.

### Value ranges for animation

Drive the docking page from the simulator's verified starting state and tolerances: attitude errors start at +15.0°, −20.0° and −10.0° and converge to within ±0.2°; lateral offsets start at 12.0 m and 30.0 m; range runs from about 200 m to 0.2 m; RATE stays between about −0.300 and 0.000 m/s, settling near −0.150 m/s on approach; rotation rates step in 0.1 °/s increments ([JS](https://iss-sim.spacex.com/js/threed.min.js)). Drive the environment page with small noise around the nominal column of the fields table, staying inside the caution band unless an alert is being staged. Use 1.62 m/s² for lunar gravity on the landing page, the constant the project already uses.

### Confidence ledger

| Claim | Status |
|---|---|
| Docking HUD geometry, colours, fonts, number formats, rate thresholds | Verified from simulator source |
| Simulator resembles the real manual-flight display | SpaceX's stated claim; the simulator does not run flight code |
| Ring tick marks, diamond and navball artwork | Not inspected; draw a plain ring with gaps at the four cardinal points |
| Three screens plus physical buttons on Dragon | Verified by SpaceX engineers and press; 38-button count is from 2018 |
| Chromium, HTML, CSS, JavaScript rendering | Verified by SpaceX engineers |
| Flight-display fonts, exact colours, page names, field labels | Unknown |
| Three landscape screens, six buttons each, cyan rings on HLS | Observed in the official render and 2023 prototype reports |
| Five environment fields and their limits | Verified NASA requirements; Dragon's own ranges verified from its ECLSS paper |
| Alert colours and flashing red for emergency | NASA standard; application to HLS screens assumed |
| Propulsion, power, comms, landing values and all page layouts beyond docking | Assumptions for a prop |

## Conclusion

The evidence divides cleanly, and the textures should make that division visible in code. One page can be reproduced to the pixel because SpaceX shipped it as a web page; one page has content fixed by a NASA requirement but no public layout; the rest is invention constrained by a consistent visual language. Keeping a `V`/`I`/`A` tag on each page module lets the model's README state exactly which screens are reference-accurate, which matters for a project that already tracks image provenance.

The fastest way to raise confidence is not more reading but looking: inspecting the simulator's four raster assets would close the docking page completely, and comparing the palette against high-resolution Demo-2, Crew-1 and Polaris Dawn cockpit photos would show how far the flight displays' colours and type depart from the simulator. Until then, the simulator's stylesheet is the best available stand-in for the SpaceX look, and because the real displays are themselves web pages in Chromium, drawing them with Canvas 2D and Lato is closer to the original medium than any cockpit texture has a right to be.
