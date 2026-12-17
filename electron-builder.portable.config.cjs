/* eslint-disable @typescript-eslint/no-require-imports -- electron-builder loads this config as CommonJS. */
const base = require('./electron-builder.base.cjs');

module.exports = {
  ...base,
  artifactName: 'MARVEL-MULTIVERSE.${ext}',
  win: { ...base.win, target: [{ target: 'portable', arch: ['x64'] }] },
};
