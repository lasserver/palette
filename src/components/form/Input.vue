<script setup lang="ts">
defineProps<{
  modelValue?: string;
}>();

defineEmits(['update:modelValue']);
</script>

<template>
  <input
    class="form-input"
    :value="modelValue"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<style scoped>
.form-input {
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-background);
  color: var(--color-text-primary);
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: var(--color-accent-light);
  box-shadow: 0 0 0 2px var(--color-accent-light-shadow);
}

.dark .form-input:focus {
  border-color: var(--color-accent-dark);
  box-shadow: 0 0 0 2px var(--color-accent-dark-shadow);
}
</style>
