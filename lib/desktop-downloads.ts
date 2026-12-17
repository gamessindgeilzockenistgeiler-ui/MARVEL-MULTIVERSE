export interface DesktopDownload {
  id: 'installer' | 'portable';
  label: string;
  fileName: string;
  sizeLabel: string;
  description: string;
  icon: 'installer' | 'portable';
  url: string | null;
}

const VERIFIED_GITHUB_RELEASE_URLS = {
  installer:
    'https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE-Setup.exe',
  portable:
    'https://github.com/gamessindgeilzockenistgeiler-ui/MARVEL-MULTIVERSE/releases/download/marvel/MARVEL-MULTIVERSE.exe',
} as const;

function parsePublicHttpsUrl(value: string | undefined): string | null {
  if (!value?.trim()) return null;

  try {
    const url = new URL(value.trim());
    const hostname = url.hostname.toLowerCase();
    if (
      url.protocol !== 'https:' ||
      !hostname ||
      url.username ||
      url.password ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '::1' ||
      hostname.endsWith('.local')
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function configuredOrDefaultUrl(value: string | undefined, defaultUrl: string): string | null {
  return value?.trim() ? parsePublicHttpsUrl(value) : defaultUrl;
}

export const WINDOWS_DESKTOP_DOWNLOADS: DesktopDownload[] = [
  {
    id: 'installer',
    label: 'Windows Installer',
    fileName: 'MARVEL-MULTIVERSE-Setup.exe',
    sizeLabel: '128,5 MB',
    description: 'Klassische Installation mit Startmenü- und Desktop-Verknüpfung.',
    icon: 'installer',
    url: configuredOrDefaultUrl(
      process.env.NEXT_PUBLIC_WINDOWS_INSTALLER_URL,
      VERIFIED_GITHUB_RELEASE_URLS.installer
    ),
  },
  {
    id: 'portable',
    label: 'Portable Version',
    fileName: 'MARVEL-MULTIVERSE.exe',
    sizeLabel: '409,6 MB',
    description: 'Direkt starten, ohne reguläre Installation.',
    icon: 'portable',
    url: configuredOrDefaultUrl(
      process.env.NEXT_PUBLIC_WINDOWS_PORTABLE_URL,
      VERIFIED_GITHUB_RELEASE_URLS.portable
    ),
  },
];
