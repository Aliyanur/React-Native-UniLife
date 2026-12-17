# UniLife — Student Companion

UniLife is a React Native app for university students to plan coursework, find a movie, save motivating quotes, and take a short game break. It was built as a React Native capstone for Almaty Management University.

## Features

- Dashboard with completion progress, next tasks, quick actions, and a daily quote.
- Task manager with create, edit, complete, delete, search, category/status filters, priorities, due dates, and validation.
- Movie discovery and detail views. TMDB is used when configured; a clearly labeled sample catalogue works offline without a key.
- Quotes with random selection, local favorites, and native share sheet.
- Two-player Tic-Tac-Toe with turn/win/draw logic, score tracking, restart, and haptic feedback.
- Favorites for movies and quotes; student profile and avatar picker.
- Light/dark appearance, local preferences, and clear-data confirmation.
- AsyncStorage persistence for profile, tasks, favorites, theme, and preferences.

## Stack and architecture

- Expo SDK 58, React Native, JavaScript, JSX, Hooks, and StyleSheet.
- Expo Router file-based stacks and bottom tabs (built on React Navigation).
- Context API and `useReducer` in `src/context/AppContext.js` provide shared app state.
- AsyncStorage persistence is hydrated before the app leaves the animated splash screen.
- `src/services/movieService.js` owns TMDB calls and sample fallback. Screen components own loading, error, and empty states.
- `src/utils/gameLogic.js` and `validation.js` isolate deterministic rules from presentation.
- Reusable controls live in `src/components/common/UI.js`; design tokens and light/dark colors are in `src/styles/theme.js`.
- Custom hooks: `useTasks`, `useFavorites`, `useTheme`, `useMovies`, and `useStorage`.

## Requirements

- Node.js 20 or newer and npm.
- Expo Go for a quick device preview; a development build is recommended for native modules and release checks.
- Optional TMDB API key for live movie search.

## Install and run

```bash
npm install
npm start
```

Scan the QR code with Expo Go, or run `npm run ios` / `npm run android` with the corresponding simulator/device tooling installed. To preview the same React Native screens in a browser, run `npm run web`. The capstone app remains an Expo React Native project for iOS and Android.

## Movie API configuration

1. Copy `.env.example` to `.env`.
2. Create a TMDB API key in your TMDB account and set `EXPO_PUBLIC_TMDB_API_KEY` in `.env`.
3. Restart Expo with `npx expo start --clear`.

The key is bundled into the client app and should be treated as public; do not put a privileged secret in this variable. TMDB branding and attribution requirements apply when using the service. Without a key, local sample movies and title filtering remain available and the UI says that the catalogue is offline.

## Tests and checks

```bash
npm test
npx expo lint
npx expo-doctor
```

Tests cover task validation, reducer task/favorite flows, movie service normalization and API errors, and Tic-Tac-Toe rules. Run the app on both a simulator and a physical device before submission; no device execution is implied by these source-level checks.

## Release preparation

```bash
npx eas-cli@latest build --platform all --profile preview
npx eas-cli@latest build --platform all --profile production
```

First install EAS CLI, sign in, and configure the Expo project. For store submissions, complete the Apple/Google developer account setup and review each store's required metadata and privacy disclosures. The app does not schedule local or push notifications yet; the reminders switch records a preference only.

## Free browser link (GitHub Pages)

The repository is public, so its static Expo web build can be hosted on GitHub Pages at no hosting cost. The workflow in `.github/workflows/deploy-pages.yml` exports the same React Native screens and deploys on every push to `main`. The expected site URL is `https://aliyanur.github.io/React-Native-UniLife/` after the first successful deployment.

One-time repository setup: open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After that, pushes to `main` deploy automatically; check **Actions** for the build/deploy result. The app uses the `/React-Native-UniLife` asset base path required by the project Pages URL. GitHub Pages on GitHub Free is available for public repositories; this does not provide an always-on native iOS/Android app server.

## Project structure

```text
src/
  app/                 Expo Router layouts and route files
  components/common/   Reusable mobile UI components
  context/             Global reducer, persistence, and context hooks
  hooks/               Movie and storage hooks
  screens/             Screen implementations
  services/            TMDB client
  styles/              Theme tokens
  utils/               Constants, validation, game rules
tests/                 Jest tests
docs/                  Curriculum and presentation/defense materials
```

## Screenshots

Add device screenshots here after the live demo (for example, `docs/screenshots/home.png`, `tasks.png`, and `discover.png`). No emulator screenshots are checked in yet.

## Known limitations and next steps

- Live movie discovery requires the user's TMDB key and an internet connection.
- Sample posters need network access to load remote images; the app shows a local poster placeholder when no image URL is available.
- Task reminders are preferences only; add Expo Notifications if scheduled notifications are required.
- Profile editing currently changes the name and avatar; major/year/email are display fields.
- Run simulator/device QA, accessibility checks, and the complete release signing workflow before store release.

## Suggested GitHub history

Use small commits such as `feat: add persistent task manager`, `feat: integrate movie discovery`, `feat: add quotes and tic-tac-toe`, `test: cover app rules`, and `docs: add capstone defense guide`. Keep `.env` out of commits and use GitHub Actions to run `npm test` on pull requests.
