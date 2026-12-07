<script setup>
defineProps({
  interactive: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
})
defineEmits(['click'])
</script>
<template>
  <button
    type="button"
    :disabled="disabled || !interactive"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>
