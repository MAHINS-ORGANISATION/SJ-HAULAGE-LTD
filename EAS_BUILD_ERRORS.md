# EAS Build — historical notes & fixes

This file records past EAS/Expo issues and how the **Haulix SJ** project is configured to avoid them.

## Current project status (configured)

| Topic | What we use |
|--------|-------------|
| **App config** | `app.config.js` (replaces `app.json`) — single source of truth |
| **Android package** | `com.sjhaulageltd.haulixsj` |
| **iOS bundle ID** | `com.sjhaulageltd.haulixsj` |
| **SDK 35** | `expo-build-properties`: `compileSdkVersion` / `targetSdkVersion` **35**, `buildToolsVersion` **35.0.0** |
| **Release shrink** | `enableMinifyInReleaseBuilds: true` (R8), `enableShrinkResourcesInReleaseBuilds: true` |
| **ProGuard** | Root `proguard-rules.pro` appended via `extraProguardRules` |
| **Network inspector** | `networkInspector: false` (no dev inspector in release config) |
| **`@/` imports** | `babel.config.js` + `babel-plugin-module-resolver` (in **dependencies**) |
| **`expo-build-properties`** | In **dependencies** (required at prebuild on EAS) |
| **Versioning** | `eas.json` → `cli.appVersionSource: "local"`; `android.versionCode` in `app.config.js` |
| **EAS archive** | `.easignore` excludes `.cursor/`, `.vscode/`, sockets, and dev-only docs so IDE paths don’t upload |
| **Git** | Repository root is **this project folder** (`git init` here — not your home directory) |

### Build AAB (Play Store)

1. Install CLI: `npm i -g eas-cli` (or use `npx eas-cli`).
2. Log in: `eas login`
3. Link project (once): `eas init` — writes `extra.eas.projectId` into `app.config.js` (or follow prompts).
4. Production bundle: `npm run eas-build:android`  
   Or: `eas build --platform android --profile production`  
   Output: **Android App Bundle** (`buildType: "app-bundle"` in `eas.json`).

Use `EXPO_TOKEN` in CI for non-interactive builds (see [EAS docs](https://docs.expo.dev/build-reference/eas-json/)).

---

## Historical errors & solutions (archive)

### 1. EAS Credentials Permission Error
**Error:** `Entity not authorized` when running `eas credentials`  
**Solution:** Use the correct Expo account; run `eas init` with that account; set `projectId` under `extra.eas` after linking.

### 2. Expo Build Properties Plugin Error
**Error:** `PluginError: Failed to resolve plugin for module "expo-build-properties"`  
**Solution:** Keep `expo-build-properties` in **`dependencies`**, not only `devDependencies`.

### 3. Path Alias Resolution Error
**Error:** `Unable to resolve module @/...`  
**Solution:** `babel-plugin-module-resolver` in **`dependencies`** + `babel.config.js` aliases; `tsconfig.json` has `"baseUrl": "."` and `"paths"` for `@/*`.

### 4. Blog Syntax Error
**Error:** `SyntaxError: 'import' and 'export' may only appear at the top level`  
**Solution:** Remove stray code blocks after refactors (e.g. duplicated data in `blog.tsx`).

### 5. Expo Doctor Warnings
**Solution:** Run `npx expo install --fix` and `npx expo-doctor`.

### 6. NODE_ENV Production Warning
**Solution:** Do **not** set `env.NODE_ENV: "production"` in `eas.json` unless you intend it; informational only.

### 7. Version Code Warning
**Error:** `android.versionCode` ignored when `appVersionSource` is remote  
**Solution:** `eas.json` uses `"appVersionSource": "local"`; bump `android.versionCode` in `app.config.js` for each Play upload.

### 8. Babel Plugin Module Resolver Missing
**Solution:** `babel-plugin-module-resolver` must be available on the build server → list under **`dependencies`**.
