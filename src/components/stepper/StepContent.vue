<template>
  <div :class="['step-content', { 'step-content--active': isActive, 'step-content--completed': isCompleted }]">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import { STEP_INJECTION_KEY } from './keys';

const stepContext = inject(STEP_INJECTION_KEY);
if (!stepContext) {
  throw new Error('StepContent must be used within a Step component.');
}

const { isActive, isCompleted } = stepContext;
</script>

<style scoped>
.step-content {
  margin-left: var(--space-1);
  color: var(--color-neutral-600);
  transition: color var(--transition-fast);
}

.step-content--active {
  color: var(--color-text);
  font-weight: 600;
}

.step-content--completed {
  color: var(--color-text);
}

/* For vertical orientation */
.stepper--vertical .step-content {
  margin-left: 0;
  margin-top: var(--space-1);
  padding-left: calc(var(--space-4) + var(--space-2)); /* Align with content of horizontal steps */
}
</style>
