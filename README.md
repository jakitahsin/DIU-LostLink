# DIU LostLink — Interactive Presentation

**Lost & Found Management System** · *Lost Today. Found Tomorrow.*
A 9-slide, ~7-minute web presentation for three presenters. Plain HTML, CSS and JavaScript. No internet, build step or backend needed.

## Design — two colour modes

The deck has two colour modes. Switch with **one click** on the colour button in the control bar, or press **C**.

- **Purple** (default): light lavender `#F3E8FF` / `#F9F6FF` backgrounds, deep purple `#542780` titles, medium purple `#8154B5` subheadings, charcoal `#30283A` text, `#C084FC` accents, `#E4D5F5` borders, white cards. The closing slide flips to deep purple.
- **Blue**: dark navy background with teal `#19D6B5` and sky blue `#42C8F5` accents.

Slides, logo, campus art, student art, charts, roadmap, background and favicon all change together. The browser remembers your last choice.
To open in a set mode, add `?theme=blue` or `?theme=purple` to the link.

Fonts: Poppins (titles, numbers) and Inter (body), loaded from Google Fonts. Offline, the slides fall back to Segoe UI.

## Run it

Double-click `index.html` to open it in Chrome or Edge. Everything loads from local files.

For a real projector, press **F** to go full screen. Slides are designed at 1600×900 and scale to fit any laptop or projector. 4:3 projectors get thin dark bars at the top and bottom.

## Controls

| Key / action | What it does |
|---|---|
| `→` `Space` `PageDown` | Next slide |
| `←` `PageUp` | Previous slide |
| `1` – `9` | Jump to that slide |
| `Home` / `End` | First / last slide |
| `F` | Toggle full screen (`Esc` also exits) |
| `N` | Open or close the presenter notes |
| `T` | Start or pause the timer |
| `R` | Restart (back to slide 1, timer reset) |
| `C` | Switch colour mode (Blue ↔ Purple) |
| Move the mouse | Shows the control bar (dots, timer, colour mode, restart, notes, full screen). It hides again after ~2.5 s |
| Swipe left/right | Navigate on touch screens |

The timer starts at your first key press or click. It turns amber 30 s before 7:00 and red after 7:00.

**Tip:** the notes panel covers part of the slide. If you have two screens, open the presentation twice: one copy with notes on the laptop, one in full screen on the projector.

## Edit your details (2 minutes)

Everything editable is at the top of **`script.js`**, in *PART A — EDITABLE CONFIGURATION*.

### Team names, IDs and photos
```js
const teamMembers = [
  { name: '[MEMBER 1 NAME]', id: '[STUDENT ID 1]', ..., image: 'assets/member1.jpg' },
  ...
];
```
1. Copy your photos into `assets/` as `member1.jpg`, `member2.jpg`, `member3.jpg`. Square photos work best.
2. Replace the `name` and `id` values.

Names update everywhere at once: team cards, the Thank You slide, and the speaker notes.
Until a photo is added, a neutral avatar icon is shown. The console will show a harmless "404" for each missing photo.

### Other content you can change
- `problems`: the five problem cards (slide 3)
- `solutionPoints`, `mockDashboard`: slide 4 text and concept-dashboard sample data
- `features`: the nine functions (slide 5)
- `workflowSteps`: the seven steps (slide 6)
- `benefits`, `demoChartData`: slide 7. Chart values are **illustrative demo data** and are labelled that way on screen
- `roadmap`: future scope items (slide 8). Each one is labelled **FUTURE SCOPE**
- `speakerNotes`: the script, key points, timing and transitions for every slide
- `CONFIG.ownershipVerificationImplemented`: leave as `false` if ownership checking is done manually. Step 06 is then marked *"Proposed manual verification step"*. Set it to `true` if it is built into your system, and update the slide 6 speaker note too.

Headings live in `index.html`. Page colours are CSS variables at the top of `style-blue.css` and `style-purple.css`. Art and chart colours are in `THEMES` near the top of PART B in `script.js`.

## Speaking plan (6:50 total)

| Presenter | Slides | Time |
|---|---|---|
| Presenter 1: Project Manager & System Analyst | 01 Intro · 02 Team · 03 Problem | 2:15 |
| Presenter 2: Frontend Developer & UI/UX Designer | 04 Solution · 05 Features · 06 How it works | 2:30 |
| Presenter 3: Backend Developer & Database Engineer | 07 Why DIU · 08 Future scope · 09 Thank you | 2:05 |

The full script is in `speaker-notes.md` (printable) and in the in-app notes panel (press **N**).

## Files

```
index.html                      9 slides + controls + notes panel
style-blue.css                  Blue mode: design system, layouts, animations, phone layout
style-purple.css                Purple mode: same, lavender colours
theme-switch.css                the one-click colour mode button
script.js                       config, colour modes, rendering, navigation, timer, notes, background
speaker-notes.md                printable script for all three presenters
assets/
  logo-horizontal.svg           main logo for dark backgrounds
  logo-horizontal-light.svg     main logo for light backgrounds
  logo-icon.svg                 compact icon-only logo
  favicon-blue.svg              favicon for Blue mode
  favicon-purple.svg            favicon for Purple mode
  logo-reference.webp           your original reference image (not used by the slides)
  member1.jpg … member3.jpg     ← add your photos here
```

## Honesty notes (already built into the slides)
- No real DIU statistics are shown. Slide 7 charts are labelled **ILLUSTRATIVE DEMO DATA**.
- The slide 4 dashboard is labelled **Concept UI · sample data**.
- All slide 8 items are labelled **FUTURE SCOPE**.
- The campus artwork is a conceptual illustration, not an official DIU building or logo.
