The React app uses Vite, TypeScript, Sass, and Jest. Run these commands from the repository root after `yarn install`.

## Available Scripts

### `yarn workspace react-app start`

Starts the development server at http://localhost:3000 with React Fast Refresh.

### `yarn workspace react-app test`

Runs all Jest tests once. Add `--watch` for watch mode or `--runInBand` for serial execution.

### `yarn workspace react-app typecheck`

Checks application and test types without emitting files.

### `yarn workspace react-app build`

Type-checks and builds the English production app in `build/`. Asset paths are relative so the same output works under a web subdirectory and in Electron. VitePWA generates the localized `manifest.json` and `service-worker.js` for offline use on HTTP(S); service workers are not registered in Electron's `file://` pages.

Run `yarn workspace react-app test:build` afterward to verify localized metadata, relative assets, and offline precaching. After a Polish build, use `EXPECTED_LOCALE=pl yarn workspace react-app test:build`.

### `yarn workspace react-app build:pl`

Builds the Polish version using `.env.pl`. English metadata is configured in `.env`; browser language detection and the in-app language chooser remain available in either build.

### `yarn workspace react-app preview`

Serves the last production build locally for verification.

Vite 8.4.6 still declares a Sass 1-only peer range, so Yarn reports a peer warning for Sass 2.3.0. Both localized production builds have been verified with Sass 2's modern API; the warning is not suppressed or worked around with a downgrade.
