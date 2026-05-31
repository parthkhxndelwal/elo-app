import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.elo.app',
  appName: 'elo-app',
  webDir: '.next',
  server: {
    url: 'https://elo.parth.engineer',
    hostname: 'elo.parth.engineer',
    androidScheme: 'https',
  },
};

export default config;
