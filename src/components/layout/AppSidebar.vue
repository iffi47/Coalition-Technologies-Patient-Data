<script setup>
import PatientList from '@/components/patients/PatientList.vue'
defineProps({
  patients: { type: Array, default: () => [] },
  selectedName: { type: String, default: 'Jessica Taylor' },
})
defineEmits(['inspect'])
</script>
<template>
  <aside>
    <PatientList
      :patients="patients"
      :selected-name="selectedName"
      @inspect="$emit('inspect', $event)"
    />
  </aside>
</template>
