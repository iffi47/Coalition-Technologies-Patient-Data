<script setup>
import { ref, toRef } from 'vue'
import { useChart } from '@/composables/useChart'
import BaseIcon from '@/components/base/BaseIcon.vue'
const props = defineProps({
  series: { type: Object, required: true },
  months: { type: Number, default: 6 },
})
defineEmits(['range'])
const canvas = ref(null)
useChart(canvas, toRef(props, 'series'))
</script>
<template>
  <section class="pressure">
    <div class="pressure__plot">
      <div class="pressure__heading flex items-center justify-between">
        <h3>Blood Pressure</h3>
        <label class="pressure__range">
          <span class="sr-only">Blood pressure date range</span>
          <select
            :value="months"
            aria-label="Blood pressure date range"
            @change="$emit('range', Number($event.target.value))"
          >
            <option :value="6">Last 6 months</option>
            <option :value="12">Last 12 months</option>
            <option :value="0">All history</option>
          </select>
        </label>
      </div>
      <div class="pressure__canvas">
        <canvas
          ref="canvas"
          role="img"
          :aria-label="
            months
              ? 'Systolic and diastolic blood pressure over the last ' +
                months +
                ' months'
              : 'Systolic and diastolic blood pressure over all recorded history'
          "
          >Blood pressure history</canvas
        >
      </div>
      <table class="sr-only">
        <caption>
          Blood pressure readings
        </caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Systolic</th>
            <th scope="col">Diastolic</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(month, index) in series.labels" :key="month">
            <th scope="row">{{ month }}</th>
            <td>{{ series.systolic[index] }}</td>
            <td>{{ series.diastolic[index] }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="pressure__legend">
      <div
        v-for="key in ['systolic', 'diastolic']"
        :key="key"
        class="pressure__reading"
        :class="'pressure__reading--' + key"
      >
        <p class="flex items-center gap-1 font-bold">
          <span class="pressure__dot"></span
          >{{ key === 'systolic' ? 'Systolic' : 'Diastolic' }}
        </p>
        <p class="pressure__value">{{ series.latest?.[key]?.value ?? '—' }}</p>
        <p class="flex items-center gap-2">
          <BaseIcon
            v-if="series.latest?.[key]?.levels?.includes('Average')"
            :name="
              series.latest[key].levels.startsWith('Higher')
                ? 'arrow-up'
                : 'arrow-down'
            "
          />{{ series.latest?.[key]?.levels ?? 'Unavailable' }}
        </p>
      </div>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.pressure {
  background: var(--ds-color-chart);
  border-radius: var(--ds-radius-inner);
  padding: ds.space(16);
  display: grid;
  gap: ds.space(24);
  &__plot {
    min-width: 0;
  }
  &__heading {
    h3 {
      @include ds.type(inner);
    }
    span {
      @include ds.type(small);
    }
  }
  &__range select {
    padding: ds.space(4);
    max-width: 100%;
    @include ds.type(small);
  }
  &__canvas {
    height: ds.rem(218);
    margin-top: ds.space(20);
    position: relative;
  }
  &__legend {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ds.space(16);
  }
  &__reading {
    padding-bottom: ds.space(16);
    @include ds.type(small);
  }
  &__value {
    @include ds.type(reading);
    margin-block: ds.space(8);
  }
  &__dot {
    width: ds.rem(14);
    height: ds.rem(14);
    border-radius: 50%;
    background: var(--ds-color-systolic-point);
  }
  &__reading--diastolic .pressure__dot {
    background: var(--ds-color-diastolic-point);
  }
  @include ds.up(xl) {
    grid-template-columns: minmax(0, 1fr) ds.rem(208);
    gap: ds.space(32);
    height: ds.rem(298);
    &__legend {
      display: block;
    }
    &__reading + &__reading {
      padding-top: ds.space(16);
      border-top: ds.rem(1) solid var(--ds-color-grid);
    }
  }
}
</style>
