<template>
  <QuizStart v-if="phase === 'start'" :initial-difficulty="difficulty" @start="startGame" />

  <section v-else-if="phase === 'loading'" class="sheet flex min-h-[20rem] flex-col items-center justify-center gap-4 p-8" aria-busy="true">
    <div class="h-10 w-10 animate-spin rounded-full border-4 border-rule border-t-ink"></div>
    <p class="font-mono text-sm text-ink-muted">Pulling the files…</p>
  </section>

  <section v-else-if="phase === 'error'" class="sheet flex min-h-[20rem] flex-col items-center justify-center gap-3 p-8 text-center" role="alert">
    <div class="mb-2 -rotate-6"><span class="stamp text-stamp">Error</span></div>
    <p class="font-mono text-lg font-bold">Couldn't load questions</p>
    <p class="max-w-md text-sm text-ink-muted">{{ errorMessage }}</p>
    <div class="mt-3 flex gap-3">
      <button type="button" class="btn-primary" @click="startGame(difficulty)">Try again</button>
      <button type="button" class="btn-secondary" @click="phase = 'start'">Back</button>
    </div>
  </section>

  <QuizQuestion
    v-else-if="phase === 'question'"
    :key="index"
    :question="currentQuestion"
    :index="index"
    :total="questions.length"
    :score="score"
    :streak="streak"
    :remaining-ms="remainingMs"
    :round-ms="roundMs"
    :result="currentResult"
    @answer="answer"
    @next="next"
  />

  <QuizResults
    v-else
    :results="results"
    :difficulty="difficulty"
    @play-again="startGame(difficulty)"
    @change-difficulty="phase = 'start'"
  />
</template>

<script>
import axios from 'axios'
import QuizStart from './QuizStart.vue'
import QuizQuestion from './QuizQuestion.vue'
import QuizResults from './QuizResults.vue'
import { API_URL, QUESTIONS_PER_GAME, ROUND_SECONDS, MAX_TIME_BONUS, basePointsFor, shuffle } from '../quizConfig'

const ROUND_MS = ROUND_SECONDS * 1000
const TICK_MS = 250

// The game is a small state machine: exactly one `phase` is active at a time.
//   start → loading → question (×N) → results
//                ↘ error ↗ (retry)
export default {
  name: 'QuizGame',
  components: { QuizStart, QuizQuestion, QuizResults },
  data() {
    return {
      phase: 'start', // 'start' | 'loading' | 'error' | 'question' | 'results'
      difficulty: 'random',
      errorMessage: '',
      questions: [],
      index: 0,
      results: [], // one entry per answered question: { question, selected, correct, base, bonus }
      roundMs: ROUND_MS,
      remainingMs: ROUND_MS,
      deadline: 0,
      timerId: null,
    }
  },
  computed: {
    currentQuestion() {
      return this.questions[this.index]
    },
    // The result for the current question, or null if it hasn't been answered yet.
    currentResult() {
      return this.results[this.index] ?? null
    },
    score() {
      return this.results.reduce((sum, r) => sum + r.base + r.bonus, 0)
    },
    // Number of correct answers in a row, counting back from the latest.
    streak() {
      let count = 0
      for (let i = this.results.length - 1; i >= 0 && this.results[i].correct; i--) count++
      return count
    },
  },
  beforeUnmount() {
    this.stopTimer()
  },
  methods: {
    async startGame(difficulty) {
      this.stopTimer()
      this.difficulty = difficulty
      this.phase = 'loading'
      try {
        const { data } = await axios.get(`${API_URL}/api/questions/${difficulty}`, { timeout: 15000 })
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error('No questions were found for this difficulty.')
        }
        // Shuffle then take the first N, so no question repeats within a game.
        this.questions = shuffle(data).slice(0, QUESTIONS_PER_GAME)
        this.index = 0
        this.results = []
        this.phase = 'question'
        this.startRound()
      } catch (error) {
        this.errorMessage = error.response
          ? `The server responded with an error (${error.response.status}).`
          : error.request
            ? 'The server could not be reached. Is the API running on port 5000?'
            : error.message
        this.phase = 'error'
      }
    },
    startRound() {
      this.stopTimer()
      this.deadline = Date.now() + ROUND_MS
      this.remainingMs = ROUND_MS
      this.timerId = setInterval(this.tick, TICK_MS)
    },
    tick() {
      // Derive time left from a fixed deadline rather than counting ticks,
      // because setInterval drifts and is throttled in background tabs.
      this.remainingMs = Math.max(0, this.deadline - Date.now())
      if (this.remainingMs === 0) this.answer(null)
    },
    stopTimer() {
      clearInterval(this.timerId)
      this.timerId = null
    },
    // `option` is the chosen answer, or null when the timer ran out.
    answer(option) {
      if (this.currentResult) return // already answered
      this.stopTimer()
      this.remainingMs = Math.max(0, this.deadline - Date.now())

      const question = this.currentQuestion
      const correct = option !== null && option === question.correct_answer
      this.results.push({
        question,
        selected: option,
        correct,
        base: correct ? basePointsFor(question.difficulty) : 0,
        bonus: correct ? Math.round((MAX_TIME_BONUS * this.remainingMs) / ROUND_MS) : 0,
      })
    },
    next() {
      if (this.index < this.questions.length - 1) {
        this.index++
        this.startRound()
      } else {
        this.phase = 'results'
      }
    },
  },
}
</script>
