<script setup>
import { portraits } from '@/assets/artwork'
import BaseAvatar from '@/components/base/BaseAvatar.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
defineProps({
  patient: { type: Object, required: true },
  selected: { type: Boolean, default: false },
  hovered: { type: Boolean, default: false },
})
const emit = defineEmits(['inspect', 'select', 'hover'])
</script>
<template>
  <li
    class="patient-row flex items-center"
    :class="{
      'patient-row--selected': selected,
      'patient-row--hovered': hovered,
    }"
    :aria-current="selected ? true : undefined"
    @mouseenter="emit('hover', patient)"
    @mouseleave="emit('hover', null)"
  >
    <BaseButton
      class="patient-row__select"
      :aria-pressed="selected"
      @click="emit('select', patient)"
    >
      <BaseAvatar
        :src="portraits[patient.name] || patient.profilePicture"
        :alt="patient.name"
        class="patient-row__avatar"
      />
      <span class="min-w-0 flex-1 text-left">
        <span class="block font-bold">{{ patient.name }}</span>
        <span class="block text-muted">{{ patient.gender }}, {{ patient.age }}</span>
      </span>
    </BaseButton>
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
  &--selected,
  &--hovered {
    background: var(--ds-color-selected);
  }
  &__select {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: ds.space(12);
    text-align: left;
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
