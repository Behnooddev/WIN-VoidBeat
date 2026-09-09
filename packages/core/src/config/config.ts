// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export interface AppConfig {
  readonly appName: string;
  readonly appVersion: string;
  readonly copyrightHolder: string;
  readonly copyrightNotice: string;
}

/**
 * Static, build-time application identity. Consumed by the About
 * screen and application metadata — see docs/ui/about.md.
 */
export const APP_CONFIG: AppConfig = {
  appName: 'VoidBeat',
  appVersion: '0.1.0-phase0',
  copyrightHolder: 'Behnood Shafiei',
  copyrightNotice: 'Copyright © 2026 Behnood Shafiei. All rights reserved.',
};
