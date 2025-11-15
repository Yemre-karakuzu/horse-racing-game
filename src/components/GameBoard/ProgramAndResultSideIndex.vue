<template>
  <div class="programAndResultsContainer" id="scrollContainer">
    <ProgramSection></ProgramSection>
    <ResultSection></ResultSection>
  </div>
</template>

<script>
import ProgramSection from './ProgramAndResultSide/ProgramSection.vue';
import ResultSection from './ProgramAndResultSide/ResultSection.vue';
import {mapGetters} from 'vuex'

export default {
  name: 'App',
  components: {
    ProgramSection,
    ResultSection
  },
  methods: {
    scrollCurrentRound() {
      const scrollContainer = document.querySelector('#scrollContainer');
      const offset = 20;
      const target = document.querySelector(`#result-for-${this.CURRENT_ROUND?.id}`);
      if (target) {
        const yPosition = target.offsetTop - scrollContainer.offsetTop - offset;
        scrollContainer.scrollTo({ top: yPosition - offset, behavior: 'smooth' });
      }
    }
  },
  computed: {
    ...mapGetters({
      IS_RACE_RUNNING: 'program/_IS_RACE_RUNNING',
      CURRENT_ROUND: 'program/_GET_CURRENT_ROUND'
    }),
  },
  watch: {
    IS_RACE_RUNNING(isRunning) {
      if (isRunning) {
        this.scrollCurrentRound();
      }
    }
  }
}
</script>
<style>
.programAndResultsContainer {
  width: 400px;
  display: flex;
  overflow: auto;
}
</style>