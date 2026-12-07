<script setup>
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
defineProps({ name: { type: String, required: true } })
defineEmits(['open'])
</script>
<template>
  <li class="lab-result flex items-center justify-between">
    <span>{{ name }}</span><BaseButton
      :aria-label="'View lab result details for ' + name"
      @click="$emit('open', name)"
      ><BaseIcon name="download"
    /></BaseButton>
  </li>
</template>
<style lang="scss" scoped>
.lab-result {
  min-height: ds.rem(45);
  padding: ds.space(10) ds.space(16);
  &:nth-child(2),
  &:hover {
    background: var(--ds-color-page);
  }
  :deep(.base-icon) {
    width: ds.rem(20);
    height: ds.rem(20);
  }
}
</style>
