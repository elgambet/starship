# Crew Dragon flight displays (touchscreens): reference for procedural cockpit screens

Scope: SpaceX Crew Dragon, 2019 to 2026. Each item is tagged **[VERIFIED]** (official SpaceX/NASA statement or SpaceX engineers), **[PRESS]** (reputable secondary reporting), **[FAN/FORUM]** (unofficial) or **[ESTIMATE]** (my inference from general knowledge of public imagery, not sourced here). The research budget ran out before I could open a primary page-by-page breakdown of the screens. Page layouts below are the least reliable part of these notes.

## 1. Number, size and arrangement of displays; physical controls

### Takeaway
Crew Dragon has three large touchscreens on a single console in front of the two centre seats (commander and pilot). Below them is a band of physical backup buttons, reported as two rows totalling 38. A mechanical abort handle labelled "EJECT" sits at the centre of the console and is twisted and pulled to fire the abort. The screens show different controls depending on the flight phase. The physical buttons cover critical functions such as cabin fire response and deorbit.

### Cited Findings
- Crew Dragon has a three-screen control panel above the two centre seats, occupied by the commander and pilot. Cargo Dragon has no control panel. **[PRESS, uncited in article]** — [Wikipedia: SpaceX Dragon 2](https://en.wikipedia.org/wiki/SpaceX_Dragon_2)
- "The touch screens selectively display the necessary controls during flight and are the primary interface astronauts have with the vehicle. Below are two rows of manual buttons, 38 in total, that provide back-up control of the spacecraft." This is the Slashdot summary of Ars Technica's August 2018 first look; I could not fetch the Ars article itself. **[PRESS]** — [Slashdot summary of Ars Technica 2018](https://science.slashdot.org/story/18/08/15/0455239/spacex-reveals-the-controls-of-its-dragon-spacecraft-for-the-first-time)
- Like the Tesla Model 3, controls that were traditionally buttons, knobs and dials have been moved into one of three touchscreens. The Shuttle had more than 1,000 controls; Dragon has a small row of the most important ones under the screens. **[PRESS]** — [The Drive](https://www.thedrive.com/news/22887/the-spacex-dragon-capsule-has-controls-like-a-tesla)
- SpaceX engineer Wendy Shimata (2020 AMA): hardware buttons stay below the displays so the crew can start critical actions, such as responding to a cabin fire, if the displays fail. **[VERIFIED, SpaceX engineer via InfoQ]** — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)
- Three touchscreen computers respond to SpaceX spacesuit gloves. There are only a few physical buttons, mostly for emergencies, including one for putting out a fire. A handle labelled "Eject" sits at the centre of the console; twisting and pulling it triggers the launch escape system (eight SuperDracos). Dragon can also abort automatically, so the handle is a manual backup. The simulator uses the same hardware, buttons and touchscreens as the flight vehicle. **[PRESS, Tesmanian]** — [Tesmanian](https://www.tesmanian.com/blogs/tesmanian-blog/an-inside-look-at-how-spacex-is-training-nasa-astronauts-to-fly-aboard-the-crew-dragon-spacecraft)
- A 2020 press piece reported buttons labelled "deorbit now" and "cabin fire", while noting it was not entirely clear what they do. A NASASpaceflight forum post lists crew-selectable emergency or contingency options: Water Deorbit, Deorbit Now, Breakout, Depress Response, Suppress Fire, Fire Response. Forum posters disagree on whether the abort handle is at the bottom edge or the middle of the panel. One poster says the buttons have a seam and an internal light, like car hazard-light buttons. **[FAN/FORUM]** — [NSF Dragon 2 thread 3](https://forum.nasaspaceflight.com/index.php?topic=46136.560); [Hacker News discussion](https://news.ycombinator.com/item?id=23404310)
- NASA says Crew Dragon's system includes touchscreens and physical manual controls, with robust fault tolerance. **[VERIFIED, NASA]** — [NASA Commercial Crew blog, 12 May 2020 (now redirects)](https://blogs.nasa.gov/commercialcrew/2020/05/12/crew-dragon-displays-and-crew-spacesuits-ready-for-mission-to-space-station)
- NASA image caption (SpaceX photo, 2015): "The interior of a SpaceX Crew Dragon shows a display for instruments and readings for flight crew." **[VERIFIED]** — [NASA image article](https://www.nasa.gov/image-article/crew-dragon-instrument-panel)

### Inferences
- For modelling: one wide console holding three equal landscape screens side by side, with a strip of square, lit pushbuttons below in roughly two rows (about 19 per row if there are 38). The EJECT T-handle sits centred near the bottom, probably under a guard. **[ESTIMATE on proportions]** The 38-button and two-row figures come from 2018 coverage and may have changed on later vehicles.
- Public photos show the console on a support arm that brings it close to the two centre seats. I could not source whether it folds or pivots. **[ESTIMATE]**

### Gaps
- Exact screen diagonal, resolution and aspect ratio: no official figure found. Fan estimates commonly put each screen at about 17 to 21 inches, but none were confirmed.
- Exact labels for all 38 buttons, and whether they have flip covers: not found in official sources.
- Whether the console mechanically folds down or stows: not confirmed in sources I could reach.

## 2. Pages and screens seen in flight footage

### Takeaway
Official sources confirm three kinds of content: real-time vehicle position and orbital trajectory with "possible destinations", the onboard environment, and a manual-flight or attitude-control docking view. That docking view is the one SpaceX imitated publicly in its ISS docking simulator. Confirmed display elements are an Earth or orbit track view, a docking camera view with a target overlay plus range, rate and attitude-error readouts, tap-based thruster controls, and arrow keys for steering. A detailed per-page breakdown of the flight screens with field names is not publicly documented in any source I could reach.

### Cited Findings
- SpaceX said the displays "will provide real-time information" on Dragon's position, possible destinations, and onboard environment. The screens show orbital flight tracking and can be switched to different views of Earth. A manual control option shows an attitude control view, and a single tap can fire the thrusters for a small direction change. **[PRESS quoting SpaceX]** — [Tesmanian](https://www.tesmanian.com/blogs/tesmanian-blog/an-inside-look-at-how-spacex-is-training-nasa-astronauts-to-fly-aboard-the-crew-dragon-spacecraft)
- Hurley said controls and readouts share one place, and the docking target appears where the crew looks to fly. The design focused on approaching and docking with the ISS (Behnken). Touch input has to be "very deliberate". **[VERIFIED quotes via TechCrunch]** — [TechCrunch, May 2020](https://techcrunch.com/?p=1983603)
- On Demo-2, Hurley and Behnken completed the first manual flight test using the touchscreen controls a few hours after reaching orbit. **[PRESS]** — [Spaceflight Now](https://spaceflightnow.com/2020/05/30/dragon-astronauts-name-their-spacecraft-endeavour-complete-first-manual-flight-test/)
- Inspiration4: the touchscreen flight controls used arrow keys to steer the propulsion system and to start the deorbit burn. Isaacman said the crew trained to fly manually, for example to target and execute the deorbit if communications failed, and that Dragon cannot return unless a burn profile is uploaded. **[PRESS, AOPA]** — [AOPA, Sept 2021](https://aopa.org/news-and-media/all-news/2021/september/21/a-heck-of-a-ride)
- SpaceX's public ISS docking simulator (May 2020) is described as the interface Behnken and Hurley used on Demo-2. Its readouts:
  - green numbers for the corrections still needed, with docking succeeding when all are below 0.2
  - blue numbers for translation and rotation rates
  - closing RATE in the bottom right, to be kept below −0.2 m/s when range is under 5 m
  - roll, pitch and yaw corrected with on-screen buttons
  - a green diamond target over the docking adapter, which must be centred

  **[PRESS describing official SpaceX simulator]** — [Space.com](https://www.space.com/spacex-crew-dragon-docking-simulator-online.html); [simulator](https://iss-sim.spacex.com/)
- Contradiction: Hackaday, citing the SpaceX AMA, says the ISS docking simulator does not run the same code as Crew Dragon. It is therefore a visual or interaction approximation, not the flight software. **[VERIFIED via AMA summary]** — [Hackaday](https://hackaday.com/2020/06/08/displaying-html-interfaces-and-managing-network-nodes-in-space)
- Contingency actions (Water Deorbit, Deorbit Now, Breakout, Depress Response, Suppress Fire, Fire Response) are said to be selected and then executed on the touchscreen. **[FAN/FORUM]** — [NSF forum](https://forum.nasaspaceflight.com/index.php?topic=46136.560)
- Fan recreations, such as a Kerbal Space Program IVA mod, model three screens: a centre FLIGHT telemetry strip and a right-hand NAV page with trajectory, ground track, orbit and a 3D globe. A third-party telemetry site lists MET, altitude, speed, Mach, vertical speed, axial acceleration, downrange and flight-path angle. **[FAN, not real hardware]** — [radiohangar blog / search summary](https://radiohangar.com/blog/posts/the-crew-dragon-flight-deck-what-spacex-s-touchscreen-spacecraft-reveals-about-the-future/); [StarDash Dragon](https://dragon.stardash.live/)
- A non-authoritative blog says the centre display is the main situational-awareness screen, showing orbital trajectory, rendezvous parameters and orientation. It also says touch is reserved for non-time-critical inputs during dynamic phases. **[FAN/BLOG]** — [radiohangar.com](https://radiohangar.com/blog/posts/the-crew-dragon-flight-deck-what-spacex-s-touchscreen-spacecraft-reveals-about-the-future/)

### Real ECLSS numbers usable as typical display values **[VERIFIED, SpaceX ICES paper]**
Source: Silverman, Irby, Agerton (SpaceX), *Development of the Crew Dragon ECLSS*, ICES-2020-333 — [PDF](https://web.mit.edu/2.70/Reading%20Materials/SpaceX%20Dragon%20capsule%20ICES-2020-333.pdf)
- Nominal cabin requirements (CCT-REQ-1130):
  - cabin pressure 96.5 to 102.7 kPa (14.0 to 14.9 psia)
  - ppO2 19.4 to 22.7 kPa (2.82 to 3.30 psia)
  - ppCO2 no more than 4 mmHg
  - temperature 18.3 to 26.7 °C
  - relative humidity 25 to 75 %
- Reentry: cabin air is cooled with cold nitrox, and the cargo inlet air limit is 29.4 °C. Suit inlet temperature is held at 12.8 to 26.7 °C.
- Depress contingency: repress valves try to keep the cabin above 8 psia (55 kPa). They can match a leak from a hole up to about 15 mm (0.6 in) equivalent diameter, and consumables cover a 6 mm (0.25 in) hole through the worst-case emergency deorbit.
- Fire contingency: the cabin is purged with nitrox while the AVVs hold 8.0 to 8.5 psia (55 to 59 kPa), or it is vented to near-vacuum and refilled.
- Nitrox and O2 tanks are stored at up to 69 MPa (10,000 psi). The nitrox manifold has triplicated pressure transducers.
- CO2 is scrubbed by LiOH cartridges, with one swap per nominal mission and three spares stored. Humidity is controlled by a Nafion membrane dehumidifier venting to vacuum. There is a gaseous-nitrogen fire suppression system with fixed and portable flow paths.
- Note that the paper gives both SI and imperial units (kPa/psia, °C, mmHg).

### Inferences
- A realistic page set for a model: (1) Nav/orbit with a globe or ground track and a trajectory line; (2) Flight/attitude with roll, pitch and yaw values and rates; (3) Docking camera view with a target overlay, range and rate; (4) ECLSS with cabin pressure, ppO2, ppCO2, temperature, RH, nitrox/O2 tank pressure and LiOH status; (5) Timeline or event list; (6) Contingency menu (fire, depress, deorbit options). Items 1 to 3 and the existence of an environment page are supported. The internal layout of 4 to 6 is **[ESTIMATE]**.
- In webcasts the three screens often show different content at the same time, for example a globe on one side, a docking or flight view in the middle and system tables on another. **[ESTIMATE from general familiarity with footage; not verified here]**

### Gaps
- No official per-page breakdown (page names, exact field labels and layout) for the flight screens. The "10 sets of displays per screen" claim appeared only in a search snippet, which I could not trace to a source, so it is unverified.
- Power (battery/solar), propulsion (Draco/SuperDraco propellant percentages, tank pressures) and comms pages: no public source with field names found.
- Polaris Dawn (2024) suit-pressure and EVA displays, and Fram2 (2025) polar-orbit displays: no sourced descriptions found.

## 3. Visual style (colours, fonts, iconography)

### Takeaway
No official style guide exists publicly. The only sourced colour conventions come from SpaceX's own docking simulator, which uses green for the remaining corrections and target, blue for rates, and a dark space background. Everything else here is an estimate.

### Cited Findings
- Docking simulator colour semantics: green numbers are the remaining errors, blue numbers are rates, and the target is a green diamond. **[PRESS describing official SpaceX sim]** — [Space.com](https://www.space.com/spacex-crew-dragon-docking-simulator-online.html)
- The UI uses web technology (HTML/CSS), so styling is CSS-based (see section 4). — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)

### Inferences (all **[ESTIMATE]**, approximations from general memory of public photos and webcasts, not measured)
- Background: near-black or very dark blue-grey, about `#05080c` to `#0d1117`, with thin dividers about `#2a3440`.
- Primary text: white or light grey, about `#e6edf3`. Secondary labels: muted grey, about `#8b98a5`.
- Accent: cyan or light blue for selected tabs, trajectory lines and active elements, about `#3fa9f5` to `#4fc3f7`.
- Status: green nominal about `#3ddc84`, amber caution about `#ffb300`, red warning about `#ff3b30`. This follows the general NASA convention of red for warning and yellow/amber for caution, and is not confirmed for Dragon.
- Typography: a clean geometric or condensed sans-serif in uppercase for labels. SpaceX branding uses a DIN-style face (D-DIN), but I have no source that the flight displays use it.
- Layout: flat, minimal, tile and table based, with large touch targets. The globe and orbit views use a dark Earth with a light-blue limb and orbit line.

### Gaps
- Exact hex values, font family and icon set are not publicly documented. These estimates should be checked against high-resolution official photos (SpaceX and NASA Flickr: Demo-2, Crew-1+, Inspiration4, Polaris Dawn) before use.

## 4. Software stack, usability and what engineers and astronauts said

### Takeaway
Officially confirmed (2020 SpaceX software AMA): the crew displays render HTML, CSS and JavaScript in Chromium, used only as a UI rendering engine. The UI relies on Web Components and an in-house reactive library. It runs on lightly customised Linux with PREEMPT_RT. Fault-tolerant flight software in C++ sits outside the display boundary. Hardware buttons are the fallback. NASA and SpaceX tuned the screens to work with and without suit gloves, and the astronauts helped define how touches register.

### Cited Findings
- Sofian Hnaide (SpaceX): "Chromium in this context is used as a UI rendering engine only." The fault-tolerant layer "resides outside the displays boundary." Developers are cross-trained to write vehicle code in C++. — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)
- The UI uses Web Components and a custom, in-house reactive framework. — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/); [Tesmanian summary of the AMA](https://www.tesmanian.com/blogs/tesmanian-blog/spacex-reddit)
- Testing (John Dietrick): unit tests, containerised integrated tests, and hardware-in-the-loop tests on flight hardware, all driven by simulation. — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)
- Linux with PREEMPT_RT patches rather than an RTOS. Components such as Chromium are isolated, so a frozen tab will not crash the capsule. Crew Dragon code had been frozen for months before Demo-2. Ground mission control displays in Hawthorne use LabVIEW. — [Hackaday](https://hackaday.com/2020/06/08/displaying-html-interfaces-and-managing-network-nodes-in-space)
- Original AMA thread: r/spacex "We are the SpaceX software team, ask us anything", 5 June 2020 (mirror fetch failed). — [mirror link](https://red.bismuth.it/r/spacex/comments/gxb7j1/we_are_the_spacex_software_team_ask_us_anything/ft5zou3)
- NASA: the touchscreens have been tuned to work with and without SpaceX suit gloves to high reliability. The gloves are conductive. SpaceX said all UI buttons have a minimum size that still works with thicker gloved fingers. — [NASA blog via search summary](https://blogs.nasa.gov/commercialcrew/2020/05/12/crew-dragon-displays-and-crew-spacesuits-ready-for-mission-to-space-station); [Space.com](https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html)
- Behnken worked with SpaceX "to define the way your touches actually registered on the display" so the crew could fly cleanly. Hurley said NASA evaluated control options 5 or 6 years earlier and the touchscreen was chosen; it is "certainly different" for a pilot, and touchscreen manual flying "flies very well". Behnken said it is not necessarily right for all flying but "is gonna provide us that capability just fine" for ISS proximity ops. — [TechCrunch](https://techcrunch.com/?p=1983603)
- Christina Koch's OpenJS World talk is cited for astronauts wearing special gloves to use the touchscreens. — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/)
- Isaacman (Inspiration4) called the autopilot "excellent" and said manual control exists for contingencies such as a communications loss. — [AOPA](https://aopa.org/news-and-media/all-news/2021/september/21/a-heck-of-a-ride)

### Inferences
- For realism, screens should look like a modern web app: crisp vector UI, large touch targets (big buttons with padding), tabbed pages and no skeuomorphic gauges.
- Critical irreversible actions probably use a select-then-confirm pattern, which fits Hurley's "very deliberate" remark and the forum account of options being selected then executed. **[ESTIMATE]**

### Gaps
- No public statement found on which specific NASA display standard Dragon follows. NASA-STD-3001 and HIDH are likely relevant, but I found no source linking them to Dragon.
- Display hardware specs (panel vendor, brightness, touch technology) are not public. 2018 forum speculation about resistive screens is unconfirmed.

## 5. Alerts, units and time formats

### Takeaway
Sourced evidence for alert formats on the real displays is thin. The ECLSS paper shows SpaceX engineering using SI with imperial in parentheses. The docking simulator uses metres and m/s. Public SpaceX webcast graphics use imperial (mph, ft) for the public audience. Mission time is likely MET, but I found no verified source for the on-board time format.

### Cited Findings
- Docking simulator units: range in metres, rate in m/s (for example, keep the rate below −0.2 m/s under 5 m). — [Space.com](https://www.space.com/spacex-crew-dragon-docking-simulator-online.html)
- The ECLSS paper gives kPa with psia, °C and mmHg. — [ICES-2020-333](https://web.mit.edu/2.70/Reading%20Materials/SpaceX%20Dragon%20capsule%20ICES-2020-333.pdf)
- Fram2 coverage gave public figures in imperial with metric conversions (main parachutes at about 6,500 ft (1,980 m); reentry from nearly 17,500 mph). This is reporting, not on-board display data. — [Space.com Fram2 live](https://www.space.com/news/live/fram2-spacex-mission-updates)
- Contingency response names (Fire Response, Suppress Fire, Depress Response, Deorbit Now, Water Deorbit, Breakout) suggest alert-driven response menus. **[FAN/FORUM]** — [NSF forum](https://forum.nasaspaceflight.com/index.php?topic=46136.560)

### Inferences
- For a model: metric on-board values (km, km/s or m/s, kPa or psia for pressure, °C, %RH, mmHg for CO2). Use a MET counter formatted like `T+ DD:HH:MM:SS` or `MET 00:02:41:07`, plus a GMT/UTC clock in `DDD:HH:MM:SS` day-of-year style, which ISS operations use. **[ESTIMATE]**
- Use a top-of-screen banner for alerts, with red for warnings (fire, depress) and amber for cautions, and an acknowledge button. **[ESTIMATE, not verified for Dragon]**

### Gaps
- No verified example of a Dragon caution/warning message format, colour or audio tone.
- No verified on-board time format (MET vs GMT vs day-of-year).
- Recommended next step: inspect high-resolution official photos (SpaceX Flickr, NASA JSC Flickr: Demo-2 "Endeavour" cockpit, Crew-1 "Resilience", Inspiration4 cockpit shots, Polaris Dawn EVA prep) to confirm colours, labels and time formats. These were not accessible to the text-only tools used here.
