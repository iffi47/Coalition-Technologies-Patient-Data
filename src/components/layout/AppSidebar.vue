<script setup>
import PatientList from '@/components/patients/PatientList.vue'
defineProps({
  patients: { type: Array, default: () => [] },
  selectedName: { type: String, default: 'Jessica Taylor' },
  hoveredName: { type: String, default: null },
})
defineEmits(['inspect', 'select', 'hover'])
</script>
<template>
  <aside>
    <PatientList
      :patients="patients"
      :selected-name="selectedName"
      :hovered-name="hoveredName"
      @inspect="$emit('inspect', $event)"
      @select="$emit('select', $event)"
      @hover="$emit('hover', $event)"
    />
  </aside>
</template>
