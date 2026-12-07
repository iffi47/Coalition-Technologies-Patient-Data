<script setup>
import { portraits } from '@/assets/artwork'
import BaseAvatar from '@/components/base/BaseAvatar.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
defineProps({
  patient: { type: Object, required: true },
  selected: { type: Boolean, default: false },
})
defineEmits(['inspect'])
</script>
<template>
  <li
    class="patient-row flex items-center"
    :class="{ 'patient-row--selected': selected }"
    :aria-current="selected ? true : undefined"
  >
    <BaseAvatar
      :src="portraits[patient.name] || patient.profilePicture"
      :alt="patient.name"
      class="patient-row__avatar"
    />
    <div class="min-w-0 flex-1">
      <p class="font-bold">{{ patient.name }}</p>
      <p class="text-muted">{{ patient.gender }}, {{ patient.age }}</p>
    </div>
    <BaseButton
      :aria-label="'View summary for ' + patient.name"
      @click="$emit('inspect')"
      ><BaseIcon name="more-horizontal"
    /></BaseButton>
  </li>
</template>
<style lang="scss" scoped>
.patient-row {
  min-height: ds.rem(80);
  gap: ds.space(12);
  padding: ds.space(16) ds.space(20);
  &--selected {
    background: var(--ds-color-selected);
  }
  &__avatar {
    width: ds.rem(48);
    height: ds.rem(48);
  }
  :deep(.base-icon) {
    width: ds.rem(18);
    height: ds.rem(18);
  }
}
</style>
