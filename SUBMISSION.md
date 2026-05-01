# BWStory — Discover & Profile screens

Submission for the BWStory mobile app test assignment.

---

## 1. Implemented screens

Two screens were built, referencing the BWStory app on the Play Store:

### Discover screen
- App-style header with greeting and notifications bell (with unread dot)
- Search bar with filter button
- Horizontally scrollable category chips: For You, Business, Tech, Politics, Sports, Entertainment, Health
- **Featured story** hero card with gradient overlay, category badge, author avatar, and read-time / freshness meta
- **Trending now** horizontal carousel with rank badges and view counts
- **Latest stories** vertical list (image thumb + title + meta + bookmark button) — automatically filters by the selected category

### Profile screen
- Dark-gradient hero card with avatar, name, handle, bio, "Edit profile" + share buttons
- Stats row: Saved · Reading · Following
- Three grouped sections, each in a clean card surface:
  - **Activity** — Saved articles, Reading history, Downloads
  - **Preferences** — Push notifications (toggle), Dark mode (toggle), Language, Reading size
  - **Support** — Help center, Privacy policy, Terms of service, About BWStory
- Destructive **Log out** row with iOS-style confirmation dialog

Both screens share a bottom-tab navigator (Discover · Search · Saved · Profile) with platform-aware safe-area handling.

---

## 2. Build artifacts

### Android APK
- **Build page (also has Install button + QR):**
  https://expo.dev/accounts/kartikay123/projects/bwstory-app/builds/0a23c74d-429f-47b1-a2ad-dccadbda0362
- The "Install" button on that page gives a direct `.apk` download.

### iOS IPA
- Built on the EAS `preview` profile. Build page link will be on the project's build dashboard:
  https://expo.dev/accounts/kartikay123/projects/bwstory-app/builds

> The brief allows Firebase / Supabase backend "if needed". Since both screens are read-only, the data layer is mocked in `src/data/mockData.ts` for deterministic demoing. Swapping in a real backend is a one-file change (the component contracts stay the same).

---

## 3. Installation instructions

### Install the Android APK on a phone (fastest path)

1. Open the build URL above on the **Android phone's** browser.
2. Tap the green **Install** button — the `.apk` downloads.
3. Open the download from the notification shade.
4. If Android shows *"For your security, your phone is not allowed to install unknown apps from this source"*, tap **Settings**, enable **Allow from this source**, go back, then **Install**.
5. Launch **BWStory** from the app drawer.

### Install the iOS build

The `preview` profile is configured for the iOS Simulator (no Apple Developer account required). Install path:

```bash
# Drag the .app file (extracted from the .tar.gz) onto a running iOS Simulator,
# or use:
xcrun simctl install booted ~/Downloads/BWStory.app
```

For a real-device IPA, rebuild with `eas build --platform ios --profile production` after attaching an Apple Developer account.

### Run the source from scratch

```bash
git clone <repo-url> bwstory-app
cd bwstory-app
npm install
npm start                    # Expo dev server
# then press `a` for Android, `i` for iOS, or scan the QR with Expo Go
```

Requirements: Node 18+, npm 9+, and either the Expo Go app on your phone or Android Studio / Xcode.

### Re-build the APK / IPA

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview      # APK
eas build --platform ios --profile preview          # IPA (simulator)
eas build --platform all --profile preview          # both
```

EAS prints a download URL for each artifact when the build finishes (~10 min each).

---

## 4. Ideas to improve it further

**UX / product**
- Story Detail screen with reader mode, font-size control, and text-to-speech.
- Pull-to-refresh and skeleton loaders on Discover.
- Personalized "For You" ranking based on tapped categories and read history.
- Saved articles available offline (`expo-file-system` + a small SQLite cache).
- Onboarding flow: pick favorite topics, pick reading goal.
- Push notifications for breaking news (`expo-notifications`).
- Native share-sheet integration on each story.
- Haptic feedback on bookmark / category change (`expo-haptics`).

**Data / backend**
- Replace mock data with **Supabase** (Postgres + RLS + realtime) or **Firebase Firestore**. Schema: `stories`, `categories`, `users`, `bookmarks`, `read_history`.
- Add **TanStack Query** (`react-query`) for caching, retries, and optimistic UI on bookmark toggles.
- Add server-side full-text search powering the Search tab.

**Quality**
- Component snapshot tests with `jest-expo` and `@testing-library/react-native`.
- Detox or Maestro end-to-end smoke test that opens both screens and exercises key interactions.
- Storybook for the design system (`CategoryChip`, `FeaturedStoryCard`, etc.).
- Sentry for crash reporting and performance traces.
- ESLint + Prettier with `eslint-config-expo`.

**Performance**
- Replace `<Image>` with `expo-image` for blurhash placeholders, memory caching, and progressive loading.
- Convert the Latest Stories `ScrollView`-with-`map` into a paginated `FlatList` once the list grows.
- Code-split heavy screens (Profile settings sheets, future Detail screen) via lazy imports.

**Accessibility**
- Add `accessibilityRole`, `accessibilityLabel`, and dynamic-type scaling on every interactive element.
- Audit color contrast — the `textSubtle` over `bgMuted` pairing at the `caption` size is borderline against WCAG AA.
- Reduced-motion support for the gradient hero animation (when added).

**Platform polish**
- Replace the default Expo icon and splash with brand artwork.
- Per-platform header behavior (large-title style on iOS).
- Verify gesture insets on Android 14+ (edge-to-edge is already enabled in `app.json`).
- True dark theme — the toggle is wired in Profile but does not yet repaint the tree; add a `ThemeProvider` over `theme/index.ts` and switch on it.

---

## 5. Source code

The full source is included in this submission. Key files:

```
App.tsx                        # entry: SafeAreaProvider + StatusBar + RootTabs
app.json                       # Expo config (name, bundle id, splash, icons)
eas.json                       # EAS build profiles incl. APK output
src/
  theme/index.ts               # design tokens
  types/index.ts               # Story, Category, UserProfile types
  data/mockData.ts             # 8 stories + 7 categories + user profile
  components/
    CategoryChip.tsx
    FeaturedStoryCard.tsx
    SectionHeader.tsx
    SettingsRow.tsx
    StatPill.tsx
    StoryListItem.tsx
    TrendingCard.tsx
  navigation/RootTabs.tsx      # bottom-tab navigator
  screens/
    DiscoverScreen.tsx
    ProfileScreen.tsx
```

Tech stack: **Expo SDK 54** · **React Native 0.81** · **React 19** · **TypeScript 5.9** · **React Navigation 7**.
