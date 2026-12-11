# Doonies

A browser physics game built with TypeScript and Phaser. This repository presents Karol Furmann's code portfolio.

## Controls

Select Start, then press or touch near the ball, drag back to aim, and release to shoot.

## Run locally

Requires Node.js 22.x and npm 10.x.

```sh
npm ci
npm start
```

Open the local URL printed by the development server.

## Build and checks

- `npm run build`: create the production build in `dist/`.
- `npm run typecheck`: check TypeScript types.
- `npm run lint`: run ESLint.
- `npm run format:check`: check formatting.

## Code structure

- `src/scenes/`: loading, menus, shared scene behavior, and gameplay.
- `src/controller/ShotController.ts`: aiming, shooting, and input lifecycle.
- `src/model/LevelLayoutBuilder.ts`: level layouts.
- `src/assets/`: game assets.
- `webpack/`: development and production configuration.

## Rights

This is a proprietary portfolio project, not open source. See [LICENSE.txt](LICENSE.txt). Third-party components remain subject to their own licenses.
