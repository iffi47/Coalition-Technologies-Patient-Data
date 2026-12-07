<script setup>
import BaseIcon from '@/components/base/BaseIcon.vue'
defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  value: { type: String, default: '—' },
})
</script>
<template>
  <div class="info-row flex items-center">
    <BaseIcon :name="icon" />
    <div>
      <dt>{{ label }}</dt>
      <dd class="font-bold">{{ value }}</dd>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.info-row {
  gap: ds.space(16);
  :deep(.base-icon) {
    width: ds.rem(42);
    height: ds.rem(42);
  }
  dd {
    margin-top: ds.space(4);
    overflow-wrap: anywhere;
  }
}
</style>
