# Ween

Track daily/weekly/monthly substance intake and optionally wean off substances via a
gradual reduction plan. Includes an iOS home-screen widget for logging without opening
the app.

## Stack

- Expo (React Native, TypeScript) + `expo-router` for navigation
- Native Swift WidgetKit extension (`targets/widget/`) via `@bacons/apple-targets`,
  sharing data with the app through an App Group container
- Firebase Auth + Firestore for accounts and data storage

## Local setup

```bash
npm install
npm run ios   # or: npx expo run:ios
```

Nothing iOS-related will build until the manual prerequisites below are done.

## Manual prerequisites (one-time, can't be scripted)

- [ ] Install full **Xcode** from the App Store (only Command Line Tools satisfy some
      checks, but a real iOS build needs the full app).
- [ ] `brew install cocoapods watchman` if not already installed.
- [ ] Enroll in the **Apple Developer Program**, then put your Team ID into Xcode
      signing settings for both the `ween` and `WeenWidget` targets (open
      `ios/ween.xcworkspace` after running `npx expo prebuild -p ios`).
- [ ] Create a **Firebase** project at console.firebase.google.com:
  - Enable Authentication → Email/Password provider.
  - Create a Firestore database.
  - Register an iOS app with bundle ID `com.fhthx.ween`, download
    `GoogleService-Info.plist`, place it at the repo root (gitignored).
  - `firebase login && firebase use --add` to generate `.firebaserc`.
  - `firebase deploy --only firestore:rules` once ready to go live.

## Testing against Firebase emulators (no live project needed)

```bash
firebase emulators:start --only auth,firestore
EXPO_PUBLIC_USE_FIREBASE_EMULATOR=1 npx expo start
```

## Project structure

- `src/app/` — expo-router screens (tabs, auth, substance detail)
- `src/firebase/` — Firebase init, auth, and Firestore collection helpers
- `src/services/` — CRUD operations over substances, intake logs, weaning plans, and the
  widget data bridge
- `src/types/` — shared TypeScript interfaces mirroring the Firestore schema
- `targets/widget/` — the WidgetKit extension (Swift), sharing data with the app via an
  App Group (`group.com.fhthx.ween`)
- `firestore.rules` — per-user data isolation
