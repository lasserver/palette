<template>
  <header class="sidebar-header">
    <slot />
  </header>
</template>

<script setup lang="ts">
// This component is primarily for semantic structure and styling.
</script>

<style scoped>
.sidebar-header {
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-2);
  margin-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-neutral-200);
  flex-shrink: 0;
}
</style>
