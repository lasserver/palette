<template>
  <button :class="buttonClasses" :disabled="disabled">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
});

const buttonClasses = computed(() => [
  'btn',
  `btn--${props.variant}`,
  `btn--${props.size}`,
]);
</script>

<style scoped>
.btn {
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-family: var(--font-family-sans);
  font-weight: 600;
  text-align: center;
  text-decoration: none;
  transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast), opacity var(--transition-fast);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

/* Sizes */
.btn--sm {
  height: var(--space-4); /* 32px */
  padding: 0 var(--space-1); /* 8px */
  font-size: 14px;
}
.btn--md {
  height: var(--space-5); /* 40px */
  padding: 0 var(--space-2); /* 16px */
  font-size: 16px;
}
.btn--lg {
  height: var(--space-6); /* 48px */
  padding: 0 var(--space-3); /* 24px */
  font-size: 18px;
}

/* Primary Variant */
.btn--primary {
  background-color: var(--color-accent);
  color: var(--color-background);
}
.btn--primary:hover {
  /* A simple way to darken/lighten. A better approach might need more color variables. */
  filter: brightness(0.9);
}
.btn--primary:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Secondary Variant */
.btn--secondary {
  background-color: transparent;
  border-color: var(--color-accent);
  color: var(--color-accent);
}
.btn--secondary:hover {
  background-color: var(--color-accent);
  color: var(--color-background);
}
.btn--secondary:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Ghost Variant */
.btn--ghost {
  background-color: transparent;
  color: var(--color-accent);
  height: var(--space-4); /* 32px */
}
.btn--ghost:hover {
  background-color: var(--color-neutral-200);
}
.btn--ghost:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Disabled State */
.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  background-color: var(--color-neutral-300);
  border-color: var(--color-neutral-300);
  color: var(--color-neutral-600);
}
/* Ensure primary disabled doesn't use accent color */
.btn--primary:disabled {
    background-color: var(--color-neutral-300);
}
.btn--secondary:disabled {
    background-color: transparent;
}
.btn--ghost:disabled {
    background-color: transparent;
}

</style>
