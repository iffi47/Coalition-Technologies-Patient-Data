<script setup>
import { ref, computed, nextTick } from 'vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import PatientListItem from './PatientListItem.vue'
const props = defineProps({
  patients: { type: Array, default: () => [] },
  selectedName: { type: String, default: 'Jessica Taylor' },
  hoveredName: { type: String, default: null },
})
const emit = defineEmits(['inspect', 'select', 'hover'])
const searchOpen = ref(false)
const query = ref('')
const searchInput = ref(null)
const filteredPatients = computed(() =>
  props.patients.filter((patient) =>
    patient.name.toLowerCase().includes(query.value.trim().toLowerCase()),
  ),
)
async function toggleSearch() {
  searchOpen.value = !searchOpen.value
  query.value = ''
  await nextTick()
  searchInput.value?.focus()
}
</script>
<template>
  <BaseCard class="patient-list" aria-labelledby="patients-heading">
    <div class="patient-list__heading flex items-center justify-between">
      <h2 id="patients-heading">Patients</h2>
      <BaseButton
        aria-label="Search patients"
        :aria-expanded="searchOpen"
        aria-controls="patient-search"
        @click="toggleSearch"
        ><BaseIcon name="search"
      /></BaseButton>
    </div>
    <div v-if="searchOpen" id="patient-search" class="px-5 pb-4">
      <label for="patient-query" class="sr-only">Search patients by name</label>
      <input
        id="patient-query"
        ref="searchInput"
        v-model="query"
        type="search"
        placeholder="Search by name"
        class="w-full rounded-inner bg-page px-3 py-2"
      />
      <p class="mt-2 text-muted" role="status">
        {{ filteredPatients.length }} patients found
      </p>
    </div>
    <ul class="patient-list__rows scroll-region">
      <PatientListItem
        v-for="patient in filteredPatients"
        :key="patient.name"
        :patient="patient"
        :selected="patient.name === selectedName"
        :hovered="patient.name === hoveredName"
        @inspect="emit('inspect', patient)"
        @select="emit('select', patient)"
        @hover="emit('hover', $event)"
      />
    </ul>
  </BaseCard>
</template>
<style lang="scss" scoped>
.patient-list {
  height: ds.rem(1054);
  display: flex;
  flex-direction: column;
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
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    margin-right: ds.space(4);
  }
}
</style>
