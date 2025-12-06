<template>
  <div class="code-block-header">
    <slot />
  </div>
</template>

<style scoped>
.code-block-header {
  padding: var(--space-1) var(--space-2);
  background-color: var(--color-neutral-800);
  border-bottom: 1px solid var(--color-neutral-700);
  font-size: 0.9rem;
  color: var(--color-neutral-400);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
