<template>
  <aside :class="['sidebar', { 'sidebar--closed': !open }]">
    <slot />
  </aside>
</template>

<script setup lang="ts">
import { provide, toRefs } from 'vue';
import { SIDEBAR_INJECTION_KEY } from './keys';

interface Props {
  open?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  open: true,
});

const { open } = toRefs(props);

provide(SIDEBAR_INJECTION_KEY, {
  isOpen: open,
});
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  width: 256px;
  height: 100vh;
  background-color: var(--color-neutral-100);
  border-right: 1px solid var(--color-neutral-200);
  transition: width var(--transition-fast);
  overflow: hidden;
}

.sidebar--closed {
  width: calc(var(--space-4) + var(--space-2) * 2); /* Indicator size + padding */
}
</style>
