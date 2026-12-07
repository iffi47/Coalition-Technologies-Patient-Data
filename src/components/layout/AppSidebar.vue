<script setup>
import PatientList from '@/components/patients/PatientList.vue'
defineProps({
  patients: { type: Array, default: () => [] },
  selectedName: { type: String, default: 'Jessica Taylor' },
})
</script>
<template>
  <aside>
    <PatientList :patients="patients" :selected-name="selectedName" />
  </aside>
</template>
