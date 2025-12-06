<template>
  <li class="list-item">
    <slot />
  </li>
</template>

<style scoped>
.list-item {
  display: flex;
  align-items: center;
  padding: var(--space-2) var(--space-3);
  gap: var(--space-2);
  border-bottom: 1px solid var(--color-neutral-200);
}

.list-item:last-child {
  border-bottom: none;
}

.list-item:hover {
  background-color: var(--color-neutral-100);
}
</style>
