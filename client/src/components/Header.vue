<template>
     <nav class="bg-white py-2 md:py-4 dark:bg-slate-800">
    <div class="container justify-evenly px-4 mx-auto md:flex md:items-center">

      <div class="flex justify-between items-center">
        <a href="#" class="font-bold text-xl text-slate-900 dark:text-slate-100">DundieTrivia</a>
        <!-- <img v-show="!isDarkMode" src="../assets/logos/custom-logo.png" alt="Light Mode Logo">
          <img v-show="isDarkMode" src="../assets/logos/custom-logo-dark.png" alt="Dark Mode Logo"> -->

        <!-- <button @click="toggleNav" class="border border-solid border-gray-600 px-3 py-1 rounded text-gray-600 opacity-50 hover:opacity-75 md:hidden" id="navbar-toggle">
          <i class="fas fa-bars"></i>
        </button> -->
          </div>
          <div>
        <button type="button" v-show="!isDarkMode" @click="toggleTheme" class="block flex items-center text-gray-600 hover:text-blue-600 font-medium dark:text-neutral-400 dark:hover:text-neutral-500" data-hs-theme-click-value="dark">
          <svg class="flex-shrink-0 size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
          </svg>
        </button>
        <button type="button" v-show="isDarkMode" @click="toggleTheme" class="block flex items-center text-gray-600 hover:text-blue-600 font-medium dark:text-neutral-400 dark:hover:text-neutral-500" data-hs-theme-click-value="light">
  <svg class="flex-shrink-0 size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2"></path>
    <path d="M12 20v2"></path>
    <path d="m4.93 4.93 1.41 1.41"></path>
    <path d="m17.66 17.66 1.41 1.41"></path>
    <path d="M2 12h2"></path>
    <path d="M20 12h2"></path>
    <path d="m6.34 17.66-1.41 1.41"></path>
    <path d="m19.07 4.93-1.41 1.41"></path>
  </svg>
</button>

        </div>
    
      <!-- <div class="hidden md:flex flex-col md:flex-row md:ml-auto mt-3 md:mt-0" id="navbar-collapse">
        <a class="p-2 lg:px-4 md:mx-2 text-white rounded bg-indigo-600">Play</a>
        <router-link to="/about" class="p-2 lg:px-4 md:mx-2 text-gray-600 rounded hover:bg-gray-200 hover:text-gray-700 transition-colors duration-300">About</router-link>
        <router-link to="/leaderboard" class="p-2 lg:px-4 md:mx-2 text-gray-600 rounded hover:bg-gray-200 hover:text-gray-700 transition-colors duration-300">Leaderboard</router-link>
        <a class="p-2 lg:px-4 md:mx-2 text-indigo-600 text-center border border-transparent rounded hover:bg-indigo-100 hover:text-indigo-700 transition-colors duration-300">Login</a>
        <a class="p-2 lg:px-4 md:mx-2 text-indigo-600 text-center border border-solid border-indigo-600 rounded hover:bg-indigo-600 hover:text-white transition-colors duration-300 mt-1 md:mt-0 md:ml-1">Signup</a>
      </div> -->
    </div> 
  </nav>
</template>

<script>
export default {
    // eslint-disable-next-line
     name: 'Header',
    props: {
            title: String
         },
     components: {
    
     },
     data() {
        return {
            isDarkMode: Boolean,
        };
     },
     created() {

            this.isDarkMode = document.documentElement.classList.contains('dark');
            console.log(this.isDarkMode);
        
     },
    methods: {
       toggleNav(){
          let toggleBtn = document.querySelector("#navbar-toggle");
          let collapse = document.querySelector("#navbar-collapse");

          toggleBtn.onclick = () => {
             collapse.classList.toggle("hidden");
             collapse.classList.toggle("flex");
          };
       },
        toggleTheme() {
            this.isDarkMode = !this.isDarkMode; // Toggle theme state
            const htmlClassList = document.documentElement.classList;
            if (this.isDarkMode) {
                 htmlClassList.add('dark'); // Add a class for dark mode
                 localStorage.theme = 'dark'
            } else {
                htmlClassList.remove('dark'); // Remove the class for dark mode
                localStorage.theme = 'light'
          }
        },
    },
}



</script>


<style scoped>
    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }
</style>