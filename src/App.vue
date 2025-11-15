<template>
  <div id="app">
    <Header></Header>
    <GameIndex></GameIndex>
  </div>
</template>

<script>
import GameIndex from './components/GameIndex.vue';
import Header from './components/Header.vue'

export default {
  name: 'App',
  components: {
    Header,
    GameIndex
  },
  created() {
   this.$store.commit('horse/GENERATE_HORSES')
  }
}
</script>

<style>
</style>
