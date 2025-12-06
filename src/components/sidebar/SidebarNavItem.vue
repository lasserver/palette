<template>
  <a :class="['nav-item', { 'nav-item--active': active, 'closed': !isOpen }]">
    <span class="icon">
      <slot name="icon"></slot>
    </span>
    <span class="label">
      <slot></slot>
    </span>
  </a>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue';
import { SIDEBAR_INJECTION_KEY } from './keys';

interface Props {
  active?: boolean;
}

withDefaults(defineProps<Props>(), {
  active: false,
});

const sidebarContext = inject(SIDEBAR_INJECTION_KEY);
const isOpen = computed(() => sidebarContext?.isOpen.value ?? true);

</script>

<style scoped>
.nav-item {
  display: flex;
  align-items: center;
  padding: var(--space-1) var(--space-2);
  margin: var(--space-1) 0;
  border-radius: var(--radius-md);
  color: var(--color-neutral-700);
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
  position: relative;
  overflow: hidden;
  white-space: nowrap;
}

.nav-item:hover {
  background-color: var(--color-neutral-200);
}

.nav-item--active {
  color: var(--color-accent);
  font-weight: 600;
  background-color: var(--color-neutral-200);
}

.nav-item--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: var(--color-accent);
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
  transition: width 150ms ease-in-out;
}

.icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--space-4);
  height: var(--space-4);
  flex-shrink: 0; /* Prevent icon from shrinking */
}

.icon :deep(svg) {
  width: 20px;
  height: 20px;
}

.label {
  margin-left: var(--space-2);
  transition: opacity 150ms ease-in-out, width 150ms ease-in-out, margin-left 150ms ease-in-out;
}

/* Styles for closed state */
.closed .label {
  opacity: 0;
  width: 0;
  margin-left: 0;
}

.closed.nav-item--active::before {
  width: 0; /* Hide by reducing width instead of display:none for transition */
}

.closed.nav-item {
  justify-content: center;
  padding: var(--space-1);
}
</style>
