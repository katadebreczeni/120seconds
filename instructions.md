# 120seconds Project – Business and Technical Specification Requirements

## 1) Business Specification Requirements

### 1.1 Goal and Value Proposition
- Provide an interactive, decision-based video experience on the web.
- Increase user engagement through narrative decision points.
- Maintain an easy-to-update, rapidly customizable demo/prototype platform.

### 1.2 Core Business Objectives
- Improve engagement: increase video completion + decision interaction rates.
- Support learning/communication outcomes by showing consequences of choices.
- Enable fast iteration: add scenes and decision text with minimal development effort.

### 1.3 Target Users
- End users: viewers following a story-based web experience.
- Internal content owners: users who replace videos and decision text.
- Project owners/stakeholders: users validating narrative quality and KPI performance.

### 1.4 Functional Expectations (Business View)
- On first entry, show a clear `Start` CTA.
- Scene video starts automatically after first user interaction.
- Decision buttons appear only at video end.
- Decision wording must match business-approved copy exactly.
- Narrative prompt appears centered at the decision moment.

### 1.5 UX and Brand Expectations
- Clean, video-first interface with minimal distractions.
- Cinematic transitions: intro fade-in from dark, background dim in decision state.
- Consistent typography, readable contrast, modern visual style.

### 1.6 Suggested Business KPIs
- Start button click-through rate.
- Scene-level video completion rate.
- Decision distribution across options (A/B/C).
- Average session duration.
- Scene-level drop-off points.

### 1.7 Operational Needs
- Simple content updates via file replacement (videos + text).
- Must run in static environments without separate dev setup.
- Optional future support for multilingual text packs.

## 2) Technical Specification Requirements

### 2.1 Architecture and Runtime
- Stack: HTML + CSS + JavaScript (supports npm-free execution).
- Static hosting compatible (single entry point: `index.html`).
- Main logic runs client-side with lightweight state management.

### 2.2 Scene Model
- Scene-based data structure is required:
  - `scene id`
  - `videoSrc`
  - `choices[3]` (`label` + `nextScene`)
- Narrative prompt text stored separately as a constant/structured value.

### 2.3 Event-Driven Playback Logic
- `loadeddata`/`canplay`: trigger intro animation.
- `play`: remove waiting visual state.
- `ended`: show decision UI (prompt + 3 buttons).
- `error`: show user-friendly message for broken video source.

### 2.4 UI States
- `awaiting-start`: start overlay visible, video appears subdued.
- `playing`: overlay gone, normal playback.
- `choices-visible`: background dim/slight blur, decision UI visible.
- `loading-transition`: intro dark overlay active during scene switch.

### 2.5 Animation and Visual Requirements
- Intro fade: dark-to-transparent transition (timing must be tunable).
- Choice reveal: buttons rise from below (`opacity` + `translateY`).
- Background dim: subtle video dim/blur while waiting for decision.
- All timing values should be centrally tunable via constants/CSS transitions.

### 2.6 File and Content Structure
- `index.html`: root container + script/style loading.
- `src/main.js`: scene logic, events, rendering.
- `src/style.css`: layout, state classes, animations.
- `public/videos/`: storage for additional scene videos.
- Root intro video handled via relative path.

### 2.7 Performance and Compatibility
- Target: modern desktop/mobile browsers (current Chromium, Edge, Safari, Firefox).
- Lightweight DOM updates and minimal unnecessary rerenders.
- Scene switch uses targeted video `load` behavior.

### 2.8 Accessibility (A11y)
- Buttons must be keyboard accessible.
- Adequate color contrast for prompt and button text.
- Meaningful button labels (not icon-only controls).

### 2.9 Security and Reliability
- Minimize external script dependencies.
- Safe fallback for unknown `scene id` values (recommended).
- Friendly error state for invalid/missing media sources.

### 2.10 Extensibility Requirements
- Easy addition of more decision branches and scene levels.
- Recommend externalizing scene/prompt config into JSON (roadmap).
- Optional analytics integration for decision events.

## 3) Acceptance Criteria (Short DoD)
- First scene starts via `Start` button.
- After Start, overlay disappears and video is sharp/clear.
- Intro animation runs after media load.
- Prompt + 3 decision buttons appear at video end.
- Button click transitions to the target scene.
- No parse/lint errors in the modified core files.

## 4) Recommended Next Step
- Externalize scenes and text into `narrative-config.json` so business users can update narrative logic without direct code edits.
