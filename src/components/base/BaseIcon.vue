<script setup>
import { icons } from '@/assets/artwork'
defineProps({
  name: { type: String, required: true },
  label: { type: String, default: '' },
})
</script>
<template>
  <img
    :src="icons[name]"
    :alt="label"
    class="base-icon"
    :aria-hidden="label ? undefined : true"
  />
</template>
<style lang="scss" scoped>
.base-icon {
  display: inline-block;
  width: 1em;
  height: 1em;
  object-fit: contain;
  flex-shrink: 0;
}
</style>
