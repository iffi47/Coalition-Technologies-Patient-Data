<script setup>
defineProps({ as: { type: String, default: 'section' } })
</script>
<template>
  <component :is="as" class="min-w-0 rounded-card bg-surface"
    ><slot
  /></component>
</template>
