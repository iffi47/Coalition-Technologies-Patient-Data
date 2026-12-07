<script setup>
import { RouterLink } from 'vue-router'
import BaseAvatar from '@/components/base/BaseAvatar.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { icons, clinicianPortrait } from '@/assets/artwork'

defineProps({ activeView: { type: String, default: 'Patients' } })
defineEmits(['settings', 'account'])

const navigation = [
  { label: 'Overview', icon: 'overview' },
  { label: 'Patients', icon: 'patients' },
  { label: 'Schedule', icon: 'schedule' },
  { label: 'Message', icon: 'message' },
  { label: 'Transactions', icon: 'transactions' },
]
</script>

<template>
  <header class="app-header">
    <img :src="icons.logo" alt="Tech.Care" class="app-header__logo" />
    <nav aria-label="Main navigation" class="app-header__nav">
      <RouterLink
        v-for="item in navigation"
        :key="item.label"
        :to="{
          path: '/',
          query:
            item.label === 'Patients' ? {} : { view: item.label.toLowerCase() },
        }"
        class="app-header__link"
        :class="{ 'app-header__link--active': item.label === activeView }"
        :aria-current="item.label === activeView ? 'page' : undefined"
      >
        <BaseIcon :name="item.icon" />{{ item.label }}
      </RouterLink>
    </nav>
    <div class="app-header__account">
      <BaseAvatar
        :src="clinicianPortrait"
        alt="Dr. Jose Simmons"
        loading="eager"
        class="app-header__avatar"
      />
      <div class="app-header__identity">
        <p class="font-bold">Dr. Jose Simmons</p>
        <p class="text-muted">General Practitioner</p>
      </div>
      <div class="app-header__actions">
        <BaseButton aria-label="Settings" @click="$emit('settings')"
          ><BaseIcon name="settings"
        /></BaseButton>
        <BaseButton aria-label="More account options" @click="$emit('account')"
          ><BaseIcon name="more-vertical"
        /></BaseButton>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ds.space(16);
  padding: ds.space(16);
  background: var(--ds-color-surface);
  border-radius: ds.rem(24);
  &__logo {
    width: ds.rem(211);
    height: ds.rem(48);
  }
  &__nav {
    display: flex;
    overflow-x: auto;
    order: 3;
    width: 100%;
    gap: ds.space(8);
  }
  &__link {
    display: flex;
    align-items: center;
    gap: ds.space(9);
    padding: ds.space(11) ds.space(16);
    white-space: nowrap;
    border-radius: var(--ds-radius-pill);
    font-weight: 700;
  }
  &__link--active {
    background: var(--ds-color-primary);
  }
  &__link :deep(.base-icon) {
    width: ds.rem(19);
    height: ds.rem(19);
  }
  &__account {
    display: flex;
    align-items: center;
    gap: ds.space(8);
  }
  &__avatar {
    width: ds.rem(44);
    height: ds.rem(44);
  }
  &__identity {
    display: none;
  }
  &__actions {
    display: flex;
    align-items: center;
    gap: ds.space(12);
    padding-left: ds.space(12);
    border-left: ds.rem(1) solid var(--ds-color-divider);
  }
  &__actions :deep(.base-icon) {
    width: ds.rem(20);
    height: ds.rem(20);
  }
  @include ds.up(md) {
    &__identity {
      display: block;
    }
  }
  @include ds.up(xl) {
    flex-wrap: nowrap;
    height: ds.rem(72);
    padding: ds.space(12) ds.space(32);
    border-radius: ds.rem(70);
    &__nav {
      width: auto;
      order: 0;
      gap: ds.space(8);
    }
  }
}
</style>
