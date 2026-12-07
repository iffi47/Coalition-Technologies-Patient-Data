<script setup>
import BaseCard from '@/components/base/BaseCard.vue'
import BloodPressureChart from './BloodPressureChart.vue'
import VitalCard from './VitalCard.vue'
defineProps({
  chartSeries: { type: Object, required: true },
  months: { type: Number, default: 6 },
  vitals: { type: Array, default: () => [] },
})
defineEmits(['range'])
</script>
<template>
  <BaseCard class="diagnosis" aria-labelledby="history-heading"
    ><h2 id="history-heading">Diagnosis History</h2>
    <template v-if="chartSeries.labels.length"
      ><BloodPressureChart
        :series="chartSeries"
        :months="months"
        @range="$emit('range', $event)" />
      <div class="diagnosis__vitals">
        <VitalCard
          v-for="vital in vitals"
          :key="vital.key"
          :vital="vital"
        /></div
    ></template>
    <p v-else>No diagnosis history available.</p></BaseCard
  >
</template>
<style lang="scss" scoped>
.diagnosis {
  padding: ds.space(20);
  h2 {
    @include ds.type(heading);
    margin-bottom: ds.space(40);
  }
  &__vitals {
    display: grid;
    gap: ds.space(21);
    margin-top: ds.space(20);
  }
  @include ds.up(xl) {
    &__vitals {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
}
</style>
