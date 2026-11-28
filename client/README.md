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

The API base URL is set once, as `API_URL` in [src/quizConfig.js](src/quizConfig.js) (currently `http://localhost:5000`). Change it there if the server runs elsewhere. Moving it to an env variable (`VUE_APP_API_URL`) is a planned improvement.

## Dependencies

| Package | Purpose |
|---|---|
| `vue` (3) | UI framework. Components use the Options API. |
| `vue-router` (4) | Client-side routing: `/` (the quiz) and `/about`. |
| `axios` | HTTP requests to the API. |
| `@fortawesome/fontawesome-free` | Icons. Imported in `main.js`, but no icons are currently used, and it accounts for most of the bundle size. |
| `core-js` | Polyfills injected by Babel. |
| `@fontsource/courier-prime`, `@fontsource/ibm-plex-sans` | Self-hosted fonts (typewriter headings, body text), bundled with the app instead of loaded from Google Fonts. |

### Theme

The "office paperwork" look (memo, manila folders, rubber stamps, highlighter, sticky note) is driven by colour tokens such as `paper`, `sheet`, `manila`, `ink`, `rule`, `stamp`, `approve`, `highlighter` and `sticky`:

- They're defined in [tailwind.config.js](tailwind.config.js).
- Their values are CSS variables in [src/assets/style.css](src/assets/style.css), with separate light and dark sets.
- Components use them directly (`bg-sheet`, `text-ink-muted`) and need no `dark:` variants. To restyle, change the variables.
- Shared classes (`.sheet`, `.folder-tab`, `.stamp`, `.btn-primary`, `.btn-secondary`, `.input`, `.label`) live in the same CSS file.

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
│   ├── App.vue              # page shell: header, <router-view>, footer (sticky-footer layout)
│   ├── quizConfig.js        # API URL, timer length, question count, scoring, difficulty labels
│   ├── assets/              # logos, gifs, style.css (Tailwind entry + shared .card/.btn classes)
│   └── components/
│       ├── QuizGame.vue         # game state machine: start → loading → question → results (or error)
│       ├── QuizStart.vue        # intro card + difficulty picker
│       ├── QuizQuestion.vue     # question card: timer ring, score, answers, feedback, Next
│       ├── AnswerOption.vue     # one answer button (idle / correct / wrong / dimmed)
│       ├── ProgressRing.vue     # circular progress, used for the timer and final score
│       ├── QuizResults.vue      # results with Score and Answers tabs
│       ├── QueryForm.vue        # "suggest a question" form (POST to API)
│       ├── Header.vue           # top bar, dark-mode toggle
│       ├── Footer.vue           # slim footer with disclaimer
│       ├── About.vue            # /about page (placeholder)
│       └── Leaderboard.vue      # not routed yet; kept for a future leaderboard
├── tailwind.config.js
└── vue.config.js
```

## How the game works

1. The player picks a difficulty and presses **Start quiz**. `QuizGame` fetches every question for that difficulty, shuffles them and takes **5** (no repeats within a game).
2. Each question has a **20-second timer**. Answering stops it and reveals the result: the correct answer is outlined green, a wrong pick red. The player presses **Next** to continue. Running out of time counts as no answer.
3. Scoring per question (all values live in `quizConfig.js`):

   | Difficulty | Correct | Time bonus (correct only) | Wrong / timeout |
   |---|---|---|---|
   | easy | 100 | up to 100 | 0 |
   | medium | 200 | up to 100 | 0 |
   | hard | 300 | up to 100 | 0 |

   The time bonus shrinks linearly from 100 (instant answer) to 0 (timer ran out).
4. After 5 questions, the results screen shows the score with a breakdown (**Score** tab) and a review of every question (**Answers** tab), followed by the suggest-a-question form.
5. If the API can't be reached, an error card with **Try again** is shown instead of loading forever.

## Known issues

- `About` is an empty placeholder, and the leaderboard is hidden until it has a backend.
- More open items are listed in [to-do.txt](to-do.txt).
