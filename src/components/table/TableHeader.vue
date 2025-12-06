<template>
  <th class="table-header">
    <slot />
  </th>
</template>

<style scoped>
.table-header {
  padding: var(--space-2) var(--space-3);
  font-weight: 600;
  border-bottom: 1px solid var(--color-neutral-300);
}
</style>
