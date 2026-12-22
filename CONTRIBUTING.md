# Contributing to PoE 2 Map Tracker

Thanks for taking the time to contribute. This project is a small, local browser app, so changes are easiest to review when they stay focused and easy to reproduce.

## Before you start

- For bugs, please open an issue using the bug report template and include your OS, browser version, and a small `Client.txt` sample (with personal data removed) when the log parser is involved.
- For larger features or behavior changes, open an issue first so we can agree on the direction before you spend time on a PR.
- Please be respectful and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Development setup

Requirements: Node.js 22.12+.

```sh
git clone https://github.com/runexes/PoE2MT.git
cd PoE2MT
npm install

npm run build        # bundle the renderer
npm run serve        # serve at http://127.0.0.1:8080/
npm start            # build + serve
npm run build:watch  # rebuild the bundle on change
npm run lint         # ESLint over src/ and scripts/
npm run format       # Prettier
npm run format:check
npm test             # node --test
```

## Project layout

- `src/` — renderer (ES modules, bundled by esbuild into `src/bundle.js`). Entry point is `src/app.js`.
  - `core/` — shared state, constants, i18n, utilities.
  - `data/` — log parsing and location classification.
  - `log/` — file access, scanning, tailing.
  - `obs/` — OBS WebSocket client.
  - `ui/` — rendering and UI wiring.
- `i18n/` — `en.json` and `ru.json` message catalogs.
- `scripts/` — dev static server.

## Making changes

- Keep PRs small and scoped to a single issue or behavior.
- If you change the log parser or location classification, add/update tests when practical and include the sample log line that motivated the change.
- If you add a user-visible string, add it to both `i18n/en.json` and `i18n/ru.json`.
- Run `npm run lint` and `npm test` before opening a PR.
- Do not commit `node_modules/`, `dist/`, or local log files.

## Commit and PR notes

- Use clear commit messages that describe the reason for the change.
- In the PR description, explain what changed, why, and how you verified it (screenshots help for UI changes).

## Reporting security issues

Please do not open a public issue for security vulnerabilities. See [SECURITY.md](SECURITY.md) for the reporting process.
