<template>
  <td class="table-cell">
    <slot />
  </td>
</template>

<style scoped>
.table-cell {
  padding: var(--space-2) var(--space-3);
  color: var(--color-text);
}
</style>
