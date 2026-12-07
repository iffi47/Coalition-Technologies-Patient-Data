<script setup>
defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  loading: {
    type: String,
    default: 'lazy',
    validator: (value) => ['eager', 'lazy'].includes(value),
  },
})
</script>
<template>
  <img
    :src="src"
    :alt="alt"
    :loading="loading"
    class="rounded-pill object-cover"
  />
</template>
