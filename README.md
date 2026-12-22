# PoE 2 Map Tracker

**Use it online (no install):** [runexes.github.io/PoE2MT](https://runexes.github.io/PoE2MT/) — open the site, pick your `Client.txt`, and good luck on your maps, Exile!

Local tracker for Path of Exile 2 map runs. Reads `Client.txt`, tracks map/anomaly/citadel/expedition/boss runs and deaths, and pushes overlay text into OBS via OBS WebSocket.

## Features

- Reads `Client.txt` locally (File System Access API, with a fallback picker) and scans recent/tail data.
- Tracks maps, anomalies, citadels, expeditions, bosses and deaths (including per-location stats).
- Realtime log watching while the page is open.
- "Runs by location" stats with filtering and search.
- Overlays pushed to OBS as Text (GDI+/FreeType 2) sources over `obs-websocket` v5.
- UI languages: English and Russian (auto-detected, persisted).

## Usage

1. Open the app in a browser (`npm run serve`, then open the printed URL).
2. Pick the start date (the tracker scans from that date forward to avoid huge old logs).
3. Click **Open Client.txt** and select your PoE 2 `Client.txt`.
4. Keep the page open — **Realtime** mode appends new runs as you play.

Where to find `Client.txt` (common locations):

- Windows (Steam): `C:\Program Files (x86)\Steam\steamapps\common\Path of Exile 2\logs\Client.txt` (or your Steam library folder).
- Windows (Epic): `C:\Program Files (x86)\Epic Games\Path of Exile 2\logs\Client.txt`.
- macOS (CrossOver): `~/Library/Application Support/CrossOver/Bottles/<bottle>/drive_c/Program Files (x86)/Steam/steamapps/common/Path of Exile 2/logs/Client.txt`.
- Linux / Steam Deck (Proton): `~/.steam/steam/steamapps/compatdata/<SteamAppID>/pfx/drive_c/users/<user>/AppData/LocalLow/Grinding Gear Games/Path of Exile 2/logs/Client.txt`.

## OBS overlay (obs-websocket)

Open **Stream Overlay** from the top bar to manage overlays. The tracker connects to OBS over WebSocket and writes the rendered text into an OBS Text source whose name matches the overlay ID (for example `map-1`).

Setup:

1. In OBS, enable **Tools → WebSocket Server Settings** (default port `4455`; set a password if you like).
2. Create a Text source (GDI+ / FreeType 2) named exactly like the overlay ID, e.g. `map-1`.
3. In the tracker, open **Stream Overlay**, set host/port/password, and click **Connect**.

Host, port, password and auto-connect are stored in `localStorage`. The password is kept in plaintext because it is a local-only credential.

Template variables: `{maps_completed}`, `{anomalies}`, `{citadels}`, `{expeditions}`, `{bosses}`, `{deaths}`, `{current_location}`, `{last_area}`, `{character_name}`, plus per-location `{selected_map_name|count|avg|deaths}` and `{location_count:NAME}` / `{location_avg:NAME}` / `{location_deaths:NAME}`.

## Data & privacy

- Everything runs locally in your browser. The log is read locally and never uploaded.
- Overlay text is sent only to the OBS WebSocket you configure (localhost by default).
- Settings and parsed state are stored in browser `localStorage` / IndexedDB.

## Development

Requirements: Node.js 22.12+.

```sh
npm install
npm run build    # bundle src/app.js -> src/bundle.js
npm run serve    # serve the app at http://127.0.0.1:8080/
npm start        # build + serve

npm run lint     # ESLint over src/ and scripts/
npm run format   # Prettier
npm test         # node --test
```

`npm run serve` starts a plain Node.js static server (no Electron) that serves the renderer at `http://127.0.0.1:8080/` (`src/` and `i18n/` are served). Set `PORT` or `HOST` to override. In the browser, log access comes from the File System Access API: after a reload the stored file needs one click in the page to re-grant read permission, which browsers only allow from a user gesture.

## Project layout

```
src/                 renderer (ES modules, bundled by esbuild)
  app.js             entry point
  core/              state, constants, i18n, utils
  data/              log parsing and classification
  log/               file access, scanning, tailing
  obs/               OBS WebSocket client
  ui/                rendering and UI wiring
i18n/                en/ru message catalogs
scripts/             dev static server
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please also read the [Code of Conduct](CODE_OF_CONDUCT.md). Security issues: [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © runexes
