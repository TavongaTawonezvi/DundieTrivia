# DundieTrivia — Client

The Vue 3 frontend for DundieTrivia, a timed multiple-choice trivia game about *The Office*.

## Running locally

**Prerequisites:** Node.js 18+ (tested on Node 22), and the [server](../server/README.md) running on `http://localhost:5000`.

```bash
cd client
npm install
npm run serve
```

Open the URL it prints, usually **http://localhost:8080**. The page hot-reloads as you edit.

> The game fetches questions as soon as the page loads. If the server isn't running, you'll be stuck on "Loading questions…". Check the browser console for a network error.

### Other scripts

| Command | What it does |
|---|---|
| `npm run serve` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run lint` | ESLint check and auto-fix |

### API URL

The API base URL is **hardcoded** as `http://localhost:5000` in two places:

- [src/App.vue](src/App.vue): `GET /api/questions/{level}`
- [src/components/QueryForm.vue](src/components/QueryForm.vue): `POST /api/questions/users/recommended`

Change both if the server runs elsewhere. Moving this to an env variable (`VUE_APP_API_URL` in a `.env` file) is a planned improvement.

## Dependencies

| Package | Purpose |
|---|---|
| `vue` (3) | UI framework. Components use the Options API. |
| `vue-router` (4) | Client-side routing for `/about` and `/leaderboard`. |
| `axios` | HTTP requests to the API. |
| `@fortawesome/fontawesome-free` | Icons. Imports the full icon set, which accounts for most of the bundle size. |
| `core-js` | Polyfills injected by Babel. |

**Dev tooling:**

| Package | Purpose |
|---|---|
| `@vue/cli-service` + plugins | Vue CLI 5 (webpack-based) build and dev server, Babel, ESLint |
| `tailwindcss`, `postcss`, `autoprefixer` | Utility-first CSS. Dark mode uses the `class` strategy. |
| `eslint`, `eslint-plugin-vue` | Linting (config lives in `package.json`). |

Vue CLI is in maintenance mode. New Vue projects use **Vite** instead, so migrating would be a reasonable future upgrade.

## Project structure

```
client/
├── public/index.html        # HTML shell and the dark/light theme bootstrap script
├── src/
│   ├── main.js              # creates the app and registers the router
│   ├── App.vue              # game state and logic: fetching, rounds, scoring
│   ├── assets/              # logos, gifs, style.css (Tailwind entry)
│   └── components/
│       ├── Header.vue           # nav bar, dark-mode toggle
│       ├── GameSettings.vue     # difficulty picker, emits `start-game`
│       ├── QuestionHeader.vue   # displays the current question
│       ├── ProgressBar.vue      # 5-second round timer, emits `time-up`
│       ├── AnswerOptionBox.vue  # one answer option, highlights right/wrong
│       ├── ScoreCarousel.vue    # score and win streak
│       ├── QueryForm.vue        # "suggest a question" form (POST to API)
│       ├── About.vue            # /about page (placeholder)
│       ├── Leaderboard.vue      # /leaderboard page (placeholder)
│       └── Footer.vue
├── tailwind.config.js
└── vue.config.js
```

## How the game works

1. On load (or when a difficulty is picked in `GameSettings`), `App.vue` fetches every question for that difficulty and picks **5 at random**.
2. Each question gets a **5-second timer** (`ProgressBar`). Running out of time skips to the next question.
3. Picking an answer reveals the correct one for 2 seconds, updates the score, then advances.
4. Scoring per question:

   | Difficulty | Correct | Wrong |
   |---|---|---|
   | easy | +10 | −15 |
   | medium | +20 | −10 |
   | hard | +30 | −5 |

5. After 5 questions the game-over screen shows the score and the suggest-a-question form.

## Known issues

- **Easy wrong-answer bug:** the code does `score -= -15`, so a wrong easy answer *adds* 15 points instead of subtracting.
- **Starting a new game doesn't reset** `currentGame` or `currentQuestionIndex`, so the second game carries over state from the first.
- **Random picks can repeat** the same question within a game.
- `About` and `Leaderboard` pages are empty placeholders.
- More open items are listed in [to-do.txt](to-do.txt).
