<template>
  <nav class="sidebar-nav">
    <slot />
  </nav>
</template>

<script setup lang="ts">
// This component is primarily for semantic structure and styling.
</script>

<style scoped>
.sidebar-nav {
  flex-grow: 1; /* Takes up available space */
  padding: 0 var(--space-2);
  overflow-y: auto;
}
</style>
