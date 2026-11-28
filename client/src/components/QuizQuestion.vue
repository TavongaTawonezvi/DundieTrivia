<template>
  <section>
    <span class="folder-tab border-rule bg-manila">File {{ index + 1 }} of {{ total }}</span>

    <div class="sheet -mt-px rounded-tl-none">
      <header class="flex items-center justify-between gap-4 border-b border-dashed border-rule bg-manila/50 px-4 py-3 sm:px-6">
        <p class="flex items-center gap-2 font-mono text-sm">
          Score: <span class="font-bold tabular-nums">{{ score }}</span>
          <img v-if="streak >= 3" src="../assets/fire-item.gif" alt="" class="h-5" :title="`${streak} in a row!`">
        </p>
        <ProgressRing
          :value="remainingMs / roundMs"
          :size="44"
          :stroke="3"
          :color-class="lowTime ? 'text-stamp' : 'text-ink'"
          role="timer"
          :aria-label="`${secondsLeft} seconds left`"
        >
          <span class="font-mono text-sm font-bold tabular-nums" :class="{ 'text-stamp': lowTime }">{{ secondsLeft }}</span>
        </ProgressRing>
      </header>

      <div class="px-4 py-8 sm:px-10">
        <h2 class="text-center font-mono text-xl font-bold leading-snug sm:text-2xl">{{ question.question_text }}</h2>

        <div class="mt-8 grid gap-3 sm:grid-cols-2">
          <AnswerOption
            v-for="option in question.options"
            :key="option"
            :label="option"
            :state="optionState(option)"
            :disabled="answered"
            @select="$emit('answer', option)"
          />
        </div>

        <div v-if="answered" class="mt-8 flex flex-col items-center gap-4 text-center" aria-live="polite">
          <div class="-rotate-6">
            <span class="stamp" :class="result.correct ? 'text-approve' : 'text-stamp'">{{ stampText }}</span>
          </div>
          <p class="text-sm text-ink-muted">{{ feedback }}</p>
          <button ref="nextButton" type="button" class="btn-primary" @click="$emit('next')">
            {{ isLast ? 'See results' : 'Next' }} →
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import AnswerOption from './AnswerOption.vue'
import ProgressRing from './ProgressRing.vue'

export default {
  name: 'QuizQuestion',
  components: { AnswerOption, ProgressRing },
  props: {
    question: { type: Object, required: true },
    index: { type: Number, required: true },
    total: { type: Number, required: true },
    score: { type: Number, required: true },
    streak: { type: Number, default: 0 },
    remainingMs: { type: Number, required: true },
    roundMs: { type: Number, required: true },
    // The scored answer for this question, or null while it's still unanswered.
    result: { type: Object, default: null },
  },
  emits: ['answer', 'next'],
  computed: {
    answered() {
      return this.result !== null
    },
    isLast() {
      return this.index === this.total - 1
    },
    secondsLeft() {
      return Math.ceil(this.remainingMs / 1000)
    },
    lowTime() {
      return !this.answered && this.remainingMs <= 5000
    },
    stampText() {
      if (this.result.correct) return 'Correct'
      return this.result.selected === null ? "Time's up" : 'Wrong'
    },
    feedback() {
      const { correct, base, bonus } = this.result
      if (correct) return bonus > 0 ? `+${base} points, +${bonus} time bonus` : `+${base} points`
      return `The answer was ${this.question.correct_answer}.`
    },
  },
  watch: {
    // Move keyboard focus to "Next" once answered, so Enter/Space advances.
    answered(isAnswered) {
      if (isAnswered) this.$nextTick(() => this.$refs.nextButton?.focus())
    },
  },
  methods: {
    optionState(option) {
      if (!this.answered) return 'idle'
      if (option === this.question.correct_answer) return 'correct'
      if (option === this.result.selected) return 'wrong'
      return 'dimmed'
    },
  },
}
</script>
