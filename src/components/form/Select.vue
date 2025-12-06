<script setup lang="ts">
defineProps<{
  modelValue?: string | number;
}>();

defineEmits(['update:modelValue']);
</script>

<template>
  <select
    class="form-select"
    :value="modelValue"
    @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <slot />
  </select>
</template>

<style scoped>
.form-select {
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-background);
  color: var(--color-text-primary);
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
  appearance: none; /* ネイティブのドロップダウン矢印を非表示 */
  background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%20viewBox%3D%220%200%20292.4%20292.4%22%3E%3Cpath%20fill%3D%22%23000000%22%20d%3D%22M287%20197.2L159.7%2069.8c-4.6-4.6-12-4.6-16.6%200L5.4%20197.2c-4.6%204.6-4.6%2012%200%2016.6l14.7%2014.7c4.6%204.6%2012%204.6%2016.6%200l118.8-118.7L255.7%20228.5c4.6%204.6%2012%204.6%2016.6%200l14.7-14.7c4.6-4.6%204.6-12%200-16.6z%22%2F%3E%3C%2Fsvg%3E');
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 12px;
  padding-right: 30px; /* 矢印のスペースを確保 */
}

.form-select:focus {
  outline: none;
  border-color: var(--color-accent-light);
  box-shadow: 0 0 0 2px var(--color-accent-light-shadow);
}

.dark .form-select:focus {
  border-color: var(--color-accent-dark);
  box-shadow: 0 0 0 2px var(--color-accent-dark-shadow);
}

/* Dark mode arrow color */
.dark .form-select {
  background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%20viewBox%3D%220%200%20292.4%20292.4%22%3E%3Cpath%20fill%3D%22%23e0e0e0%22%20d%3D%22M287%20197.2L159.7%2069.8c-4.6-4.6-12-4.6-16.6%200L5.4%20197.2c-4.6%204.6-4.6%2012%200%2016.6l14.7%2014.7c4.6%204.6%2012%204.6%2016.6%200l118.8-118.7L255.7%20228.5c4.6%204.6%2012%204.6%2016.6%200l14.7-14.7c4.6-4.6%204.6-12%200-16.6z%22%2F%3E%3C%2Fsvg%3E');
}
</style>
