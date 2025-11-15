<template>
  <div class="raceContainer">
    <div v-if="CURRENT_ROUND">
      <Title :title="CURRENT_ROUND?.title + '-' + CURRENT_ROUND?.distance + 'm'"></Title>
    </div>
    <div class="raceWrapper">
      <template v-if="CURRENT_ROUND">
        <div class="racePistContainer">
          <RacePist v-for="(horse, idx) in ROUND_HORSE_LIST" :key="`race-track-${CURRENT_ROUND?.id}_${horse.id}`"
            :horse="horse" :idx="idx" />
        </div>
      </template>
      <template v-else>
        <div>No race scheduled yet!</div>
      </template>
    </div>
  </div>
</template>

<script>
import RacePist from './RaceSide/RacePist.vue';
import { mapGetters } from 'vuex'
import Title from '@/components/common/Title.vue'

export default {
  name: 'race-side',
  components: {
    RacePist,
    Title
  },
  computed: {
    ...mapGetters({
      ROUND_HORSE_LIST: 'program/_GET_CURRENT_PROGRAM_HORSES',
      IS_RACE_RUNNING: 'program/_IS_RACE_RUNNING',
      CURRENT_ROUND: 'program/_GET_CURRENT_ROUND'
    })
  },
}
</script>

<style>
.raceContainer {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  overflow: auto;
  border-left-width: 1px;
  border-right-width: 1px;
  padding-left: 2.5rem;
  padding-right: 2.5rem;
}

.raceWrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: auto;
  margin-bottom: auto;
  padding-top: .620rem;
  padding-bottom: .620rem;
}

.racePistContainer {
  display: flex;
  flex-direction: column;
  row-gap: .25rem;
  width: 100%;
}
</style>