<script setup>
defineProps({ interactive: { type: Boolean, default: false } })
</script>
<template>
  <button type="button" :aria-disabled="interactive ? undefined : true">
    <slot />
  </button>
</template>
