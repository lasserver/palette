<template>
  <div class="tab-list">
    <slot />
  </div>
</template>

<script setup lang="ts">
// This component is primarily for semantic structure and styling.
</script>

<style scoped>
.tab-list {
  display: flex;
  border-bottom: 1px solid var(--color-neutral-300);
}
</style>
