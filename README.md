# Abjad

A React Native Android application for calculating **Persian/Arabic Abjad numerical values** and performing iterative **Batn (بطن)** letter expansions with arbitrary-precision (`BigInt`) arithmetic.

> **Compatibility Note:** This project was written in early 2024 using **React Native 0.73.4** (with Expo SDK 50 native modules). See [Prerequisites](#prerequisites) for the recommended Node.js, JDK, and Android SDK versions when building an APK today.

---

## Features

- **Flexible Text Input**: Enter Persian/Arabic text directly (up to 5,000,000 characters) or import a `.txt` file from device storage.
- **Multi-Level Batn (بطن) Expansion**: Iteratively expands each letter into its spelled-out Abjad name (e.g., `ا` → `الف`, `ب` → `با`) for any chosen Batn depth while tracking letter frequencies using JavaScript `BigInt`.
- **Frequency & Value Calculation**:
  - Displays a modal with the full character frequency table (and copies the JSON table to the clipboard automatically).
  - Calculates the total Abjad sum and total letter count.
- **Quick Clipboard Actions**: One-tap buttons to copy the total letter count (`کپی تعداد حروف`), expanded Batn text (`کپی متن بطن`), or total Abjad value (`کپی ابجد بطن`).
- **Customizable Letter Table**: Tap any letter in the on-screen Persian/Arabic keyboard grid to view or edit its spelled-out equivalent (`ابجد معادل`) or numeric value (`مقدار عددی`).
- **Saved Abjad Presets**: Save custom Abjad mappings to local app storage, switch between saved profiles, or delete profiles (which resets back to the default mapping).

---

## Tech Stack

- **Framework**: React Native `0.73.4` + React `18.2.0`
- **Native Modules & UI Libraries**:
  - `expo-file-system` & `expo-document-picker` — local preset storage and `.txt` file import
  - `expo-clipboard` — copying results to clipboard
  - `react-native-dialog` — input dialogs for Batn depth, letter editing, and saving presets
  - `react-native-modal-selector` — dropdown selector for saved Abjad presets
  - `react-native-toast-message` — status toast notifications
  - `expo-radio-button` — switching between text input and file picker modes

---

## Project Structure

```text
.
├── App.js              # Main application UI and Abjad/Batn calculation logic
├── app.json            # App configuration (name, version, icons, Android package ID)
├── babel.config.js     # Babel configuration
├── package.json        # Dependencies and npm scripts
├── package-lock.json   # Locked dependency tree
└── assets/             # App icons, splash screen, and background image
```

---

## Prerequisites

Because this project uses **React Native 0.73.4**, use compatible toolchain versions to avoid Gradle/Metro errors:

- **Node.js**: `18.x` or `20.x` LTS (recommended via `nvm`)
- **npm**: bundled with Node.js
- **Java (JDK)**: **JDK 17** (required by React Native 0.73 / Gradle 8.3)
- **Android Studio / Android SDK**:
  - Android SDK Platform **34**
  - Android SDK Build-Tools & Platform-Tools (`adb`)
  - Environment variables configured:
    ```bash
    export ANDROID_HOME=$HOME/Android/Sdk
    export PATH=$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools
    ```

---

## Installation

```bash
git clone https://github.com/mojtabaakhbari/Abjad.git
cd Abjad
npm ci
```

*(If `npm ci` reports peer dependency conflicts on a newer npm version, run `npm install --legacy-peer-deps`.)*

---

## Building an Android APK (Native Android / Gradle)

This project builds natively into an Android APK using Gradle (or Android Studio). Because the generated `android/` directory is not tracked in git, generate it once before running Gradle.

### 1. Generate the Native `android/` Project

```bash
npx expo prebuild --platform android
```

This generates the native Android Gradle project (`android/`) configured with the app name, icons, splash screen, package ID, and all native modules from `package.json`.

### 2. Build the APK with Gradle

#### Debug APK (quick testing)

```bash
cd android
./gradlew assembleDebug
```

Output:
```text
android/app/build/outputs/apk/debug/app-debug.apk
```

#### Release APK (standalone build)

```bash
cd android
./gradlew assembleRelease
```

*(On Windows, use `gradlew.bat assembleRelease`.)*

Output:
```text
android/app/build/outputs/apk/release/app-release.apk
```

### 3. Alternative: Build via Android Studio

1. Run `npx expo prebuild --platform android` to generate the `android/` folder.
2. Open the `android/` directory in **Android Studio**.
3. Wait for Gradle Sync to finish (ensure Gradle JDK is set to **JDK 17**).
4. Go to **Build → Build Bundle(s) / APK(s) → Build APK(s)** (or **Generate Signed Bundle / APK...** for a signed release).

### 4. Signing a Release APK (Optional, for Production Distribution)

By default, the generated `android/app/build.gradle` signs release builds with the debug keystore so they can be installed directly for testing. For production distribution, create a release keystore:

```bash
keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore \
  -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

Place `my-release-key.keystore` in `android/app/`, configure `signingConfigs.release` in `android/app/build.gradle` (with credentials stored in `android/gradle.properties`, never committed to git), and run `./gradlew assembleRelease`.

### 5. Install on a Connected Device

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```
