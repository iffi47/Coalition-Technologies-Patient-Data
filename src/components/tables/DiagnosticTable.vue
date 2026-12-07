<script setup>
import BaseCard from '@/components/base/BaseCard.vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
defineProps({ items: { type: Array, default: () => [] } })
</script>
<template>
  <BaseCard class="diagnostics" aria-labelledby="diagnostic-heading"
    ><h2 id="diagnostic-heading">Diagnostic List</h2>
    <div v-if="items.length" class="diagnostics__scroll scroll-region">
      <table>
        <thead>
          <tr>
            <th scope="col">Problem/Diagnosis</th>
            <th scope="col">Description</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.name">
            <td>{{ item.name }}</td>
            <td>{{ item.description }}</td>
            <td>
              <BaseBadge>{{ item.status }}</BaseBadge>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="mt-6">No diagnoses available.</p></BaseCard
  >
</template>
<style lang="scss" scoped>
.diagnostics {
  padding: ds.space(20);
  height: ds.rem(349);
  h2 {
    @include ds.type(heading);
    margin-bottom: ds.space(40);
  }
  &__scroll {
    height: ds.rem(236);
    overflow: auto;
  }
  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: fixed;
  }
  th {
    text-align: left;
    position: sticky;
    top: 0;
    background: var(--ds-color-page);
    padding: ds.space(14) ds.space(16);
    @include ds.type(strong);
  }
  th:first-child {
    border-radius: ds.rem(24) 0 0 ds.rem(24);
    width: 29%;
  }
  th:nth-child(2) {
    width: 46%;
  }
  th:last-child {
    border-radius: 0 ds.rem(24) ds.rem(24) 0;
  }
  td {
    padding: ds.space(16);
    border-bottom: ds.rem(1) solid var(--ds-color-page);
    overflow-wrap: anywhere;
  }
}
</style>
