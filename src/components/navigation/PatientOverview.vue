<script setup>
import { RouterLink } from 'vue-router'
import BaseCard from '@/components/base/BaseCard.vue'
import VitalCard from '@/components/diagnosis/VitalCard.vue'
defineProps({
  patient: { type: Object, required: true },
  vitals: { type: Array, default: () => [] },
  diagnoses: { type: Number, default: 0 },
  labs: { type: Number, default: 0 },
})
</script>
<template>
  <BaseCard class="p-8">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 class="text-heading font-extrabold">
          {{ patient.name }}’s overview
        </h2>
        <p class="mt-2 text-muted">
          {{ diagnoses }} diagnoses · {{ labs }} lab results
        </p>
      </div>
      <RouterLink to="/" class="rounded-pill bg-primary px-6 py-3 font-bold"
        >View patient record</RouterLink
      >
    </div>
    <div class="mt-8 grid gap-5 md:grid-cols-3">
      <VitalCard v-for="vital in vitals" :key="vital.key" :vital="vital" />
    </div>
    <p v-if="!vitals.length" class="mt-6">
      No recent vital readings are available.
    </p>
  </BaseCard>
</template>
