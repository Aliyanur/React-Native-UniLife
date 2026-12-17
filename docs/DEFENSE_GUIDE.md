# Final presentation and technical defense

## Presentation outline (8–10 minutes)

1. **Problem and users (45 sec):** Students manage deadlines, personal routines, and limited downtime across multiple tools.
2. **Product concept (45 sec):** UniLife brings tasks, lightweight discovery, quotes, and a short game into one student companion.
3. **Architecture (90 sec):** Expo Router root stack and tab layout; reusable UI; Context/reducer; service and utility modules; AsyncStorage.
4. **Feature walkthrough (3 min):** Home dashboard, task workflow, movie search/detail/favorite, quote save/share, game, profile and theme.
5. **Engineering choices (90 sec):** Async hydration, debounced/cancelled API search, sample mode without credentials, form validation, haptic/share/image picker.
6. **Quality and release (60 sec):** Tests, Expo commands, EAS preview/production profiles, and remaining device QA.
7. **Close (30 sec):** Summarize value and mention future scheduled reminders and notification support.

## Live demo sequence (about 5 minutes)

1. Launch the app and point out the animated splash and personalized dashboard.
2. Add a high-priority university task due in a few days; demonstrate validation by trying an empty title.
3. Mark it complete, edit it, filter tasks, then delete it.
4. Open Explore → Movies. Search a title, open details, favorite it, and return to Saved. If no key is configured, explain the visible sample mode and show offline title filtering.
5. Open Quotes, generate a new quote, save it, share it through the device share sheet, then show it in Saved.
6. Play Tic-Tac-Toe through a win (or draw), play again, and point out score and haptic feedback.
7. Pick a profile image, switch dark mode, force-close/reopen, and verify persisted settings, task, and favorites.
8. Briefly run `npm test` and show the curriculum map.

## Technical defense questions and suggested answers

**Why use Context and `useReducer`?**  Tasks and favorites are updated from several screens. A reducer centralizes predictable actions, while Context makes state and actions available without threading props through every route.

**How does persistence avoid overwriting saved values during startup?**  The store loads AsyncStorage on mount. The persistence effect writes only after the hydrated flag becomes true, so the initial placeholder state does not replace saved data.

**What happens if TMDB is unavailable or no API key exists?**  Without a key, the app uses a local sample catalogue and labels it as sample data. With a key, the service checks HTTP status, maps image URLs, and the screen displays loading and error states.

**Why separate `movieService` and `gameLogic` from screens?**  Service and deterministic game rules can be reasoned about and tested independently from layout and navigation.

**How do you keep movie search responsive?**  Search is debounced, stale effects are cancelled with an active flag, and the grid uses stable keys plus a small initial render window.

**How does the game determine a winner?**  `WIN_LINES` lists the eight rows, columns, and diagonals. The first occupied line with matching symbols is the winner; a full board without such a line is a draw.

**What does Expo Router contribute?**  It defines route files and nested layouts for the root stack, tabs, and Explore stack. It uses React Navigation primitives underneath while keeping the app's route structure colocated with screens.

**What is tested?**  Tests cover task validation, reducer-level CRUD and favorite toggles, TMDB normalization/errors and sample filtering, plus winner/draw/turn logic. Simulator, accessibility, and full-device QA remain release checks.

**Are reminders working notifications?**  No. The preference is persisted, but scheduled/push notification delivery is not implemented. Expo Notifications and permission flows are a clear follow-up.

**How are secrets handled?**  `.env` is ignored and `.env.example` contains only a placeholder. Expo public variables are embedded into a client bundle, so the TMDB key is not a server-side secret and should have appropriate provider restrictions.
