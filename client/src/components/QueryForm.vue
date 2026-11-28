<template>
  <!-- A sticky note stuck to the bottom of the results -->
  <section class="mx-auto max-w-md -rotate-1 bg-sticky p-6 shadow-[2px_8px_14px_-6px_rgba(0,0,0,0.35)] motion-reduce:rotate-0 sm:p-8">
    <h3 class="font-mono text-lg font-bold">Suggestion box</h3>
    <p class="mt-1 text-sm text-ink/70">Know a good question? Leave it here and it might make it into the game.</p>

    <form class="mt-4 space-y-3" @submit.prevent="submitForm">
      <div>
        <label for="suggest-question" class="mb-1 block font-mono text-sm font-bold">Question</label>
        <textarea id="suggest-question" v-model.trim="question" rows="3" required class="input"></textarea>
      </div>
      <div>
        <label for="suggest-answer" class="mb-1 block font-mono text-sm font-bold">Answer</label>
        <input id="suggest-answer" v-model.trim="answer" type="text" required class="input">
      </div>
      <div class="flex flex-wrap items-center gap-3 pt-1">
        <button type="submit" class="btn-primary" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending…' : 'Submit' }}
        </button>
        <p v-if="status === 'sent'" class="text-sm font-semibold text-approve" role="status">Thanks! Your question was sent.</p>
        <p v-if="status === 'error'" class="text-sm font-semibold text-stamp" role="alert">Couldn't send it. Please try again.</p>
      </div>
    </form>
  </section>
</template>

<script>
import axios from 'axios'
import { API_URL } from '../quizConfig'

export default {
  name: 'QueryForm',
  data() {
    return {
      question: '',
      answer: '',
      status: 'idle', // 'idle' | 'sending' | 'sent' | 'error'
    }
  },
  methods: {
    async submitForm() {
      this.status = 'sending'
      try {
        await axios.post(`${API_URL}/api/questions/users/recommended`, {
          question: this.question,
          answer: this.answer,
        })
        this.question = ''
        this.answer = ''
        this.status = 'sent'
      } catch (error) {
        console.error('Error submitting question:', error)
        this.status = 'error'
      }
    },
  },
}
</script>
