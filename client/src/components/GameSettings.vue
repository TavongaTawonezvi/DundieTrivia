<template>
    <div class="flex justify-between items-center">
    <div class="dropdown">
   
    <select v-model="difficulty" class="dropdown-menu rounded font-bold text-gray-700 pt-1 dark:bg-slate-900 dark:text-white">
      <option value="random" ><a class="rounded bg-gray-200 hover:bg-gray-400 dark:bg-slate-900 py-2 px-4 block whitespace-no-wrap">Random mode</a></option>
      <option value="easy" ><a class="rounded bg-gray-200 hover:bg-gray-400 py-2 dark:bg-slate-900 px-4 block whitespace-no-wrap">Assistant To The Regional Manager (easy-mode)</a></option>
      <option value="medium" ><a class="rounded bg-gray-200 hover:bg-gray-400 py-2 dark:bg-slate-900 px-4 block whitespace-no-wrap">Assistant Regional Manager (medium-mode)</a></option>
      <option value="hard" ><a class="rounded bg-gray-200 hover:bg-gray-400 py-2 px-4 dark:bg-slate-900 block whitespace-no-wrap">Regional Manager (hard-mode)</a></option>
    </select>

      <div>
        <button type="button" @click="startGame" class="text-white m-2 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Play!</button>
      </div>

  </div>

    </div>
</template>


<script>
export default {
    name: 'GameSettings',
    data() {
        return {
            difficulty: 'random'
        }
    },
    methods: {
        startGame() {
            this.$emit('start-game', this.difficulty);
    }
    },
    props:{

    }

}
</script>

<style scoped>
/* .dropdown:hover .dropdown-menu {
  display: block;
} */
</style>