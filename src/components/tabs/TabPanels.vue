<template>
  <div class="tab-panels">
    <slot />
  </div>
</template>

<script setup lang="ts">
// This component is primarily for semantic structure and styling.
</script>

<style scoped>
.tab-panels {
  margin-top: var(--space-3);
}
</style>
