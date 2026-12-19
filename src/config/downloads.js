/**
 * Windows Server release configuration.
 *
 * IMPORTANT: Populate this file only with a verified public GitHub repository
 * and release asset. The website never hosts the installer and never uses a
 * GitHub token in browser code.
 */
export const downloads = {
  verificationStatus: 'verified',
  repository: {
    owner: 'Fav-11',
    name: 'jcloudweb',
    url: 'https://github.com/Fav-11/jcloudweb',
    releasesUrl: 'https://github.com/Fav-11/jcloudweb/releases',
  },
  latestReleaseUrl: 'https://github.com/Fav-11/jcloudweb/releases/latest',
  releaseUrl: 'https://github.com/Fav-11/jcloudweb/releases/tag/1.4.3',
  directInstallerUrl:
    'https://github.com/Fav-11/jcloudweb/releases/download/1.4.3/JCloudServer-Setup.exe',
  installerFilename: 'JCloudServer-Setup.exe',
  displayVersion: '1.4.3',
  releaseDate: '17 December 2026',
  releaseNotes: [
    'J-Cloud Windows Server transforms your Windows laptop into your personal cloud storage server',
    'Remote file access from your Android phone, even when away from home',
    'File management: browse, upload, download, rename, delete, create folders',
    'Multiple connection methods: LAN, J-Cloud Relay, Cloudflare Quick Tunnel',
    'Secure device pairing links your phone and laptop',
    'Account & subscription integration with J-Cloud online backend',
    'System information and storage monitoring via mobile app',
  ],
  sha256: '682a464f7377aae9abe6f8729b2e8165960badbf6bec15a95f78af848d9e4e0a',
  checksumAssetUrl: null,
  supportedWindows: 'Windows 10 (1903+) and Windows 11 (64-bit)',
  installerRequirements: [
    'A Windows computer on which J-Cloud will run',
    'Administrator permission when prompted by Windows',
    'An internet connection for installation, pairing, and remote access',
    'Sufficient local storage for the files you intend to access',
  ],
};

export const isReleaseVerified = downloads.verificationStatus === 'verified';
