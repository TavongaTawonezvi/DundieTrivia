# DundieTrivia — Server

The Express API behind DundieTrivia. It serves trivia questions from MongoDB Atlas and stores questions that users suggest.

## Running locally

**Prerequisites:** Node.js 18+ (tested on Node 22) and a MongoDB connection string.

The server's `package.json` is at the **repo root**, not in `server/`, so run every command from the root:

```bash
cd DundieTrivia          # repo root
npm install
npm run dev              # starts with nodemon (restarts on file changes)
# or
npm start                # plain node
```

The API listens on **http://localhost:5000** (the port is hardcoded in [index.js](index.js)).

### Environment variables

Create a `.env` file in the **repo root**. It is git-ignored, so never commit it.

```env
MONGO_URI=mongodb+srv://<user>:<password>@<cluster-host>/?retryWrites=true&w=majority&appName=Cluster0
```

To get the string, go to Atlas → your cluster → **Connect** → **Drivers** → Node.js. Your current IP must also be allowed under Atlas → **Network Access**.

A local MongoDB works too: `MONGO_URI=mongodb://localhost:27017`.

### Quick check

```bash
curl http://localhost:5000/api/questions/easy
```

If the request hangs for about 30 seconds and then fails, the database is unreachable. Check `MONGO_URI` and the Atlas IP allowlist.

## Dependencies

| Package | Purpose |
|---|---|
| `express` | HTTP server and routing. `express.json()` parses JSON request bodies. |
| `mongodb` | Official MongoDB Node.js driver. |
| `cors` | Allows the Vue dev server (a different origin/port) to call the API. |
| `dotenv` | Loads `.env` into `process.env`. |
| `nodemon` *(dev)* | Auto-restarts the server on file changes (`npm run dev`). |

## Project structure

```
server/
├── index.js                  # app setup: middleware, route mounting, listen on :5000
└── routes/api/questions.js   # all /api/questions routes and DB access
```

## Database

MongoDB database **`OfficeTrivia`** with two collections:

**`questions`**: the trivia questions served to the game.

```json
{
  "question_text": "What is the name of Angela's cat that Dwight kills?",
  "options": ["Sprinkles", "Bandit", "Princess Lady", "Garbage"],
  "correct_answer": "Sprinkles",
  "difficulty": "easy"
}
```

`difficulty` is one of `easy`, `medium` or `hard`.

**`recommendedQuestions`**: questions submitted by players for review.

```json
{ "question": "…", "answer": "…" }
```

## API reference

All routes are mounted under **`/api/questions`**.

### `GET /api/questions/random`

Returns **all** questions (every difficulty) as a JSON array. The client picks 5 at random.

### `GET /api/questions/easy` · `/medium` · `/hard`

Returns all questions with the matching `difficulty`.

```bash
curl http://localhost:5000/api/questions/hard
```

**Response:** `200 OK`

```json
[
  {
    "_id": "…",
    "question_text": "…",
    "options": ["…", "…", "…", "…"],
    "correct_answer": "…",
    "difficulty": "hard"
  }
]
```

### `POST /api/questions/users/recommended`

Stores a player-suggested question in `recommendedQuestions`.

```bash
curl -X POST http://localhost:5000/api/questions/users/recommended \
  -H "Content-Type: application/json" \
  -d '{"question": "Who started the fire?", "answer": "Dwight"}'
```

**Body:**

| Field | Type | Description |
|---|---|---|
| `question` | string | The suggested question |
| `answer` | string | Its answer |

**Response:** `201 Created` with an empty body.

## Known limitations

- **New DB connection per request:** each route opens a fresh `MongoClient` and never closes it. That's fine for local use, but it leaks connections under load. The fix is one shared client created at startup.
- **No error handling:** if the database is down, requests hang instead of returning an error status.
- **No input validation** on the `POST` route, so any body is accepted and stored.
- **Port is hardcoded** to 5000. Most hosting platforms need `process.env.PORT`.
