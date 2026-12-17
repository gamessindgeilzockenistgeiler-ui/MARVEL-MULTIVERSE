# MARVEL MULTIVERSE

Eine zentrale Plattform für das Marvel-Multiversum mit einheitlicher Master Timeline, Handlungs- und Veröffentlichungsreihenfolge, Filmen und Serien, persönlicher Watchlist, Fortschritt und Favoriten. Die unabhängige Fan-Watchlist bietet außerdem Suche, Filter, Titelseiten, Episodenfortschritt und JSON-Import/-Export. Kontinuitäten bleiben getrennt gekennzeichnet; unsichere Kanon-Zuordnungen werden transparent markiert.

## Downloads

Die Windows-Versionen werden als unveränderte Release-Assets bereitgestellt:

- [Windows Installer](https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE-Setup.exe)
- [Portable Version](https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE.exe)

## Run the website

Requirements: Node.js 20.9 or newer and npm.

```powershell
npm install
npm run dev
```

Open the address printed by Next.js. For a production website build, use `npm run build` followed by `npm run start`.

## Windows desktop application

The desktop app is built with Electron and electron-builder. It uses the same Next.js, React, TypeScript, Tailwind, Motion, and Three.js interface as the website. For desktop packaging, Next.js makes a separate static export in `.next-desktop`; Electron serves that export from the stable, secure `marvel://multiverse/` origin. The application does not start a local HTTP server and does not require the user to open a browser.

The website's normal Next.js build remains independent. Desktop builds turn off Next.js Cache Components and Partial Prefetching because the installed Next.js static-export guide does not support those features with `output: 'export'`.

### Build and launch locally

```powershell
npm install
npm run desktop:prepare
npm run desktop:run
```

`desktop:prepare` creates the static export and the Windows icon from the original project SVG. `desktop:run` launches Electron against that export.

### Build the Windows releases

```powershell
npm run desktop:package:win
```

The command builds the desktop export, stages only the Electron main process in a temporary directory, and runs electron-builder for both Windows x64 targets. The releases are written to `releases/windows/`:

- `MARVEL-MULTIVERSE-Setup.exe` — per-user NSIS installer; it offers an install-folder choice and creates Start menu and desktop shortcuts.
- `MARVEL-MULTIVERSE.exe` — portable single-file launcher; no regular installation is required.

### Install or run the Windows release

For a regular per-user installation, open `releases/windows/MARVEL-MULTIVERSE-Setup.exe`, choose the installation folder, and finish setup. Start the app from the desktop or Start menu shortcut. Uninstall it through Windows Installed apps.

For the portable version, open `releases/windows/MARVEL-MULTIVERSE.exe` directly. It extracts the app into a temporary folder before opening the window, so the first launch can take noticeably longer than a normal website page load. It does not create a regular installation. The app still saves progress in its local Electron profile; keep a JSON export if you want a separate backup or want to transfer progress to a browser.

On the first packaging run, electron-builder may download the official Electron runtime and NSIS resources. A network connection is therefore needed for the first build. The current artifacts are unsigned because this project has no code-signing certificate. Windows may show a publisher warning; the project does not attempt to bypass it. Releases currently target 64-bit Windows only and do not include automatic updates.

## Windows downloads on the website

The home page includes a responsive download section for the two Windows release assets hosted on GitHub Releases. The verified files are 128,523,704 bytes (128.5 MB) for the installer and 409,572,425 bytes (409.6 MB) for the portable version. They are intentionally not copied into `public/downloads/`: Vercel's current CLI static-upload limit is 100 MB per source file on Hobby and 1 GB on Pro, so external hosting keeps the large binaries out of the website deployment. See [Vercel's deployment limits](https://vercel.com/docs/limits).

The verified GitHub Release URLs are the defaults in `lib/desktop-downloads.ts`:

- Installer: <https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE-Setup.exe>
- Portable: <https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE.exe>

Optional public URL variables can override the defaults:

```dotenv
NEXT_PUBLIC_WINDOWS_INSTALLER_URL=
NEXT_PUBLIC_WINDOWS_PORTABLE_URL=
```

For local work, copy `.env.example` to `.env.local` only when overriding a release URL. Each non-empty value must be the actual, public HTTPS URL for its matching `.exe`. Do not use a local filesystem path or a private/authenticated URL. Empty values use the verified GitHub defaults; a non-empty value that fails HTTPS validation keeps that button disabled.

The verified defaults work on Vercel after the website source containing this change is rebuilt and deployed. If overriding either URL in Vercel, add the values in **Project Settings → Environment Variables** for each target environment and redeploy. `NEXT_PUBLIC_` values are inserted into browser JavaScript at build time, so changing them requires a new build; see the [Next.js environment-variable guide](https://nextjs.org/docs/app/guides/environment-variables#bundling-environment-variables-for-the-browser).

Both release asset URLs were checked with HTTP HEAD: each returned 200, the expected `Content-Length`, `Content-Type: application/octet-stream`, and the matching `Content-Disposition: attachment` filename. The GitHub asset digests and sizes match the existing local EXEs.

### Local progress storage

Watch status, favorites, and episode progress are stored in the browser's persistent `localStorage`. In the desktop app that storage belongs to Electron's user-data folder and the fixed `marvel://multiverse` origin, so it remains available across app launches. Window size and position are stored separately as `window-state.json` in Electron's user-data folder.

There is no account or cloud-sync service configured. A website browser and the Windows app therefore have separate local stores. Use the existing JSON export/import flow to transfer progress between them.

### Intro and media rights

The intro uses original CSS/Motion animation and the project's own Three.js scene. It plays on each full website load or Electron launch, but not on client-side route changes, and can be skipped. Motion-reduction or constrained devices receive a static, shorter treatment. Audio is off by default; an optional short tone is synthesized locally only after the user presses the sound button. No supplied movie clip, film score, or protected studio logo is included. The provided file named `[FREE DOWNLOAD IN BIO] Marvel intro.mp4` was not used because no usable license or permission was supplied.

## Project map

- `app/` — Next.js App Router pages and global styling.
- `components/` — shared layout, timeline, catalog, progress, and visual components.
- `data/` — normalized titles, universe taxonomy, and source records.
- `lib/` — timeline logic, search/filter helpers, and local progress storage.
- `electron/main.cjs` — secure Electron main process, custom protocol, window bounds, and failure handling.
- `electron/package.json` — isolated Electron app manifest used when packaging.
- `scripts/build-desktop.mjs` — invokes the static Next.js desktop build.
- `scripts/create-app-icon.mjs` — generates PNG and ICO app icons from `assets/marvel-multiverse.svg`.
- `scripts/package-windows.mjs` — builds isolated installer and portable packages.
- `lib/desktop-downloads.ts` — central HTTPS-only configuration for the public Windows download URLs.
- `components/downloads/DesktopDownloads.tsx` — responsive homepage download area and its app illustration.
- `.env.example` — optional public URL overrides for the verified release targets.
- `PROJECT_BRIEF.md` — product scope and design requirements.
- `WATCHLIST_RESEARCH.md` — researched catalog, continuity labels, date evidence, and sources.
- `DEVELOPMENT_PLAN.md` — implementation sequence and acceptance goals.
- `HANDOFF_TO_ANTIGRAVITY.md` — previous developer handoff and planned system structure.
- `PROGRESS.md` — current implementation and verification notes.

## Manual QA checklist

Before a release, verify:

1. `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `npm run desktop:build` complete successfully.
2. The website opens on desktop and on a narrow portrait and landscape viewport without horizontal overflow.
3. Search, filters, both timeline modes, universe/title navigation, favorite toggles, watch states, episode progress, and JSON import/export work.
4. The intro appears on a full reload or new app process, stays dismissed across internal route changes, and responds to Skip/Escape; optional sound starts only on a user click.
5. The installer installs and launches as a normal user; the portable EXE launches without installation.
6. Watch status, favorites, and episode progress survive closing and reopening the desktop app; the window opens at a sensible size after monitor or resolution changes.

Record the date, environment, and any failures in `PROGRESS.md`. Build success alone does not count as a UI test.

### Latest local verification — 17 December 2026

- TypeScript, ESLint, the production website build, and the static desktop export passed.
- The NSIS installer was installed into a temporary QA location and launched as a separate desktop window. The portable EXE extracted and opened the same application window. The QA installation was uninstalled afterward; no test profile or intermediate package is included in the release folder.
- With an isolated Electron profile, a full reload and a fresh app process both showed the Intro; internal navigation kept it dismissed; Skip dismissed it after its exit animation. A test watch status, favorite, and series episode selection remained in local storage after reload and relaunch.
- Earlier browser QA checked 390 × 844 and 844 × 390 layouts and exercised search, filters, watch statuses, episode progress, favorites, and JSON import/export. Physical iPhone/Android devices and iOS Safari/Android Chrome are not available in this environment.
- A harmless `THREE.Clock` deprecation notice appears in the Three.js renderer console. The scene and production app continue to render; recheck it when upgrading React Three Fiber/Three.js.
