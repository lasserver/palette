<template>
  <tr class="table-row">
    <slot />
  </tr>
</template>

<style scoped>
.table-row {
  border-bottom: 1px solid var(--color-neutral-200);
}

.table-row:last-child {
  border-bottom: none;
}

.table-row:hover {
  background-color: var(--color-neutral-100);
}
</style>
