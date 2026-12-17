# UniLife curriculum map — 15 weeks

| Week | Course topic | Demonstration in UniLife |
|---|---|---|
| 1 | React Native foundations, JS, project setup | Expo SDK 58 app, JavaScript source, reusable `src/` layout, iOS/Android Expo targets. |
| 2 | JSX, functional components, props | `Button`, `Card`, `Header`, `Field`, `Pill`, `MoviePoster`, `TaskRow`, and `Stat` components compose screen UI. |
| 3 | State and mobile styling | Hooks update the task filters, quote, game, and modal; StyleSheet and shared `useColors` theme styles respond to light/dark mode. |
| 4 | Events, forms, lists | Press events and TextInput power task CRUD; FlatList renders task and movie collections; validation provides inline feedback. |
| 5 | Effects and async data | AsyncStorage hydration and debounced movie fetch use `useEffect`, cancellation flags, loading, error, and empty states. |
| 6 | Movie search app | `MoviesScreen`, reusable `MovieCard`, search field, TMDB integration, sample fallback, and movie details route. |
| 7 | Navigation architecture | Expo Router root stack, nested Explore stack, and bottom tabs provide screen transitions and scalar route parameters. Expo Router is built on React Navigation. |
| 8 | Mobile Tic-Tac-Toe | Game screen uses `gameLogic.js` for turns, winning lines, draw detection, restart, and score updates. |
| 9 | Local data and device capability | AsyncStorage stores profile, tasks, favorites, and preferences; Image Picker selects an avatar, Haptics responds to moves, and native Share shares quotes. |
| 10 | API integration and data-driven UI | `movieService.js` isolates TMDB requests, normalizes results, and translates HTTP/API failures into useful messages. |
| 11 | Context, reducers, custom hooks | `AppContext` + `useReducer` supplies app-wide actions; `useTasks`, `useFavorites`, `useTheme`, `useMovies`, and `useStorage` package repeated state behavior. |
| 12 | Responsive UI, images, animation | Movie grid switches columns based on window width; remote posters use image components; splash uses Animated and game interaction uses haptics. |
| 13 | Testing, debugging, performance | Jest covers validation, reducer flows, movie fallback/error mapping, and game rules; list keys, initial render limits, and memoized filtering are used where relevant. |
| 14 | Capstone build and release preparation | Modular app structure, README, env example, EAS profiles, and installation/release steps. |
| 15 | Demo and assessment | This map and `DEFENSE_GUIDE.md` provide feature walkthrough, demo sequence, architecture explanation, and defense answers. |

## Suggested assessment evidence

- Show task create/edit/toggle/delete and explain the reducer action flow.
- Search a live TMDB title when configured; otherwise point out the sample-catalogue disclosure.
- Save a movie and quote, restart the app, and show persisted favorites.
- Play a win and a draw; open `gameLogic.js` and its tests.
- Switch themes, choose an avatar, share a quote, and explain the Expo device APIs.
- Run `npm test` and show the tests in `tests/core.test.js`.
