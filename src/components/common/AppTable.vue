<template>
  <div>
    <table class="appTable">
      <thead>
        <tr class="tableRow">
          <th class="tableTitle" v-for="field in fields" :key="field.name" v-html="field.label" :class="attachClasses(field)" />
        </tr>
      </thead>
      <tr class="tableRow" v-for="item in items" :key="item.id">
        <td class="tableElement" v-for="(cell) in fields" :key="`${item.id}_${cell.field}`"
          :bgcolor="cell.label === 'Color' ? `${item[cell.field]}` : ''">
          <template v-if="cell.label !== 'Color'">
            {{ item[cell.field] }}
          </template>
        </td>
      </tr>
    </table>
  </div>
</template>
<script>

export default {
  name: 'AppTable',
  methods: {
    attachClasses(field) {
      return { ...field?.headingClass && { [field?.headingClass]: true } }
    }
  },
  props: {
    fields: {
      type: Array,
      required: true,
      validator(value) {
        return value.length > 0
      }
    },
    items: {
      type: Array,
      required: true,
      validator(value) {
        return value.length > 0
      }
    }
  }
}
</script>
<style>
.appTable {
  font-family: arial, sans-serif;
  border-collapse: collapse;
  width: 100%;
}

.tableElement,
.tableTitle {
  border: 1px solid #dddddd;
  text-align: left;
  padding: 8px;
}

.tableRow:nth-child(even) {
  background-color: #dddddd;
}
</style>
