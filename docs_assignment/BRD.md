# Business Requirements Document (BRD)
## Whack-a-Mole Web Game

**Version:** 1.0  
**Author:** Anna Smykovska  
**Date:** 2026-05-11  
**Status:** Draft

---

## 1. Executive Summary

This document defines the business requirements for the Whack-a-Mole browser game. The project delivers a lightweight, accessible, and GDPR-compliant arcade game playable directly in any modern web browser without installation. The primary goal is to demonstrate proficiency in modern frontend development as part of a web programming course.

---

## 2. Business Objectives

| ID | Objective |
|---|---|
| BO-01 | Deliver a fully functional browser game accessible to any user with a modern web browser and internet connection. |
| BO-02 | Comply with EU GDPR regulations by implementing a cookie consent mechanism before any non-essential data collection. |
| BO-03 | Maintain high code quality through automated linting, component documentation (Storybook), and API documentation (JSDoc). |
| BO-04 | Provide a scalable architecture that allows future addition of a backend leaderboard without major refactoring. |

---

## 3. Stakeholders

| Stakeholder | Role | Interest |
|---|---|---|
| Developer (Anna Smykovska) | Owner & developer | Demonstrate full-stack web development skills |
| End Users (Players) | Primary users | Play the game quickly without friction or privacy concerns |
| Course Instructor | Evaluator | Assess code quality, architecture, and documentation |
| Potential future users | Secondary users | Compete on a leaderboard, track personal scores |

---

## 4. Business Requirements

### BR-01 — Instant Accessibility
**Statement:** The game shall be launchable from any modern browser without registration, login, or software installation.  
**Rationale:** Lowering the barrier to entry maximises the player base and demonstrates a production-ready deployment approach.  
**Priority:** High

### BR-02 — Complete Game Loop
**Statement:** The system shall provide a complete gameplay cycle: start → play → result → restart.  
**Rationale:** A full game loop is the minimum viable product for any arcade game and is required for a positive user experience.  
**Priority:** High

### BR-03 — GDPR Compliance
**Statement:** The system shall request and record user consent for non-essential cookies before activating analytics or tracking features.  
**Rationale:** GDPR compliance is legally mandatory for services targeting EU users. Non-compliance can result in fines of up to €20 million.  
**Priority:** High

### BR-04 — Score Tracking During Session
**Statement:** The player's score shall be tracked in real time during gameplay and displayed on the result screen at the end of each round.  
**Rationale:** Score feedback is a core game mechanic that motivates players to improve and replay.  
**Priority:** High

### BR-05 — Time-Limited Rounds
**Statement:** Each game round shall be limited to 30 seconds, after which the game ends automatically.  
**Rationale:** Fixed-duration rounds create urgency, improve engagement, and allow fair score comparison between players.  
**Priority:** High

### BR-06 — Responsive Design
**Statement:** The game interface shall be fully playable on screen widths from 360 px (mobile) to 1920 px (desktop).  
**Rationale:** Mobile devices account for over 50% of global web traffic; excluding mobile users significantly reduces the potential audience.  
**Priority:** Medium

### BR-07 — Component Documentation
**Statement:** All reusable UI components shall be documented with Storybook stories and JSDoc annotations.  
**Rationale:** Documentation enables onboarding of new developers and demonstrates professional development practices.  
**Priority:** Medium

### BR-08 — Future Leaderboard Readiness
**Statement:** The architecture shall allow integration of a REST API leaderboard (score submission and retrieval) without changes to core game components.  
**Rationale:** A persistent leaderboard is a planned future feature that increases long-term player engagement. Designing for it now avoids costly refactoring later.  
**Priority:** Low (future release)

---

## 5. Use Cases

### UC-01 — Start a Game

| Field | Value |
|---|---|
| **Actor** | Player |
| **Precondition** | Player has opened the application URL in a browser |
| **Main Flow** | 1. System displays StartPage with title and START button. 2. Player clicks START. 3. System resets score to 0. 4. System transitions to GamePage. |
| **Postcondition** | GamePage is visible; timer is running; score is 0 |

### UC-02 — Hit a Mole

| Field | Value |
|---|---|
| **Actor** | Player |
| **Precondition** | GamePage is active; at least one mole is visible |
| **Main Flow** | 1. A mole appears in a hole. 2. Player clicks the mole. 3. System increments score by 1. 4. Mole disappears from the hole. |
| **Alternate Flow** | Player clicks an empty hole → score unchanged |
| **Postcondition** | Score is incremented; mole is hidden |

### UC-03 — Game Ends (Timer Expires)

| Field | Value |
|---|---|
| **Actor** | System |
| **Precondition** | GamePage is active |
| **Main Flow** | 1. Timer reaches 0. 2. System stops mole spawning. 3. System transitions to ResultPage with final score. |
| **Postcondition** | ResultPage displays final score |

### UC-04 — Restart Game

| Field | Value |
|---|---|
| **Actor** | Player |
| **Precondition** | ResultPage is visible |
| **Main Flow** | 1. Player clicks "Back to Start". 2. System transitions to StartPage. |
| **Postcondition** | StartPage is visible; ready for a new game |

### UC-05 — Manage Cookie Consent

| Field | Value |
|---|---|
| **Actor** | Player |
| **Precondition** | First visit or consent version has changed |
| **Main Flow** | 1. System displays CookieBanner. 2. Player chooses: Accept All / Reject Non-Essential / Save Custom Preferences. 3. System saves consent to localStorage. 4. Banner is dismissed. |
| **Postcondition** | Consent stored; banner hidden on subsequent visits |

---

## 6. Functional Scope

### In Scope (v1.0)

- Start, game, and result screens
- 3×3 mole grid with random mole appearance
- 30-second countdown timer
- Real-time score display
- GDPR cookie consent banner (necessary + analytics categories)
- Privacy Policy document
- Storybook component documentation
- JSDoc API documentation

### Out of Scope (Future Releases)

- User registration and authentication
- Persistent leaderboard (requires backend API)
- Multiple difficulty levels
- Sound effects and animations
- Multiplayer mode
- Mobile touch optimisation beyond basic responsiveness

---

## 7. Acceptance Criteria

| ID | Criterion |
|---|---|
| AC-01 | Application loads in a browser within 3 seconds on a standard broadband connection. |
| AC-02 | START button navigates to the game screen and resets score to 0. |
| AC-03 | Clicking a visible mole increases the score by exactly 1. |
| AC-04 | Timer counts down from 30 to 0 and automatically ends the round. |
| AC-05 | Final score displayed on ResultPage matches score accumulated during gameplay. |
| AC-06 | Cookie banner appears on first visit and does not reappear after consent is saved. |
| AC-07 | `npm run lint` completes with 0 errors. |
| AC-08 | `npm run build` produces a deployable `/dist` directory without errors. |

---

## 8. Assumptions and Dependencies

- Users have a modern browser (Chrome 87+, Firefox 78+, Safari 14+, Edge 88+).
- Deployment environment serves static files over HTTPS.
- No backend infrastructure is required for v1.0.
- Node.js 18+ and npm 9+ are available in the development environment.

---

## 9. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| GDPR non-compliance | Low | High | Cookie consent implemented per regulation; consent version enables re-prompting after policy changes |
| Browser incompatibility | Low | Medium | Vite targets modern ES modules; tested in major browsers |
| Performance degradation on low-end devices | Medium | Medium | Lightweight dependency tree; no heavy runtime libraries |
| Future backend integration complexity | Low | Low | Architecture separates game logic from data layer; API integration requires only new service modules |
