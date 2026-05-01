# BWStory — Discover & Profile

A two-screen mobile app (Discover + Profile) built with **React Native + Expo (SDK 54)** and **TypeScript**, referencing the BWStory news app on the Play Store. Designed to compile cleanly into both an Android APK and an iOS IPA via EAS Build.

## Screens

### Discover
- Greeting + display title
- Notifications icon with unread dot
- Search bar with filter button
- Horizontally scrollable category chips (For You, Business, Tech, Politics, Sports, Entertainment, Health)
- Featured story hero card with gradient overlay, category badge, author, read time
- "Trending now" horizontal carousel with rank badges and view counts
- "Latest stories" list — image thumb + title + meta + bookmark; filters by selected category

### Profile
- Header with settings icon
- Hero card with dark gradient background, large avatar, name, handle, bio, "Edit profile" + share buttons
- Stats row: Saved · Reading · Following
- Activity section: Saved articles, Reading history, Downloads
- Preferences section: Push notifications (toggle), Dark mode (toggle), Language, Reading size
- Support section: Help center, Privacy policy, Terms of service, About BWStory
- Destructive "Log out" row with confirmation dialog
- Bottom tabs: Discover · Search · Saved · Profile (Search/Saved are placeholders)

## Project structure

```
.
├── App.tsx                       # SafeAreaProvider + StatusBar + RootTabs
├── app.json                      # Expo config (name, bundle id, splash, icons)
├── eas.json                      # EAS Build profiles incl. APK output
├── package.json
├── tsconfig.json
├── assets/                       # Icon, adaptive icon, splash, favicon
└── src/
    ├── theme/
    │   └── index.ts              # Color tokens, spacing, typography, radii, shadow
    ├── types/
    │   └── index.ts              # Story, Category, UserProfile types
    ├── data/
    │   └── mockData.ts           # 8 stories + 7 categories + user profile
    ├── components/
    │   ├── CategoryChip.tsx
    │   ├── FeaturedStoryCard.tsx
    │   ├── SectionHeader.tsx
    │   ├── SettingsRow.tsx
    │   ├── StatPill.tsx
    │   ├── StoryListItem.tsx
    │   └── TrendingCard.tsx
    ├── navigation/
    │   └── RootTabs.tsx          # Bottom tab navigator
    └── screens/
        ├── DiscoverScreen.tsx
        └── ProfileScreen.tsx
```

## Installation

Requirements: **Node 18+**, **npm 9+**, and either the Expo Go app (for quick preview) or Android Studio / Xcode (for a local build).

```bash
# 1. Install dependencies
npm install

# 2. Start the Expo dev server
npm start

# 3. Open on a device
#    - Scan the QR code with Expo Go (Android) or the Camera app (iOS)
#    - or press `a` for Android emulator, `i` for iOS simulator, `w` for web
```

Run on a specific platform:
```bash
npm run android       # Android emulator / connected device
npm run ios           # iOS simulator (macOS only)
npm run web           # Browser (limited fidelity)
```

## Building the APK and IPA

The simplest way to produce installable artifacts is **EAS Build**, which runs the build in the cloud and gives you a download link — no local Android Studio / Xcode setup required.

### One-time setup
```bash
npm install -g eas-cli         # if not already installed
eas login                      # log in with your Expo account
eas init                       # links this project to your Expo account
                               # (writes "extra.eas.projectId" into app.json)
```

### Build the Android APK
```bash
eas build --platform android --profile preview
```
This uses the `preview` profile in `eas.json`, which is configured to output an `.apk` (rather than the default `.aab`) for easy side-loading. When the build finishes (≈10 min), EAS prints a download URL.

For a production-flavored APK with auto-incrementing version code:
```bash
eas build --platform android --profile production-apk
```

### Build the iOS IPA
```bash
eas build --platform ios --profile preview
```
For a simulator-only build (no Apple Developer account needed) the `preview` profile sets `ios.simulator: true`. For a real-device IPA:
```bash
eas build --platform ios --profile production
```
This requires an Apple Developer account; EAS will guide you through credential setup interactively.

### Build both at once
```bash
eas build --platform all --profile preview
```

### Local builds (alternative, if you don't want to use EAS)
```bash
npx expo prebuild               # generates the native android/ and ios/ folders
npx expo run:android            # requires Android Studio + SDK
npx expo run:ios                # requires Xcode (macOS)
```
For a release APK locally:
```bash
cd android && ./gradlew assembleRelease
# Output: android/app/build/outputs/apk/release/app-release.apk
```

## Verifying the build before EAS

A quick smoke test that the bundle compiles without actually building the binary:
```bash
npx tsc --noEmit                                # type-check
npx expo export --platform android --output-dir /tmp/out  # bundle for Android
npx expo export --platform ios --output-dir /tmp/out      # bundle for iOS
```
Both should complete with no errors.

## Tech notes & decisions

- **Mocked data** — All stories, categories, and the user profile live in `src/data/mockData.ts`. The brief said Firebase/Supabase only "if needed"; for two read-only screens, mock data keeps the demo small and deterministic. Swapping in a real backend later only requires replacing the import in `DiscoverScreen.tsx` / `ProfileScreen.tsx` with a fetch hook — the component contracts stay the same.
- **Theme system** — All colors, spacing, radii, typography, and shadow tokens are centralized in `src/theme/index.ts`, so a future design refresh or dark-mode pass touches one file.
- **Navigation** — `@react-navigation/bottom-tabs` v7. Search and Saved tabs are intentional placeholders, scoped out of the brief.
- **Icons** — `@expo/vector-icons` (Ionicons set), bundled into the binary, no network required.
- **Images** — Stories use Unsplash URLs and avatars use Pravatar; both are CDN-cached and fine for a demo. For production, switch to your own asset host.
- **New Architecture** — Enabled (`newArchEnabled: true`) by default in SDK 54.

## Ideas to improve it further

**UX / product**
- Story Detail screen with reader mode, font-size control, and text-to-speech.
- Pull-to-refresh and skeleton loaders on Discover.
- Personalized "For You" ranking based on tapped categories and read history.
- Saved articles available offline (local cache via `expo-file-system`).
- Rich onboarding: pick favorite topics, pick reading goal.
- Push notifications for breaking news (`expo-notifications`).
- Share sheet integration on each story.
- Haptic feedback on bookmark / category change (`expo-haptics`).

**Data / backend**
- Replace mock data with **Supabase** (Postgres + RLS + realtime) or **Firebase Firestore**. Schema: `stories`, `categories`, `users`, `bookmarks`, `read_history`.
- Add `react-query` (TanStack Query) for caching, retries, and optimistic UI on bookmark toggles.
- Add server-side full-text search on the search tab.

**Quality**
- Component snapshot tests with `jest-expo` and `@testing-library/react-native`.
- Detox / Maestro end-to-end smoke test that opens both screens and taps key interactions.
- Storybook for the design system (`CategoryChip`, `FeaturedStoryCard`, etc.).
- Sentry for crash reporting.
- ESLint + Prettier with `eslint-config-expo`.

**Performance**
- Replace `<Image>` with `expo-image` for blurhash placeholders, memory caching, and progressive loading.
- Convert the Latest Stories `ScrollView` map into a `FlatList` once it's paginated.
- Code-split heavy screens (Profile settings sheets, etc.) via `react-native-lazy-import`.

**Accessibility**
- Add `accessibilityRole`, `accessibilityLabel`, and dynamic type scaling on every interactive element.
- Audit color contrast — the `textSubtle` / `bgMuted` pairing is borderline at the `caption` size.
- Reduce-motion respect for the gradient hero animation (when added).

**Platform polish**
- Real adaptive icon and splash screen art (current ones are Expo defaults).
- Per-platform header behavior (large title style on iOS).
- Edge-to-edge support is enabled — verify gesture insets on Android 14+.

## What to send (per brief)

- ✅ Two implemented screens (Discover, Profile) — runnable today via `npm start`
- ✅ Source code — this repository
- ✅ Installation instructions — above
- ✅ Improvement ideas — above
- ⏳ Android APK — produced by `eas build --platform android --profile preview`
- ⏳ iOS IPA — produced by `eas build --platform ios --profile preview`
- 📎 CV / Availability / Portfolio — supplied separately by the candidate

## License

MIT.
# BlackCofferAssign
