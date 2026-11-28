<template>
  <div class="justify-center items-center inline-block h-auto w-1/2 p-6 mt-8 rounded-lg border font-bold text-lg dark:bg-neutral-900  dark:text-slate-400 dark:border-neutral-900">
    <h1>{{ question }}</h1>
  </div>
</template>

<script>
export default {
  name: 'QuestionHeader',
  props: {
    question: String
  }
}
</script>
