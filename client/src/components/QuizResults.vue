<template>
  <div class="space-y-10">
    <section>
      <div class="flex gap-1" role="tablist">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          role="tab"
          :aria-selected="tab === t.id"
          class="folder-tab transition-colors"
          :class="tab === t.id ? 'border-rule bg-manila' : 'border-transparent text-ink-muted hover:text-ink'"
          @click="tab = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <div class="sheet -mt-px rounded-tl-none">
        <div class="flex flex-wrap justify-between gap-2 border-b border-dashed border-rule bg-manila/50 px-6 py-3 font-mono text-sm sm:px-8">
          <span class="font-bold">Performance review</span>
          <span class="text-ink-muted">{{ difficultyLabel }}</span>
        </div>

        <!-- Score tab -->
        <div v-if="tab === 'score'" role="tabpanel" class="grid gap-10 p-6 sm:grid-cols-2 sm:p-8">
          <div class="flex flex-col items-center justify-center gap-2 text-center">
            <p class="font-mono text-6xl font-bold tabular-nums">{{ correctCount }}/{{ total }}</p>
            <p class="text-sm text-ink-muted">correct answers</p>
            <div class="mt-4 -rotate-6">
              <span class="stamp" :class="grade.className">{{ grade.text }}</span>
            </div>
          </div>

          <div class="flex flex-col justify-center gap-6">
            <!-- Ledger with dotted leaders -->
            <dl class="space-y-2 font-mono text-sm">
              <div class="flex items-baseline gap-2">
                <dt>Correct answers</dt>
                <span class="flex-1 border-b border-dotted border-ink-muted/60" aria-hidden="true"></span>
                <dd class="tabular-nums">{{ basePoints }}</dd>
              </div>
              <div class="flex items-baseline gap-2">
                <dt>Time bonus</dt>
                <span class="flex-1 border-b border-dotted border-ink-muted/60" aria-hidden="true"></span>
                <dd class="tabular-nums">{{ bonusPoints }}</dd>
              </div>
              <div class="flex items-baseline gap-2 border-t-2 border-ink pt-2 text-base font-bold">
                <dt>Total</dt>
                <span class="flex-1" aria-hidden="true"></span>
                <dd class="tabular-nums">{{ score }} <span class="text-sm font-normal text-ink-muted">/ {{ maxScore }}</span></dd>
              </div>
            </dl>
            <div class="flex flex-wrap gap-3">
              <button type="button" class="btn-primary flex-1" @click="$emit('play-again')">Play again</button>
              <button type="button" class="btn-secondary flex-1" @click="$emit('change-difficulty')">Change level</button>
            </div>
          </div>
        </div>

        <!-- Answers tab: graded like a marked test -->
        <ol v-else role="tabpanel" class="divide-y divide-dashed divide-rule">
          <li v-for="(r, i) in results" :key="i" class="flex gap-4 px-6 py-5 sm:px-8">
            <span
              class="w-6 shrink-0 font-mono text-2xl font-bold leading-none"
              :class="r.correct ? 'text-approve' : 'text-stamp'"
            >
              <span aria-hidden="true">{{ r.correct ? '✓' : '✗' }}</span>
              <span class="sr-only">{{ r.correct ? 'Correct' : 'Incorrect' }}</span>
            </span>
            <div class="space-y-1.5">
              <p class="font-mono text-xs text-ink-muted">Question {{ i + 1 }}</p>
              <p class="font-semibold">{{ r.question.question_text }}</p>
              <template v-if="r.correct">
                <p class="text-sm">
                  <mark class="bg-highlighter px-1 text-ink">{{ r.selected }}</mark>
                  <span class="ml-2 font-mono text-xs text-ink-muted">+{{ r.base }} points, +{{ r.bonus }} bonus</span>
                </p>
              </template>
              <template v-else>
                <p class="text-sm">
                  <span v-if="r.selected === null" class="text-stamp">No answer (time ran out)</span>
                  <span v-else class="text-stamp line-through decoration-2">{{ r.selected }}</span>
                </p>
                <p class="text-sm">Correct answer: <mark class="bg-highlighter px-1 text-ink">{{ r.question.correct_answer }}</mark></p>
              </template>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <QueryForm />
  </div>
</template>

<script>
import QueryForm from './QueryForm.vue'
import { DIFFICULTIES, MAX_TIME_BONUS, basePointsFor } from '../quizConfig'

export default {
  name: 'QuizResults',
  components: { QueryForm },
  props: {
    results: { type: Array, required: true },
    difficulty: { type: String, required: true },
  },
  emits: ['play-again', 'change-difficulty'],
  data() {
    return {
      tab: 'score',
      tabs: [
        { id: 'score', label: 'Score' },
        { id: 'answers', label: 'Answers' },
      ],
    }
  },
  computed: {
    total() {
      return this.results.length
    },
    correctCount() {
      return this.results.filter((r) => r.correct).length
    },
    basePoints() {
      return this.results.reduce((sum, r) => sum + r.base, 0)
    },
    bonusPoints() {
      return this.results.reduce((sum, r) => sum + r.bonus, 0)
    },
    score() {
      return this.basePoints + this.bonusPoints
    },
    maxScore() {
      return this.results.reduce((sum, r) => sum + basePointsFor(r.question.difficulty) + MAX_TIME_BONUS, 0)
    },
    // The verdict stamp, based on the share of correct answers.
    grade() {
      const ratio = this.total ? this.correctCount / this.total : 0
      if (ratio === 1) return { text: 'Dundie worthy', className: 'text-approve' }
      if (ratio >= 0.6) return { text: 'Meets expectations', className: 'text-approve' }
      if (ratio > 0) return { text: 'Needs improvement', className: 'text-stamp' }
      return { text: 'Report to HR', className: 'text-stamp' }
    },
    difficultyLabel() {
      const d = DIFFICULTIES.find((x) => x.value === this.difficulty)
      if (!d) return ''
      return d.value === 'random' ? d.title : `${d.title} (${d.subtitle})`
    },
  },
}
</script>
