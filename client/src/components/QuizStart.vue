<template>
  <section class="sheet">
    <!-- Memo header -->
    <div class="border-b-4 border-double border-rule px-6 pb-5 pt-7 sm:px-10">
      <p class="font-mono text-3xl font-bold tracking-[0.3em] sm:text-4xl">MEMO</p>
      <dl class="mt-5 grid grid-cols-[4.5rem_1fr] gap-y-1.5 font-mono text-sm">
        <dt class="text-ink-muted">TO:</dt>
        <dd>All staff</dd>
        <dt class="text-ink-muted">FROM:</dt>
        <dd>Management</dd>
        <dt class="text-ink-muted">RE:</dt>
        <dd class="font-bold">How well do you know the office?</dd>
      </dl>
    </div>

    <div class="px-6 py-6 sm:px-10">
      <p class="text-ink-muted">
        Mandatory trivia. {{ questionsPerGame }} questions, {{ roundSeconds }} seconds each.
        Faster answers earn bonus points.
      </p>

      <fieldset class="mt-6">
        <legend class="label">Select your level</legend>
        <div class="mt-3 space-y-2" role="radiogroup">
          <button
            v-for="d in difficulties"
            :key="d.value"
            type="button"
            role="radio"
            :aria-checked="selected === d.value"
            class="flex w-full items-center gap-4 rounded-sm border px-4 py-3 text-left transition-colors"
            :class="selected === d.value ? 'border-ink bg-highlighter/40' : 'border-rule hover:border-ink-muted'"
            @click="selected = d.value"
          >
            <!-- Form checkbox, "ticked" with a typed X -->
            <span class="flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink font-mono text-sm font-bold leading-none" aria-hidden="true">
              {{ selected === d.value ? 'X' : '' }}
            </span>
            <span>
              <span class="block font-semibold">{{ d.title }}</span>
              <span class="block text-sm text-ink-muted">{{ d.subtitle }}</span>
            </span>
          </button>
        </div>
      </fieldset>

      <button type="button" class="btn-primary mt-6 w-full py-3 text-base" @click="$emit('start', selected)">
        Start quiz →
      </button>
    </div>
  </section>
</template>

<script>
import { DIFFICULTIES, QUESTIONS_PER_GAME, ROUND_SECONDS } from '../quizConfig'

export default {
  name: 'QuizStart',
  props: {
    initialDifficulty: { type: String, default: 'random' },
  },
  emits: ['start'],
  data() {
    return {
      selected: this.initialDifficulty,
      difficulties: DIFFICULTIES,
      questionsPerGame: QUESTIONS_PER_GAME,
      roundSeconds: ROUND_SECONDS,
    }
  },
}
</script>
