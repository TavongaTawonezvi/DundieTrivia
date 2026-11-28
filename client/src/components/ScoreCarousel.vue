<template>
    <div class="flex flex-col">
        <div class="score dark: text-white">
        <p>Score: {{score}} </p>
        <img v-if="winStreak >= 3" style="height: 20px; margin-left : 10px;" src="../assets/fire-item.gif" alt="">
        </div>
    </div>
</template>

<script>
export default {
    name: 'ScoreCarousel',
    props: {
        score: Number,
        gameOver: Boolean,
        winStreak: Number,
    }
}
</script>

<style scoped>

    .score {
     
    display: flex;
    justify-content: center;

    }


</style>