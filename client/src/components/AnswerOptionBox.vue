<template>
    <div :class="optionClass" @click="selectOption" class="items-center font-medium h-auto w-40 p-6 mt-8 rounded-lg border dark:text-white dark:bg-neutral-900 dark:border-neutral-900">
        {{ option }}
    </div>
</template>

<script>
export default {
  name: 'AnswerOptionBox',
  props: {
    option: String,
    correctAnswer: String,
    selectedAnswer: String,
  },
  methods: {
    selectOption() {
      this.$emit('optionSelected', this.option)
    }
  },
  computed: {
    optionClass() {
      if (this.selectedAnswer)
      {
        if (this.option === this.correctAnswer) {
           return 'bg-green-500 dark:bg-green-800'
        } else { return 'bg-red-500 dark:bg-red-800' }
      }
      return ''
    }
  }
}
</script>
