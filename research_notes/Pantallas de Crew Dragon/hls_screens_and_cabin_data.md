# Starship HLS cockpit screens: what is public, and realistic data to put on them

Scope: content for procedural (canvas/texture) cockpit screens in the Three.js HLS model. Research date: December 2026. Every item is labelled as either a **published fact** (with source) or a **design assumption** (for a visual prop only). No HLS flight display specification has been published.

## 1. What HLS renders, photos and Cabin 1 footage show of the displays

### Takeaway
SpaceX's official HLS cabin render shows **one console of three landscape screens in a row** in front of the window-facing seats, with a row of physical buttons under each screen. The UI is dark with cyan and blue accents, like Crew Dragon. 2023 NASA photos of an early prototype cabin show the same Dragon-style three-screen layout plus large portrait panels. No official source describes the flight display hardware, and the 2026 Cabin 1 material found shows no screens.

### Cited Findings
- **Official SpaceX render (local file `research/screenshots/spacex-hls-cabin-concept.jpg`, 3840×2160)**, from my direct inspection of the image ([SpaceX Moon page](https://www.spacex.com/humanspaceflight/moon)):
  - The render shows a single continuous console with **3 landscape screens side by side** (each roughly 16:9 to 16:10). They are angled slightly toward each other and mounted on a dark bezel bar in front of the **two centre seats** (out of four visible seats), below the windows.
  - Under each screen there is a **row of about 6 small square physical buttons**. Dragon also has this layout, with hard controls below the touchscreens.
  - The UI is dark (near-black) with **cyan and blue circular gauges/rings**, small white text lists in left-hand columns, and image tiles: a lunar surface or terrain photo on the left and right screens, and a large grey lunar terrain or crater map on the centre screen.
  - A small dark hood or glare shield sits above the right-hand screen.
  - A separate **wall-mounted strip display** (a dark glass bar set in wood trim, upper left) shows **two cyan ring gauges** and about 8 small white icons. It looks like an ambient or environment status strip (for example temperature and lighting).
  - A "FIRE" labelled wall panel (an extinguisher or fire port) is visible.
  - The two outer seats have **no screen** in front of them.
- The 2023 photographs of an early HLS prototype cabin were posted by NASA officials Jim Free and Catherine Koerner after a May 2023 visit to SpaceX. In them, the crew seats face **three touchscreen monitors, as in Dragon**, and **three large portrait-oriented panels** sit behind the main displays. The cabin had **two seats** ([Naked Science, 14 May 2023](https://naked-science.ru/article/cosmonautics/starship-hls-ui)).
- The same article reads the interface as **"similar but not identical" to Crew Dragon's**, with HLS-specific changes. It describes the content it could see ([Naked Science](https://naked-science.ru/article/cosmonautics/starship-hls-ui)):
  - an **engine status diagram** (upper right of the right display) with **6 circles for Raptors, 3 large (vacuum) and 3 small (sea-level)**;
  - **4 smaller engines in the lower "pylons"**, with one indicator per pylon (Dragon shows two per pylon for SuperDracos);
  - **attitude/orientation indicators, the landing site, speed and altitude above the surface**, and an unreadable graph on the left;
  - **lunar surface views from altitude** on the rear vertical panels, possibly as a window substitute.
  - The article says the UI runs in a web browser, as on Dragon.
  - It warns that this was an early stage and the design may change.
- A Starship software lead was quoted as saying the onboard UI will probably be **similar to Dragon in its underlying technology** but different in design and goals. Starship's UI must work on many screen sizes across common areas, living quarters, loading areas and the bridge ([Chris's Substack, paywalled secondary source](https://chrisprophet.substack.com/p/inside-crew-starship)).
- Crew Dragon's interface is almost entirely touchscreen: **three touchscreens**, plus a small row of the most important physical controls underneath as backups ([Space.com](https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html); [The Drive](https://www.thedrive.com/news/22887/the-spacex-dragon-capsule-has-controls-like-a-tesla.md)).
- **Cabin 1:** NASA's October 2026 contract update only says "SpaceX is adding two demonstrations of its crew cabin, called Cabin 1". It gives no display or avionics details ([NASA, 23 Oct 2026](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/)). The locally saved Cabin 1 frames (`research/screenshots/nasa-spacex-cabin-1-2026-*.webp`) show a berth-like padded compartment and window cutouts. **No screens are visible** in them ([IMAGE_SOURCES.md](../../research/IMAGE_SOURCES.md)).
- The mission context is current as of late 2026. Artemis III is redefined as a 2027 rendezvous/docking test in LEO, and the first crewed landing is targeted for 2028 with no provider assigned. Landing-screen content is therefore for the **future crewed landing concept** ([NASA, Oct 2026](https://www.nasa.gov/missions/artemis/nasa-partners-accelerate-lander-development-for-2028-moon-missions/)).

### Inferences
- For a plausible flight deck, use **3 landscape touchscreens of about 16:10, side by side, with about 6 physical buttons under each**, in front of 2 pilot seats. Optionally add a slim cyan-ring **wall status strip** elsewhere in the cabin. This matches both the official render and the 2023 prototype.
- A Dragon-heritage look is well supported: black background, cyan/blue accent rings, white sans-serif text, thin-line vehicle schematics, and terrain imagery tiles.
- The 2023 engine diagram (3 RVac + 3 RSL + 4 pylon engines) is **superseded or uncertain**. Block 3 Starship and HLS engine layout and landing thrusters are not public, so label any engine schematic as estimated.

### Gaps
- There is no official screen size, resolution, count per seat, or screen layout for flight HLS.
- No high-resolution, legible SpaceX/NASA image of actual HLS UI content was found. The render's screen content is too small to read.
- I could not open primary sources for the 2023 Free/Koerner posts. The interpretation of the content comes from a secondary article.
- No 2025–2026 SpaceX statement on HLS display or software heritage was found. The Substack quote is secondary and paywalled.

## 2. Realistic data fields, units, nominal ranges and limits

### Takeaway
NASA-STD-3001 Vol 2 requires the crew display to show real-time **pressure, humidity, temperature, ppO2 and ppCO2**, with alerts when these are out of limits. It also gives hard numbers for most of them. Values for HLS propulsion, power and comms are **not public**, so those screen values must be labelled design assumptions.

### Cited Findings (ECLSS and atmosphere, from NASA standards)
- **[V2 6021]** "The system shall display real-time values for pressure, humidity, temperature, ppO2, and ppCO2 data to the crew locally and remotely." **[V2 6022]** requires alerts when these are outside safe limits. **[V2 6020]** requires continuous recording per compartment ([NASA OCHMO TB-003 Habitable Atmosphere, Rev A, Nov 2023](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-003-habitable-atmosphere.pdf)).
- **Total pressure [V2 6006]:** 34.5 kPa < P ≤ 103 kPa (5.0 < P ≤ 15.0 psia) for indefinite exposure. 1 atm = 760 mmHg = 14.7 psia = 101.3 kPa. ISS is typically **14.7 psia with 21% O2** ([TB-003](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-003-habitable-atmosphere.pdf); [NASA-STD-3001 Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)). An exploration atmosphere of **8.2 psia / 34% O2** (EAWG, "8 psia/32% O2" studies) has also been studied ([TB-003](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-003-habitable-atmosphere.pdf)).
- **Pressure change rate [V2 6007]:** no more than **13.5 psi/min** for changes greater than 1.0 psi ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)).
- **Diluent [V2 6002]:** at least **30% diluent gas** (N2). Below 20% is unacceptable. The lowest cabin pressure that satisfies the diluent rule is 5.0 psia ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2); [TB-003](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-003-habitable-atmosphere.pdf)).
- **Oxygen [V2 6003]:** the sea-level PIO2 is about **149.7 mmHg**. The normoxic PIO2 range is **139–168 mmHg**, the hyperoxic limit is **333 mmHg**, the hypoxic reference is **127 mmHg**, and the absolute lower limit is **122 mmHg (2.36 psia)** as a 1-hour average ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2); [TB-003](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-003-habitable-atmosphere.pdf)). An ECLSS brief gives a **145–155 mmHg** normoxia target, which conflicts slightly with the 139–168 range ([OCHMO ECLSS brief](https://www.nasa.gov/wp-content/uploads/2023/07/eclss-technical-brief-ochmo.pdf)). OSHA confined-space references cited in the rationale are below 19.5% O2 (deficient) and above 23.5% (enriched).
- **CO2 [V2 6004]:** average **1-hour ppCO2 ≤ 3 mmHg**. Keeping the 7-day average below **2.5 mmHg** holds headache risk under 1%. Earlier programs allowed 3.8–7.5 mmHg ([OCHMO CO2 brief TB-004](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-004-carbon-dioxide.pdf); [Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)).
- **Temperature and humidity [V2 6012/6013]:** the health envelope is anchored at **18 °C / 75% RH and 27 °C / 25% RH**. The performance zone is **20–25 °C and 30–60% RH** ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)).
- **Ventilation [V2 6107 rationale]:** **4.57–36.58 m/min (15–120 ft/min)** ([Vol 2 §6](https://www.nasa.gov/reference/6-0-natural-and-induced-environments-vol-2)).

### Design assumptions for prop values (not HLS data; units stated)
These are **not published HLS values**. They are plausible numbers chosen to fit the cited standards or general spacecraft practice.

| Screen field | Display unit | Nominal prop value | Caution (amber) | Warning (red) | Basis |
|---|---|---|---|---|---|
| Cabin pressure | kPa (psia) | 101.3 (14.7) ±0.7 | <97 or >104 kPa | <70 kPa, or dP/dt fast | ISS-like; V2 6006/6007 |
| ppO2 | kPa (mmHg) | 21.3 (160) | <19.5 or >24 kPa | <16.3 kPa (122 mmHg) | V2 6003 |
| O2 % | % | 21.0 | >23.5 | >25 (fire risk) | OSHA ref in V2 6003 rationale; warning threshold assumed |
| ppCO2 | mmHg | 1.5–2.5 | >3.0 | >5.0 (assumed) | V2 6004 |
| Cabin temperature | °C | 22.0 | <18 or >27 | <15 or >30 (assumed) | V2 6012 |
| Relative humidity | % | 45 | <25 or >75 | none | V2 6012 |
| Airflow | m/min | 10 | <4.6 | 0 (fan failure) | V2 6107 |
| O2 / N2 storage | % of capacity or kg | 85% / 90% | <25% | <10% | assumed |
| Power bus | V DC | 120 V (ISS-style) or 28 V | ±5% | ±10% | assumed; HLS bus voltage not public |
| Battery state of charge | % | 92 | <40 | <20 | assumed; HLS uses solar arrays + batteries per concept art |
| Main tanks CH4 / LOX | % load and bar | e.g. CH4 31% / LOX 30% at landing | <reserve + margin | below landing reserve ("BINGO") | assumed; HLS loads not public |
| Tank ullage pressure | bar | 2–4 bar | outside band | over-pressure/relief | assumed |
| Raptor status | per engine: READY/RUN/OFF/FAIL, chamber pressure in bar, % throttle | 3 RVac grey (off), landing engines green | n/a | FAIL red | layout per 2023 photos is **superseded/uncertain** |
| Attitude | deg roll / pitch / yaw | 0.0 / 0.0 / 0.0 ±0.5 during descent | >2° error | >5° | assumed |
| Altitude (AGL) | m | descending 2,000 → 0 | n/a | n/a | assumed |
| Vertical speed | m/s | −1 to −3 near touchdown | > −3 m/s at <10 m | > −5 m/s | assumed |
| Horizontal speed | m/s | <0.5 at touchdown | >1 | >2 | assumed |
| Range to landing site | m | 1,500 → 0 | n/a | n/a | assumed |
| Comms | link name + dB / Mbps | S-BAND LOCK, KA-BAND 150 Mbps, LUNANET/RELAY, "DSN" | link lost (amber) | all links lost | assumed; HLS comm architecture not public |
| MET | DDD:HH:MM:SS | e.g. 006:14:22:07 | none | none | common format |
| Surface time / EVA | HH:MM:SS elapsed + remaining | e.g. "SURFACE 01:12:44" | none | none | assumed |
| Lunar gravity | m/s² | 1.62 | none | none | constant already used in the project README |

### Inferences
- One environment tile per screen, with the five V2 6021 parameters (P, T, RH, ppO2, ppCO2), is the most defensible content because NASA requires exactly these to be displayed.
- Using kPa or mmHg with psia in brackets matches NASA documents, which give both.

### Gaps
- The HLS cabin atmosphere (sea level versus reduced pressure / enriched O2) is not public. It is plausibly 14.7 psia like Dragon, but this is unverified.
- No public HLS values were found for propellant load, tank pressures, power bus voltage, battery capacity, solar power, comm bands (S, Ka, Starlink/laser) or data rates. All screen values for these are assumptions.
- I did not verify the current SpaceX webcast HUD format (SPEED km/h, ALTITUDE km, LOX/CH4 bars, Raptor ring diagram) from a primary source during this research. The searches only confirmed that engine-status telemetry appears on the webcasts ([Spaceflight Now, Flight 7](https://spaceflightnow.com/2025/01/17/spacex-successfully-catches-super-heavy-booster-loses-starship-upper-stage-during-flight-7/?mr=starship)).
- Thresholds marked "assumed" are prop choices, not NASA limits.

## 3. Caution and warning colour conventions and display guidance

### Takeaway
NASA requires distinct visual and audio annunciation for **emergency, warning and caution** (plus advisory) events. Flashing red means emergency and green means good state. Labels must be at least **12-point or 0.4°** visual angle. Values outside limits are flagged with **yellow or red up/down arrows**. The exact HIDH colour tables were not readable as text.

### Cited Findings
- **[V2 10114]** requires "distinct visual and audio annunciations… for emergency, warning, and caution events". **[V2 10175]** requires alert prioritization (Table 10.3-1), with the highest-priority alert annunciated until acknowledged ([NASA-STD-3001 Vol 2 §10 Crew Interfaces](https://www.nasa.gov/reference/10-0-crew-interfaces-vol-2)).
- **Table 10.4-3 [V2 10201]** for indicator lights: **flashing red = emergency, green = good state/power on**. **[V2 10045]** requires a redundant cue (label, icon, speech) whenever colour carries critical meaning ([Vol 2 §10](https://www.nasa.gov/reference/10-0-crew-interfaces-vol-2)).
- **[V2 10066]** labels must have a minimum font height of **12-point or 0.4 degrees** (about 24 arcmin) at the expected viewing position ([Vol 2 §10](https://www.nasa.gov/reference/10-0-crew-interfaces-vol-2)).
- **[V2 10020]** requires a visual indication when data is **stale, missing or unavailable**. **[V2 10152]** sets display latency for piloting information at **≤ 50 ms**. **[V2 10177]** keeps text alert messages displayed and logged even when annunciation is suppressed. **[V2 10156]** requires periodic reporting of inhibited alerts ([Vol 2 §10](https://www.nasa.gov/reference/10-0-crew-interfaces-vol-2)).
- Audio: alert tones must be in **200 Hz–4 kHz [V2 10058]**, the first pre-alert iteration plays **10 dB lower [V2 10176]**, and a manual silence feature is required **[V2 10116]** ([Vol 2 §10](https://www.nasa.gov/reference/10-0-crew-interfaces-vol-2)).
- A NASA requirement found via search says "a yellow or red up or down arrow following a telemetry value must be used to indicate that telemetry is outside of upper or lower thresholds" for Caution or Warning ([NASA HIDP/HIDH search result](https://www.nasa.gov/sites/default/files/atoms/files/human_integration_design_processes.pdf); exact location not verified).
- General display practice (non-NASA): flashing red = emergency, yellow = caution, green = normal/in tolerance ([FAA Human Factors guidance](https://hfcc.dot.gov/publications/docs/GeneralGuidance/zz_FAA_GeneralGuidanceDoc_Chapter_04_Section_01.html)). NASA Ames publishes colour usage guidance for displays ([NASA Color Usage](https://colorusage.arc.nasa.gov/guidelines_specific.php)).
- The HIDH (NASA/SP-2010-3407) is the companion guidance to NASA-STD-3001 ([HIDH Rev 1 PDF](https://www.nasa.gov/sites/default/files/atoms/files/human_integration_design_handbook_revision_1.pdf)).

### Inferences (design assumptions for the prop UI)
- Suggested palette:
  - black background (#05080c)
  - white or light grey static text and labels
  - **cyan (#29c5f6) for normal data, accents and selectable/touch elements**, matching the HLS render
  - **green for nominal/ON states**
  - **amber/yellow (#ffb000) for caution, with ▲/▼ arrows after the value**
  - **red (#ff3b30) for warning, flashing about 1–2 Hz for emergency**
  - magenta or grey for stale data with a "STALE" tag
- A persistent **C&W banner/list strip** at the top of each screen ("CAUTION – CO2 HIGH 3.4 mmHg ▲") fits V2 10175/10177.

### Gaps
- The exact numeric contents of Vol 2 Table 10.3-1 (alert priority), 10.4-2 (luminance/contrast) and the HIDH colour tables are images and could not be extracted.
- Dragon and Orion C&W colour assignments (for example whether cyan means advisory) were not confirmed from a primary source. The cyan "advisory" convention is an assumption.

## 4. Lunar landing display elements (Apollo LM and modern concepts)

### Takeaway
Apollo-era landing displays give a credible vocabulary for an HLS landing screen:
- a **landing point designator (LPD) angle**
- altitude and altitude rate
- horizontal velocity
- descent propellant percentage, with low-level and **bingo** calls
- program/phase labels (P63 braking → P64 approach → P66 landing)

### Cited Findings
- In P64 (approach), the LGC displayed **Noun 64 with the LPD angle**, letting the commander identify the landing site and redesignate it. The LPD is accurate when the target is within the visible window range ([Eyles, LGC astronaut interfaces during landing](https://ibiblio.org/apollo/Documents/Eyles-LgcAstronautInterfacesDuringLandingLuminary1D_text.pdf)).
- Apollo LM data cards define a **bingo fuel** call: Apollo 17 says "BINGO FUEL 1 MIN 31 SEC AFTER LOW LEVEL OR WHEN FUEL QTY <2% UNLESS LANDING IMMINENT". Apollo 12 has a similar <2% rule with different timing (OCR uncertain) ([Apollo 17 LM Data Card Book](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a17/a17DataCardBookChngA.pdf); [Apollo 12 LM Data Card Book](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a12/A12LMDataCardBook.pdf)).
- On Apollo 11, CapCom Duke's **"60 seconds"** and **"30 seconds"** calls counted down to the bingo/abort-or-land decision. Estimates of fuel remaining at touchdown vary from about 15 to about 30 seconds ([Science Focus](https://www.sciencefocus.com/space/apollo-11-space-mission-seconds-from-disaster); [Scientific American](https://www.scientificamerican.com/article/neil-armstrong-apollo-11/); [Guinness](https://www.guinnessworldrecords.com/world-records/88553-least-amount-of-fuel-left-on-a-moon-landing)).
- Apollo 11 had **program alarms** (1202/1201), three within about 40 s, during P64 ([Eyles](https://ibiblio.org/apollo/Documents/Eyles-LgcAstronautInterfacesDuringLandingLuminary1C_text.pdf)).
- The 2023 HLS prototype UI already showed **orientation, landing site, speed and altitude above the surface** ([Naked Science](https://naked-science.ru/article/cosmonautics/starship-hls-ui)).

### Inferences (design assumptions)
- An HLS landing screen could show:
  - a top-down **terrain/hazard map** with the target reticle and a "REDESIGNATE" option;
  - hazard shading in green (safe slope under about 8–10°) and red (boulders or steep slope). The thresholds are assumed.
  - a vertical altitude tape (m AGL) and a vertical speed readout (m/s);
  - a horizontal velocity cross-pointer (Apollo-style);
  - attitude (roll/pitch/yaw in degrees);
  - range-to-target in m;
  - a propellant bar with a **BINGO** marker and a "TIME TO BINGO mm:ss" countdown;
  - a phase label sequence such as **BRAKING → APPROACH → TERMINAL DESCENT → TOUCHDOWN**, modern names that avoid Apollo P-codes.
- Modern terrain-relative navigation and hazard detection (Artemis concepts, NASA SPLICE) are plausible but were **not researched or cited here**.

### Gaps
- No public HLS landing UI, landing-sequence parameters or bingo rules were found. HLS landing engine count and placement are also unconfirmed.
- I did not fetch primary sources for NASA SPLICE or ALHAT hazard-detection display concepts within this research budget.
