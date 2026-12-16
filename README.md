# Live Caption Console

Connect to a simulated caption feed, search its rolling history and disconnect on demand.

## Run locally

Requires Node.js 18 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Checks

```sh
npm test
npm run build
```

## Implementation

- `app.ts` manages the browser interface and interactions.
- `core.ts` contains typed, independently tested logic.
- `style.css` provides responsive styles and visible keyboard focus.
- `tests.mjs` runs core tests with the Node.js test runner.

## Scope

The stream is generated locally on a timer. It does not capture microphone audio or connect to a transcription service.

This is an independent portfolio prototype.
