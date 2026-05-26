# Whack-a-Mole

React + Vite implementation of a Whack-a-Mole.

## Features
- Start, game, and results screens
- GDPR-ready cookie consent popup with configurable categories
- Privacy Policy document in the project root
- Storybook with a basic and complex component
- JSDoc configuration for generated documentation

## Requirements
- Node.js 18+
- npm 9+

## Configuration
No environment variables are required. Cookie consent is stored in `localStorage` under `wam_cookie_consent_v1`.

## Quick Start
```bash
npm install
npm run dev
```

## Scripts
```bash
npm run dev            # start Vite dev server
npm run build          # production build
npm run preview        # preview production build
npm run lint           # run ESLint
npm run storybook      # run Storybook
npm run build-storybook# build Storybook
npm run docs:generate  # generate JSDoc into /docs
npm run license:report # generate license report
```

## Documentation
- Generated documentation goes to `/docs` after `npm run docs:generate`.

## Storybook
Storybook includes:
- `Button` (basic component) with 3 variants
- `ScorePanel` (complex component) with 3 states

## GDPR & Privacy
- Cookie banner supports necessary + analytics categories
- Privacy Policy: `PRIVACY_POLICY.md`

## License
This project is licensed under the MIT License. See `LICENSE`.

## Author
Anna Smykovska
