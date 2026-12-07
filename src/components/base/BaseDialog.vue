<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import BaseButton from './BaseButton.vue'
defineProps({ title: { type: String, required: true } })
const emit = defineEmits(['close'])
const dialog = ref(null)
let previousFocus
onMounted(() => {
  previousFocus = document.activeElement
  dialog.value.showModal()
})
onBeforeUnmount(() => {
  dialog.value?.close()
  previousFocus?.focus()
})
</script>

<template>
  <dialog
    ref="dialog"
    class="base-dialog"
    aria-labelledby="dialog-title"
    @close="emit('close')"
    @click="(event) => event.target === dialog && emit('close')"
  >
    <header class="mb-6 flex items-center justify-between gap-4">
      <h2 id="dialog-title" class="text-heading font-extrabold">{{ title }}</h2>
      <BaseButton
        aria-label="Close dialog"
        class="rounded-pill bg-page px-3 py-2"
        @click="emit('close')"
        >✕</BaseButton
      >
    </header>
    <slot />
  </dialog>
</template>

<style lang="scss" scoped>
.base-dialog {
  margin: auto;
  width: min(calc(100% - #{ds.space(32)}), #{ds.rem(620)});
  max-height: calc(100dvh - #{ds.space(48)});
  padding: ds.space(28);
  overflow-y: auto;
  border: 0;
  @include ds.card-surface;
  color: var(--ds-color-ink);
  &::backdrop {
    background: rgb(7 38 53 / 45%);
  }
}
</style>
