<template>
  <!-- Sticky-footer layout: a full-height column where <main> grows to fill the
       leftover space, so the footer always sits at the bottom of the screen. -->
  <div class="flex min-h-screen flex-col">
    <Header />
    <main class="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:py-12">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: { Header, Footer },
}
</script>
