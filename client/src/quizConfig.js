// Game settings in one place, so tuning the game doesn't mean hunting through components.

export const API_URL = 'http://localhost:5000'

export const QUESTIONS_PER_GAME = 5
export const ROUND_SECONDS = 20

// Points for a correct answer, by question difficulty. Wrong answers and timeouts score 0.
export const BASE_POINTS = { easy: 100, medium: 200, hard: 300 }
// Answering instantly earns the full bonus; it shrinks linearly to 0 as the timer runs out.
export const MAX_TIME_BONUS = 100

export const DIFFICULTIES = [
  { value: 'random', title: 'Random', subtitle: 'A mix of every difficulty' },
  { value: 'easy', title: 'Assistant to the Regional Manager', subtitle: 'Easy' },
  { value: 'medium', title: 'Assistant Regional Manager', subtitle: 'Medium' },
  { value: 'hard', title: 'Regional Manager', subtitle: 'Hard' },
]

export function basePointsFor(difficulty) {
  return BASE_POINTS[difficulty] ?? BASE_POINTS.easy
}

// Fisher–Yates shuffle: returns a new array, every ordering equally likely.
export function shuffle(items) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
