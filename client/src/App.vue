<template>
  <div class="flex-grow pb-10">
    <Header />
    <router-view></router-view>
    <div class="grow"  v-if="!$route.meta.showFullPage">
      <GameSettings @start-game="initializeGame"/>
      <div v-if="loading">
        <div wire:loading class="fixed top-0 left-0 right-0 bottom-0 w-full h-screen z-50 overflow-hidden opacity-75 flex flex-col items-center justify-center">
          <div class="loader ease-linear rounded-full border-4 border-t-4 border-gray-200  h-12 w-12 mb-4"></div>
          <h2 class="text-center dark:text-white text-xl font-semibold">Loading questions...</h2>
          <p class="w-1/3 text-center dark:text-white">This shouldn't take a second.</p>
        </div>
      </div>
      <div v-else-if="gameOver" class="font-bold dark:text-white">
        <h1 class="text-center">Game Over!</h1>
        <h2 class="text-center">Your score is: {{ this.score }}</h2>
              <QueryForm />
      </div>
      <div v-else class="text-center">
        <QuestionHeader :question="this.currentQuestion.question_text"/>
        <ProgressBar @time-up="endRound" :key="progressBarKey"/>
        <div class="grid grid-cols-2 gap-1 justify-items-center">
          <div v-for="(option, index) in currentQuestion.options" :key="index">
            <AnswerOptionBox
              :option="option"
              :correctAnswer="this.currentQuestion.correct_answer"
              :selectedAnswer="selectedAnswer"
              @optionSelected="handleOptionSelected"
            />
          </div>
        </div>
        <div>
          <ScoreCarousel :score="score" :winStreak="winStreak" :gameOver="gameOver"/>
        </div>
      </div>
    </div>
    <div>
      <Footer class=""/>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import Header from './components/Header.vue'
import GameSettings from './components/GameSettings.vue'
import QuestionHeader from './components/QuestionHeader.vue'
import ProgressBar from './components/ProgressBar.vue'
import AnswerOptionBox from './components/AnswerOptionBox.vue'  
import ScoreCarousel from './components/ScoreCarousel.vue'
import QueryForm from './components/QueryForm.vue'
import Footer from './components/Footer.vue'
export default {
  name: 'App',
  components: {
    Header,
    GameSettings,
    QuestionHeader,
    ProgressBar,
    AnswerOptionBox,
    ScoreCarousel,
    QueryForm,
    Footer,
  },
  data () {
    return {
      questions: [],
      currentGame: [],
      currentQuestionIndex: 0,
      gameDifficulty: 'random',
      score: 0,
      gameOver: false,
      loading: true,
      selectedAnswer: '',
      winStreak: 0,
      roundTime: 0,
      progressBarKey: 0, // key to force re-render of ProgressBar
    }
  },
  computed: {
    currentQuestion() {
      // eslint-disable-next-line
      return this.currentGame[this.currentQuestionIndex];
    }
  },
  async created() {
    this.initializeGame('random');
  },
  methods: {
    async getQuestions(level) {
    try {
            const response = await axios.get(`http://localhost:5000/api/questions/${level}`);
            const questions = response.data;
            return questions;
        } catch (error) {
            console.error('Error fetching questions:', error);
        }
    },
    async initializeGame(level) { // random, easy, medium, hard
      try {
      this.score = 0;
      this.loading = true;
      this.gameOver = false;
      this.questions = await this.getQuestions(level);
      for (let i = 0; i < 5; i++) {
        const randomIndex = Math.floor(Math.random() * this.questions.length);
        this.currentGame.push(this.questions[randomIndex]);
      }
      console.log(this.currentGame[0].options[0])
      this.loading = false;
      //start game countdown

      //start game

    } catch (error) {
      console.error(error)
    }
    },
    handleOptionSelected(option) {
      // show correct answer
      this.selectedAnswer = option;
      //pause for 2 seconds
      setTimeout(() =>  {
      //refactor score and reset selected answer to nothing
        this.refactorScore(this.selectedAnswer);
        this.selectedAnswer = '';
        
      // move to next question
      if (this.currentQuestionIndex < 4) {
        this.currentQuestionIndex++;
        this.progressBarKey++; // force re-render of ProgressBar
      }
      else {
        this.endGame();
      }
      } , 2000)
    },
    refactorScore(selected) {
      // manage scoreXP depending on whether question is easy/medium/hard
      let difficulty = this.currentQuestion.difficulty;
      if (selected == this.currentQuestion.correct_answer) {
        this.winStreak++;
        if (difficulty === 'easy') {
          this.score += 10;
        } else if (difficulty === 'medium') {
          this.score += 20;
        } else {
          this.score += 30;
        }
      }
      else {
        this.winStreak = 0;
        if (difficulty === 'easy') {
          this.score -= -15;
        } else if (difficulty === 'medium') {
          this.score -= 10;
        } else {
          this.score -= 5;
        }
      }
    },
    endRound() {
       if (this.currentQuestionIndex < 4) {
        this.progressBarKey++; 
        this.currentQuestionIndex++;
        // force re-render of ProgressBar
      }
      else {
        this.endGame();
      }
    },
    endGame() {
      this.gameOver = true;
    },
  }
}
</script>

<style scoped>
.loader {
	border-top-color: #3498db;
	-webkit-animation: spinner 1.5s linear infinite;
	animation: spinner 1.5s linear infinite;
}

@-webkit-keyframes spinner {
	0% {
		-webkit-transform: rotate(0deg);
	}
	100% {
		-webkit-transform: rotate(360deg);
	}
}

@keyframes spinner {
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(360deg);
	}
}
</style>
