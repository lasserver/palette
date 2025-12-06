<template>
  <div class="list-item-text">
    <slot />
  </div>
</template>

<style scoped>
.list-item-text {
  flex-grow: 1;
  color: var(--color-text);
}
</style>
