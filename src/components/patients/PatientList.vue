<script setup>
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import PatientListItem from './PatientListItem.vue'
defineProps({
  patients: { type: Array, default: () => [] },
  selectedName: { type: String, default: 'Jessica Taylor' },
})
</script>
<template>
  <BaseCard class="patient-list" aria-labelledby="patients-heading">
    <div class="patient-list__heading flex items-center justify-between">
      <h2 id="patients-heading">Patients</h2>
      <BaseButton aria-label="Search patients"
        ><BaseIcon name="search"
      /></BaseButton>
    </div>
    <ul class="patient-list__rows scroll-region">
      <PatientListItem
        v-for="patient in patients"
        :key="patient.name"
        :patient="patient"
        :selected="patient.name === selectedName"
      />
    </ul>
  </BaseCard>
</template>
<style lang="scss" scoped>
.patient-list {
  height: ds.rem(1054);
  overflow: hidden;
  &__heading {
    padding: ds.space(20);
    margin-bottom: ds.space(4);
    h2 {
      @include ds.type(heading);
    }
    :deep(.base-icon) {
      width: ds.rem(18);
      height: ds.rem(18);
    }
  }
  &__rows {
    height: ds.rem(961);
    overflow-y: auto;
    margin-right: ds.space(4);
  }
}
</style>
