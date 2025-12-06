<template>
  <footer class="sidebar-footer">
    <slot />
  </footer>
</template>

<script setup lang="ts">
// This component is primarily for semantic structure and styling.
</script>

<style scoped>
.sidebar-footer {
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-2);
  margin-top: var(--space-2);
  border-top: 1px solid var(--color-neutral-200);
  flex-shrink: 0;
}
</style>
