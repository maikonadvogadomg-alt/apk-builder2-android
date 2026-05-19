import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.maikonraquel.apkbuilder',
  appName: 'APK Builder2',
  webDir: 'dist',
  server: { androidScheme: 'https', cleartext: false },
  android: { buildOptions: { releaseType: 'APK' } },
  plugins: { SplashScreen: { launchShowDuration: 0 } },
};
export default config;
