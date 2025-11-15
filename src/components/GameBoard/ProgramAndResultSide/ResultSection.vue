<template>
  <div class="resultContainer">
    <Title title="Results" />
    <template v-if="CURRENT_PROGRAM">
      <TablePlan
        v-for="round in CURRENT_PROGRAM?.rounds"
        :key="round.id"
        :is-result="true"
        :id="`result-for-${round.id}`"
        :fields="resultTableFields"
        :title="`${round.title} - ${round.distance}m`"
        :items="getOrderedHorses(round.horses)"
        :is-active="round.isActive"
      />
    </template>
    <template v-else>
      <div>No results available yet!</div>
    </template>
  </div>
</template>
<script>
import TablePlan from './TablePlan.vue'
import { cloneDeep } from 'lodash'
import { mapGetters } from 'vuex'
import { resultTableFieldsList } from "@/utils/titleList"

import Title from '@/components/common/Title.vue'
export default {
  name: 'ResultSection',
  components: {
    Title,
    TablePlan
  },
  methods: {
    getOrderedHorses(horses) {
      return cloneDeep(horses).sort((a, b) => a.finishPosition - b.finishPosition)
    }
  },
  computed: {
    ...mapGetters({
      CURRENT_PROGRAM: 'program/_GET_CURRENT_PROGRAM'
    }),
    resultTableFields() {
      return resultTableFieldsList
    }
  }
}
</script>

<style scoped>
.resultContainer{
  width: 50%;
}
</style>
