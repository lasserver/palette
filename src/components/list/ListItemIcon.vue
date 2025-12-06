<template>
  <div class="list-item-icon">
    <slot />
  </div>
</template>

<style scoped>
.list-item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  font-size: 1.2rem;
  color: var(--color-text);
}
</style>
