<script setup>
import BaseIcon from '@/components/base/BaseIcon.vue'
defineProps({ vital: { type: Object, required: true } })
</script>
<template>
  <article class="vital" :class="'vital--' + vital.key">
    <BaseIcon :name="vital.key" class="vital__icon" />
    <h3>{{ vital.label }}</h3>
    <p class="vital__value">
      {{ vital.value }}{{ vital.unit === '°F' ? '°F' : ' ' + vital.unit }}
    </p>
    <p class="vital__level flex items-center gap-2">
      <BaseIcon
        v-if="vital.levels.includes('Average')"
        :name="vital.levels.startsWith('Higher') ? 'arrow-up' : 'arrow-down'"
      />{{ vital.levels }}
    </p>
  </article>
</template>
<style lang="scss" scoped>
.vital {
  border-radius: var(--ds-radius-inner);
  padding: ds.space(16);
  min-height: ds.rem(242);
  &--respiratory {
    background: var(--ds-color-respiratory);
  }
  &--temperature {
    background: var(--ds-color-temperature);
  }
  &--heart {
    background: var(--ds-color-heart);
  }
  &__icon {
    width: ds.rem(96);
    height: ds.rem(96);
    margin-bottom: ds.space(16);
  }
  h3 {
    @include ds.type(label);
  }
  &__value {
    @include ds.type(value);
    white-space: nowrap;
  }
  &__level {
    margin-top: ds.space(16);
    @include ds.type(small);
  }
}
</style>
