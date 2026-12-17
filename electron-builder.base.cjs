/* eslint-disable @typescript-eslint/no-require-imports -- electron-builder loads this config as CommonJS. */
const path = require('node:path');

const projectRoot = __dirname;

module.exports = {
  appId: 'com.marvelmultiverse.desktop',
  productName: 'MARVEL MULTIVERSE',
  electronVersion: '45.8.1',
  compression: 'store',
  npmRebuild: false,
  directories: {
    output: path.join(projectRoot, 'releases', 'windows'),
    buildResources: path.join(projectRoot, 'assets'),
  },
  files: ['main.cjs'],
  extraResources: [
    { from: path.join(projectRoot, '.next-desktop'), to: 'app' },
    {
      from: path.join(projectRoot, 'assets', 'marvel-multiverse.ico'),
      to: 'assets/marvel-multiverse.ico',
    },
  ],
  asar: true,
  win: {
    icon: 'marvel-multiverse.ico',
    target: [{ target: 'nsis', arch: ['x64'] }],
  },
};
