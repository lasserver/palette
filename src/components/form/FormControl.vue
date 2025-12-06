<template>
  <div class="form-control">
    <slot />
  </div>
</template>

<style scoped>
.form-control {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}
</style>
