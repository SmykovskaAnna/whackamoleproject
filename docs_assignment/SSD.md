# System Specification Document (SSD)
## Whack-a-Mole Web Game

**Version:** 1.0  
**Author:** Anna Smykovska  
**Date:** 2026-05-11

---

## 1. Introduction

### 1.1 Purpose

This document describes the technical specification of the Whack-a-Mole browser game — a single-page application (SPA) built with React and Vite. It defines the system architecture, components, data flows, and constraints for developers and stakeholders.

### 1.2 Scope

The system is a client-side web application accessible via any modern browser. It requires no server-side infrastructure for core gameplay. A hypothetical REST API for leaderboard functionality is described in the accompanying API documentation (`swagger.yaml`).

### 1.3 Definitions

| Term | Definition |
|---|---|
| SPA | Single Page Application — a web app that loads once and updates dynamically |
| Component | A self-contained React UI element with its own state and styles |
| HMR | Hot Module Replacement — instant UI updates during development without full page reload |
| CSS Modules | Scoped CSS: class names are local to the component file by default |
| localStorage | Browser-native key-value storage, persisted across sessions |

---

## 2. System Overview

Whack-a-Mole is an arcade-style browser game. The player sees a 3×3 grid of holes; moles randomly appear and disappear. The player scores points by clicking on visible moles before they retreat. A 30-second countdown timer limits each round.

The application has **no backend dependency** for gameplay. Cookie consent preferences are the only data persisted, stored in `localStorage`.

---

## 3. System Architecture

### 3.1 High-Level Architecture

```
Browser
└── React SPA (Vite)
    ├── App (root state: page, score)
    ├── Pages
    │   ├── StartPage
    │   ├── GamePage
    │   └── ResultPage
    └── Components
        ├── CookieBanner
        ├── Grid
        │   └── Hole
        │       └── Mole
        ├── ScoreDisplay
        ├── ScorePanel
        ├── Timer
        └── Button
```

### 3.2 Navigation Flow

```
[StartPage] --onStart--> [GamePage] --onFinish(score)--> [ResultPage]
[ResultPage] --onRestart--> [StartPage]
```

State management is handled entirely in `App.jsx` using React's built-in `useState` hook. There is no external state management library (e.g. Redux).

### 3.3 Build Pipeline

```
Source (JSX + CSS Modules)
    └── Vite (dev: native ESM + HMR)
         └── Rollup (prod: bundled, minified)
              └── /dist  (deployable static files)
```

---

## 4. Functional Requirements

### FR-01 — Start Screen
The system shall display a start screen with the game title and a START button. Clicking START shall reset the score to 0 and transition to the game screen.

### FR-02 — Game Grid
The system shall render a 3×3 grid of holes. The number of rows and columns shall be configurable via `Grid` component props (`rows`, `cols`).

### FR-03 — Mole Appearance
Each hole shall randomly activate, displaying a `Mole` component. The mole shall disappear after a set interval or when clicked by the player.

### FR-04 — Scoring
Each successful mole click shall increment the player's score by 1. The current score shall be visible during gameplay via `ScoreDisplay`.

### FR-05 — Timer
A countdown timer (default: 30 seconds) shall be displayed during gameplay via the `Timer` component. When the timer reaches 0, the game shall end and transition to the result screen.

### FR-06 — Result Screen
The result screen shall display the player's final score and a "Back to Start" button that returns to the start screen.

### FR-07 — Cookie Consent
On first visit the system shall display a GDPR-compliant cookie consent banner (`CookieBanner`). The user may accept all, reject non-essential, or configure cookie categories individually. Consent shall be persisted in `localStorage` under key `wam_cookie_consent_v1`.

### FR-08 — Cookie Categories
The system shall support two cookie categories:
- **Necessary** — always enabled; required for basic gameplay.
- **Analytics** — optional; disabled by default.

---

## 5. Non-Functional Requirements

### NFR-01 — Performance
The production build shall achieve a Lighthouse Performance score ≥ 90. Initial page load (JS + CSS bundle) shall be < 200 KB gzipped.

### NFR-02 — Browser Compatibility
The application shall function correctly in the latest stable versions of Chrome, Firefox, Safari, and Edge.

### NFR-03 — Responsiveness
The game grid and UI shall be usable on screens with a minimum width of 360 px.

### NFR-04 — Accessibility
Interactive elements (buttons, checkboxes) shall have accessible labels. The cookie banner shall use `role="dialog"` and `aria-modal="true"`.

### NFR-05 — GDPR Compliance
Cookie consent must be obtained before any non-necessary data collection. Consent records shall include a version field to allow re-prompting after policy changes.

### NFR-06 — Maintainability
Each component shall have JSDoc annotations. ESLint shall pass with zero errors on `npm run lint`.

---

## 6. Component Specification

### 6.1 App

| Property | Value |
|---|---|
| File | `src/App.jsx` |
| State | `page: 'start' \| 'game' \| 'result'`, `score: number` |
| Responsibilities | Top-level routing between pages; global score state |

### 6.2 StartPage

| Property | Value |
|---|---|
| File | `src/pages/StartPage.jsx` |
| Props | `onStart: () => void` |
| Responsibilities | Display title, trigger game start |

### 6.3 GamePage

| Property | Value |
|---|---|
| File | `src/pages/GamePage.jsx` |
| Props | `onFinish: (score: number) => void` |
| Responsibilities | Render game grid, score, timer; manage round logic |

### 6.4 ResultPage

| Property | Value |
|---|---|
| File | `src/pages/ResultPage.jsx` |
| Props | `score: number`, `onRestart: () => void` |
| Responsibilities | Display final score, return to start |

### 6.5 Grid

| Property | Value |
|---|---|
| File | `src/components/Grid.jsx` |
| Props | `rows: number = 3`, `cols: number = 3` |
| Responsibilities | Render CSS grid layout of `Hole` cells |

### 6.6 Hole

| Property | Value |
|---|---|
| File | `src/components/Hole.jsx` |
| Props | `index: number` |
| Responsibilities | Manage individual hole state; show/hide `Mole` |

### 6.7 Mole

| Property | Value |
|---|---|
| File | `src/components/Mole.jsx` |
| Props | none |
| Responsibilities | Pure visual representation; no logic |

### 6.8 Timer

| Property | Value |
|---|---|
| File | `src/components/Timer.jsx` |
| Props | `time: number = 30` |
| Responsibilities | Display remaining seconds |

### 6.9 ScoreDisplay

| Property | Value |
|---|---|
| File | `src/components/ScoreDisplay.jsx` |
| Props | `score: number` |
| Responsibilities | Display current score value |

### 6.10 ScorePanel

| Property | Value |
|---|---|
| File | `src/components/ScorePanel.jsx` |
| Props | `score`, `time`, `status`, `onReset`, `highlight` |
| Responsibilities | Combined HUD: score + timer + status + reset button |

### 6.11 Button

| Property | Value |
|---|---|
| File | `src/components/Button.jsx` |
| Props | `onClick`, `size`, `variant`, `className`, `children` |
| Responsibilities | Reusable button with variant styles |

### 6.12 CookieBanner

| Property | Value |
|---|---|
| File | `src/components/CookieBanner.jsx` |
| Props | none |
| Responsibilities | GDPR consent UI; read/write `localStorage` |

---

## 7. Data Storage

| Key | Storage | Type | Description |
|---|---|---|---|
| `wam_cookie_consent_v1` | localStorage | JSON | Cookie consent record: `{ version, necessary, analytics, timestamp }` |

No other client-side or server-side data storage is used in the current version.

---

## 8. Development Environment

| Tool | Version | Purpose |
|---|---|---|
| Node.js | 18+ | JavaScript runtime |
| npm | 9+ | Package manager |
| Vite | 6.1.0 | Dev server & bundler |
| React | 19.1.1 | UI library |
| ESLint | 9.36.0 | Static code analysis |
| Storybook | 8.6.18 | Component development & documentation |
| JSDoc | 4.0.4 | API documentation generation |

---

## 9. Constraints and Assumptions

- The application is **client-side only**; all game logic runs in the browser.
- No user authentication is implemented in the current version.
- The leaderboard API described in `swagger.yaml` is a **planned feature** and is not yet implemented.
- Requires a modern browser with ES module support (Chrome 87+, Firefox 78+, Safari 14+).
