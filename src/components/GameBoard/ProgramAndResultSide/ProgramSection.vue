<template>
  <div class="programContainer">
    <Title title="Program"></Title>
    <template v-if="CURRENT_PROGRAM">
      <TablePlan
        v-for="round in CURRENT_PROGRAM?.rounds"
        :key="round.id"
        :id="`schedule-for-${round.id}`"
        :fields="programTableFields"
        :title="`${round.title} - ${round.distance}m`"
        :items="round.horses"
      />
    </template>
    <template v-else>
      <div>No program available yet!</div>
    </template>
  </div>
</template>

<script>
import Title from '../../common/Title.vue'
import TablePlan from './TablePlan.vue'
import { mapGetters } from 'vuex'
import { programTableFieldsList } from "@/utils/titleList"
export default {
  name: 'program-section',
  components: {
    Title,
    TablePlan
  },
  computed: {
    ...mapGetters({
      CURRENT_PROGRAM: 'program/_GET_CURRENT_PROGRAM'
    }),
    programTableFields() {
      return programTableFieldsList
    }
  }
}
</script>

<style>
.programContainer {
  width: 50%;
}
</style>