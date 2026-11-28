<template>
<form class="max-w-sm mx-auto">
  <label for="message" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Recommend a question</label>
  <textarea  v-model="question" id="message" rows="3" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Type your question recommendation here..." required></textarea>
   <div class="mt-3">
      <label for="answer-input" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Answer</label>
      <input  v-model="answer" type="text" id="answer-input" class="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required>
  </div>
    <button type="button" @click="submitForm" class="text-white m-2 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
</form>
</template>

<script>
import axios from 'axios'
export default{
    
    name: 'QueryForm',
    data(){
        return{
            question: '',
            answer: ''
        }
    },
    methods: {
        submitForm() {
            axios.post('http://localhost:5000/api/questions/users/recommended', {
                question: this.question,
                answer: this.answer
            })
            .then(response => {
                console.log(response)
            })
            .catch(error => {
                console.log(error)
            })
        }
    }
}
</script>


<style scoped>

</style>