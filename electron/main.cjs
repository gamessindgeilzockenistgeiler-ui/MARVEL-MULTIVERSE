/* eslint-disable @typescript-eslint/no-require-imports -- Electron main process must be CommonJS for electron-builder. */
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const {
  app,
  BrowserWindow,
  dialog,
  Menu,
  net,
  protocol,
  screen,
  session,
  shell,
} = require('electron');

const APP_SCHEME = 'marvel';
const APP_HOST = 'multiverse';
const APP_URL = `${APP_SCHEME}://${APP_HOST}/`;
const APP_ID = 'com.marvelmultiverse.desktop';
const WINDOW_STATE_FILENAME = 'window-state.json';

protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
      codeCache: true,
    },
  },
]);

app.setName('MARVEL MULTIVERSE');
app.setAppUserModelId(APP_ID);

const hasSingleInstanceLock = app.requestSingleInstanceLock();
if (!hasSingleInstanceLock) {
  app.quit();
} else {
  let mainWindow;
  let saveWindowStateTimer;

  app.on('second-instance', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  function getStaticRoot() {
    return app.isPackaged
      ? path.join(process.resourcesPath, 'app')
      : path.resolve(__dirname, '..', '.next-desktop');
  }

  function getIconPath() {
    return app.isPackaged
      ? path.join(process.resourcesPath, 'assets', 'marvel-multiverse.ico')
      : path.resolve(__dirname, '..', 'assets', 'marvel-multiverse.ico');
  }

  function getWindowStatePath() {
    return path.join(app.getPath('userData'), WINDOW_STATE_FILENAME);
  }

  function readSavedWindowBounds() {
    try {
      const state = JSON.parse(fs.readFileSync(getWindowStatePath(), 'utf8'));
      if (
        Number.isFinite(state.x) &&
        Number.isFinite(state.y) &&
        Number.isFinite(state.width) &&
        Number.isFinite(state.height)
      ) {
        return state;
      }
    } catch {
      // Missing or malformed preferences use a size fitted to the current display.
    }
    return null;
  }

  function getInitialWindowBounds() {
    const saved = readSavedWindowBounds();
    const reference = saved ?? { x: 0, y: 0, width: 1200, height: 800 };
    const display = screen.getDisplayMatching(reference);
    const workArea = display.workArea;
    const minWidth = Math.min(360, workArea.width);
    const minHeight = Math.min(600, workArea.height);
    const width = Math.max(minWidth, Math.min(saved?.width ?? 1280, workArea.width));
    const height = Math.max(minHeight, Math.min(saved?.height ?? 820, workArea.height));
    const maxX = workArea.x + workArea.width - Math.min(width, 120);
    const maxY = workArea.y + workArea.height - Math.min(height, 100);
    const x = saved ? Math.max(workArea.x - width + 120, Math.min(saved.x, maxX)) : workArea.x + Math.round((workArea.width - width) / 2);
    const y = saved ? Math.max(workArea.y, Math.min(saved.y, maxY)) : workArea.y + Math.round((workArea.height - height) / 2);

    return { x, y, width, height, minWidth, minHeight };
  }

  function persistWindowBounds(window) {
    if (window.isDestroyed() || window.isMinimized() || window.isMaximized()) return;
    clearTimeout(saveWindowStateTimer);
    saveWindowStateTimer = setTimeout(() => {
      try {
        fs.mkdirSync(app.getPath('userData'), { recursive: true });
        fs.writeFileSync(getWindowStatePath(), JSON.stringify(window.getBounds(), null, 2));
      } catch (error) {
        console.error('Fenstergröße konnte nicht gespeichert werden:', error);
      }
    }, 250);
  }

  function flushWindowBounds(window) {
    clearTimeout(saveWindowStateTimer);
    if (!window || window.isDestroyed() || window.isMinimized() || window.isMaximized()) return;
    try {
      fs.mkdirSync(app.getPath('userData'), { recursive: true });
      fs.writeFileSync(getWindowStatePath(), JSON.stringify(window.getBounds(), null, 2));
    } catch (error) {
      console.error('Fenstergröße konnte nicht gespeichert werden:', error);
    }
  }

  function resolveStaticFile(url) {
    const root = getStaticRoot();
    const decodedPath = decodeURIComponent(url.pathname);
    const candidatePath = path.resolve(root, `.${decodedPath}`);
    const relativePath = path.relative(root, candidatePath);
    if (
      relativePath.startsWith('..') ||
      path.isAbsolute(relativePath) ||
      !fs.existsSync(root)
    ) {
      return null;
    }

    const candidates = path.extname(candidatePath)
      ? [candidatePath]
      : [path.join(candidatePath, 'index.html'), `${candidatePath}.html`, candidatePath];

    return candidates.find((candidate) => {
      try {
        return fs.statSync(candidate).isFile();
      } catch {
        return false;
      }
    }) ?? null;
  }

  async function handleAppRequest(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405 });
    }

    try {
      const url = new URL(request.url);
      if (url.protocol !== `${APP_SCHEME}:` || url.hostname !== APP_HOST) {
        return new Response('Not found', { status: 404 });
      }

      const filePath = resolveStaticFile(url);
      if (!filePath) return new Response('Not found', { status: 404 });
      return await net.fetch(pathToFileURL(filePath).toString());
    } catch (error) {
      console.error('Lokale App-Datei konnte nicht geladen werden:', error);
      return new Response('Interner Ladefehler', { status: 500 });
    }
  }

  function openAllowedExternalUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' || url.protocol === 'http:') {
        void shell.openExternal(url.toString());
      }
    } catch {
      // Reject malformed and non-web URLs.
    }
  }

  function setApplicationMenu() {
    const template = [
      {
        label: 'Datei',
        submenu: [
          { label: 'Neu laden', accelerator: 'CmdOrCtrl+R', click: () => mainWindow?.reload() },
          { type: 'separator' },
          { role: 'quit', label: 'Beenden' },
        ],
      },
      {
        label: 'Ansicht',
        submenu: [
          { role: 'resetZoom', label: 'Zoom zurücksetzen' },
          { role: 'zoomIn', label: 'Vergrößern' },
          { role: 'zoomOut', label: 'Verkleinern' },
          ...(app.isPackaged ? [] : [{ type: 'separator' }, { role: 'toggleDevTools', label: 'Entwicklerwerkzeuge' }]),
        ],
      },
    ];
    Menu.setApplicationMenu(Menu.buildFromTemplate(template));
  }

  async function showRendererFailure(window, message) {
    if (window.isDestroyed()) return;
    const result = await dialog.showMessageBox(window, {
      type: 'error',
      title: 'MARVEL MULTIVERSE konnte nicht geladen werden',
      message,
      detail: 'Die App-Dateien sind lokal enthalten. Ein Neustart kann den Fehler beheben.',
      buttons: ['Erneut versuchen', 'Beenden'],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
    });
    if (result.response === 0 && !window.isDestroyed()) {
      void window.loadURL(APP_URL);
    } else {
      app.quit();
    }
  }

  async function createMainWindow() {
    const staticRoot = getStaticRoot();
    if (!fs.existsSync(path.join(staticRoot, 'index.html'))) {
      dialog.showErrorBox(
        'App-Dateien fehlen',
        'Der statische MARVEL MULTIVERSE-Build wurde nicht gefunden. Bitte die Desktop-App erneut bauen oder installieren.'
      );
      app.quit();
      return;
    }

    await session.defaultSession.protocol.handle(APP_SCHEME, handleAppRequest);
    session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
    setApplicationMenu();

    const bounds = getInitialWindowBounds();
    mainWindow = new BrowserWindow({
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
      minWidth: bounds.minWidth,
      minHeight: bounds.minHeight,
      show: false,
      title: 'MARVEL MULTIVERSE',
      icon: getIconPath(),
      backgroundColor: '#070709',
      autoHideMenuBar: false,
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        devTools: !app.isPackaged,
      },
    });

    mainWindow.once('ready-to-show', () => mainWindow?.show());
    mainWindow.on('resize', () => persistWindowBounds(mainWindow));
    mainWindow.on('move', () => persistWindowBounds(mainWindow));
    mainWindow.on('close', () => flushWindowBounds(mainWindow));
    mainWindow.on('closed', () => {
      clearTimeout(saveWindowStateTimer);
      mainWindow = undefined;
    });

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      openAllowedExternalUrl(url);
      return { action: 'deny' };
    });
    mainWindow.webContents.on('will-navigate', (event, url) => {
      try {
        const target = new URL(url);
        if (target.protocol === `${APP_SCHEME}:` && target.hostname === APP_HOST) return;
        event.preventDefault();
        openAllowedExternalUrl(url);
      } catch {
        event.preventDefault();
      }
    });
    mainWindow.webContents.on('render-process-gone', (_event, details) => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        void showRendererFailure(mainWindow, `Die App-Oberfläche wurde unerwartet beendet (${details.reason}).`);
      }
    });
    mainWindow.webContents.on('did-fail-load', (_event, code, description, url, isMainFrame) => {
      if (!isMainFrame || code === -3 || !url.startsWith(`${APP_SCHEME}://`)) return;
      console.error(`App-Ladefehler ${code}: ${description} (${url})`);
      if (mainWindow && !mainWindow.isDestroyed()) {
        void showRendererFailure(mainWindow, `Die lokale App-Oberfläche konnte nicht geladen werden (${code}).`);
      }
    });

    try {
      await mainWindow.loadURL(APP_URL);
    } catch (error) {
      console.error('MARVEL MULTIVERSE Startfehler:', error);
      await showRendererFailure(mainWindow, 'Die lokale App-Oberfläche konnte nicht gestartet werden.');
    }
  }

  app.whenReady().then(() => {
    void createMainWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) void createMainWindow();
    });
  });

  app.on('before-quit', () => {
    flushWindowBounds(mainWindow);
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
