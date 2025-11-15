<template>
  <div class="hoursContainer">
    <Title title="Horse List (1-20)"></Title>
    <div class="listContainer">
      <AppTable :items="HORSES" :fields="horseTableFields"/>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { horseTableFieldsList } from "@/utils/titleList"

import Title from '../common/Title.vue'
import AppTable from '@/components/common/AppTable.vue';


export default {
  name: 'HorseList',
  components: {
    Title,
    AppTable,
  },
  computed: {
    ...mapGetters({
      HORSES: 'horse/_GET_ORDERED_HORSES',
    }),
    horseTableFields() {
      return horseTableFieldsList
    }
  }
}
</script>

<style>
.hoursContainer {
  width: 350px;
}

.listContainer {
  height: calc(100%-40px);
  overflow: auto;
}
</style>