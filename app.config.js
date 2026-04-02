/* eslint-env node */
const fs = require('fs');
const path = require('path');

const extraProguardRules = fs.readFileSync(
  path.join(__dirname, 'proguard-rules.pro'),
  'utf8',
);

module.exports = {
  name: 'Haulix SJ',
  slug: 'haulix-sj',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/logo.png',
  scheme: 'haulixsj',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.sjhaulageltd.haulixsj',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#0B1D35',
      foregroundImage: './assets/images/logo.png',
    },
    edgeToEdgeEnabled: true,
    package: 'com.sjhaulageltd.haulixsj',
    versionCode: 1,
    softwareKeyboardLayoutMode: 'resize',
    blockedPermissions: [
      'android.permission.CAMERA',
      'android.permission.RECORD_AUDIO',
      'android.permission.ACCESS_FINE_LOCATION',
      'android.permission.ACCESS_COARSE_LOCATION',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.READ_MEDIA_IMAGES',
      'android.permission.READ_MEDIA_VIDEO',
    ],
  },
  web: {
    output: 'static',
    favicon: './assets/images/logo.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/logo.png',
        imageWidth: 220,
        resizeMode: 'contain',
        backgroundColor: '#0B1D35',
        dark: {
          image: './assets/images/logo.png',
          backgroundColor: '#0B1221',
        },
      },
    ],
    [
      'expo-build-properties',
      {
        android: {
          compileSdkVersion: 35,
          targetSdkVersion: 35,
          buildToolsVersion: '35.0.0',
          minSdkVersion: 24,
          enableMinifyInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
          extraProguardRules,
          networkInspector: false,
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
    tsconfigPaths: true,
  },
  extra: {
    eas: {
      projectId: 'eac35b1b-bf4d-4517-a3d9-62718e2198a5',
    },
  },
};
