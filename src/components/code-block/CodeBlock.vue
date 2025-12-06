<template>
  <div class="code-block">
    <slot />
  </div>
</template>

<style scoped>
.code-block {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-neutral-900);
  color: var(--color-neutral-100);
}
</style>
