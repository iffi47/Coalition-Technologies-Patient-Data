<script setup>
import BaseCard from '@/components/base/BaseCard.vue'
import LabResultItem from './LabResultItem.vue'
defineProps({ results: { type: Array, default: () => [] } })
defineEmits(['open'])
</script>
<template>
  <BaseCard class="labs" aria-labelledby="labs-heading"
    ><h2 id="labs-heading">Lab Results</h2>
    <ul v-if="results.length" class="labs__list scroll-region">
      <LabResultItem
        v-for="name in results"
        :key="name"
        :name="name"
        @open="$emit('open', $event)"
      />
    </ul>
    <p v-else class="mt-6 text-muted">No lab results available.</p></BaseCard
  >
</template>
<style lang="scss" scoped>
.labs {
  padding: ds.space(20);
  height: ds.rem(296);
  h2 {
    @include ds.type(heading);
  }
  &__list {
    margin-top: ds.space(16);
    height: ds.rem(207);
    overflow-y: auto;
  }
}
</style>
