<template>
  <button
    type="button"
    :disabled="disabled"
    class="w-full rounded-sm border-2 px-4 py-3 text-center font-medium transition-colors disabled:cursor-default"
    :class="stateClass"
    @click="$emit('select')"
  >
    {{ label }}
    <span v-if="state === 'correct'" class="sr-only">(correct answer)</span>
    <span v-if="state === 'wrong'" class="sr-only">(your answer, incorrect)</span>
  </button>
</template>

<script>
// Correct = highlighted like with a marker; wrong pick = crossed out in red pen.
// The states differ by more than colour (bold, strikethrough), so they stay distinguishable for colour-blind players.
const STATE_CLASSES = {
  idle: 'border-rule bg-sheet hover:border-ink hover:bg-highlighter/30',
  correct: 'border-ink bg-highlighter font-semibold',
  wrong: 'border-stamp text-stamp line-through decoration-2',
  dimmed: 'border-rule text-ink-muted/60',
}

export default {
  name: 'AnswerOption',
  props: {
    label: { type: String, required: true },
    // idle: not answered yet · correct: the right answer · wrong: the player's wrong pick · dimmed: everything else
    state: { type: String, default: 'idle', validator: (v) => v in STATE_CLASSES },
    disabled: { type: Boolean, default: false },
  },
  emits: ['select'],
  computed: {
    stateClass() {
      return STATE_CLASSES[this.state]
    },
  },
}
</script>
