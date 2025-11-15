<template>
    <div>
      <Title :title="title" :id="id"/>
      <AppTable :items="items" :fields="fields"/>
    </div>
  </template>

<script>
import Title from '@/components/common/Title.vue';
import AppTable from '@/components/common/AppTable.vue';
export default {
  name: 'TablePlan',
  components:{
    Title,
    AppTable
  },
  props: {
    items: {
      type: Array,
      required: true,
      validator(value) {
        return value.length > 0
      }
    },
    title: {
      type: String,
      required: true,
      validator(value) {
        return value.length > 0
      }
    },
    fields: {
      type: Array,
      default: () => [],
      validator(value) {
        return value.length > 0
      }
    },
    isResult: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: false
    },
    id: {
      type: String,
      required: true,
      validator(value) {
        return value.length > 0
      }
    }
  },
}
</script>
