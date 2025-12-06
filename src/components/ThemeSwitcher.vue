<template>
  <div class="theme-switcher">
    <button @click="setTheme('light')" :class="{ active: theme === 'light' }">
      Light
    </button>
    <button @click="setTheme('dark')" :class="{ active: theme === 'dark' }">
      Dark
    </button>
    <button @click="setTheme('system')" :class="{ active: theme === 'system' }">
      System
    </button>
  </div>
</template>

<script setup lang="ts">
import { useTheme } from '../composables/useTheme';

const { theme, setTheme } = useTheme();
</script>

<style scoped>
.theme-switcher {
  display: inline-flex;
  border: 1px solid var(--color-neutral-300);
  border-radius: var(--radius-md);
  overflow: hidden;
}

button {
  background-color: transparent;
  border: none;
  padding: var(--space-1) var(--space-2);
  cursor: pointer;
  color: var(--color-neutral-600);
  font-family: var(--font-family-sans);
  font-size: 14px;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

button:not(:last-child) {
  border-right: 1px solid var(--color-neutral-300);
}

button:hover {
  background-color: var(--color-neutral-200);
}

button.active {
  background-color: var(--color-accent);
  color: var(--color-background);
  font-weight: 600;
}
</style>
