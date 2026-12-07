<script setup>
import { RouterLink } from 'vue-router'
import BaseCard from '@/components/base/BaseCard.vue'
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>
<template>
  <BaseCard class="p-8" :aria-label="title">
    <h2 class="text-heading font-extrabold">{{ title }}</h2>
    <p class="mt-4 text-muted">{{ description }}</p>
    <RouterLink
      to="/"
      class="mt-6 inline-block rounded-pill bg-primary px-6 py-3 font-bold"
      >Back to patient dashboard</RouterLink
    >
  </BaseCard>
</template>
