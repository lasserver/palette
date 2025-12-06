<template>
  <button :class="{ 'tab': true, 'active': isActive }" @click="onClick">
    <slot />
  </button>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue';
import { TABS_INJECTION_KEY } from './keys';

interface Props {
  name: string;
}
const props = defineProps<Props>();

const context = inject(TABS_INJECTION_KEY);

if (!context) {
  throw new Error('Tab component must be used within a Tabs component.');
}

const { activeTab, selectTab } = context;

const isActive = computed(() => activeTab.value === props.name);

const onClick = () => {
  selectTab(props.name);
};
</script>

<style scoped>
.tab {
  background-color: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--color-neutral-600);
  cursor: pointer;
  font-family: var(--font-family-sans);
  font-size: 16px;
  padding: var(--space-1) var(--space-2);
  margin-bottom: -1px; /* To overlap the TabList border */
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.tab:hover {
  color: var(--color-text);
}

.tab.active {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

.tab:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
  border-radius: var(--radius-sm);
}
</style>
