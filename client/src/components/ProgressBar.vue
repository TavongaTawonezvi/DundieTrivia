<template>
    <div class="progress-bar">
        <div class="p-10 flex flex-col space-y-3 justify-center items-center">
            <div class="w-1/2 bg-gray-200 rounded">
                <!-- change width percentage -->
                <div :style="{ width: progressBarWidth, transition: 'width 5s linear' }" class=" h-3 rounded bg-blue-700"></div> 
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ProgressBar',
    props: {
        time: Number
    },
     data() {
        return {
            progressBarWidth: '0%' // Initial width of the progress bar
        };
    },
     mounted() {
        //start the progress bar transition after component is initialized
        setTimeout(() => {
            this.progressBarWidth = '100%'; 
        }, 2)
        //emit time-up event after 5 seconds to end the current round
        setTimeout(() => {
            this.$emit('time-up'); 
        }, 4998); 

    },
    methods: {
        
    }
}
</script>

<style scoped>
</style>