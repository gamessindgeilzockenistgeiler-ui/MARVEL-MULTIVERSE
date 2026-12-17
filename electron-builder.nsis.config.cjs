/* eslint-disable @typescript-eslint/no-require-imports -- electron-builder loads this config as CommonJS. */
const base = require('./electron-builder.base.cjs');

module.exports = {
  ...base,
  artifactName: 'MARVEL-MULTIVERSE-Setup.${ext}',
  win: { ...base.win, target: [{ target: 'nsis', arch: ['x64'] }] },
  nsis: {
    oneClick: false,
    perMachine: false,
    allowElevation: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: 'MARVEL MULTIVERSE',
    uninstallDisplayName: 'MARVEL MULTIVERSE',
  },
};
