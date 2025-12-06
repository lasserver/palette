<template>
  <div class="step-separator">
    <div :class="['separator-track', { 'separator-track--completed': isCompleted }]"></div>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import { STEP_INJECTION_KEY } from './keys';

const stepContext = inject(STEP_INJECTION_KEY);
if (!stepContext) {
  throw new Error('StepSeparator must be used within a Step component.');
}

const { isCompleted } = stepContext;
</script>

<style scoped>
.step-separator {
  flex: 1;
  height: 2px;
  background-color: var(--color-neutral-300);
  margin: 0 var(--space-1);
  position: relative;
  top: calc(var(--space-4) / 2); /* Align with the middle of the indicator */
}

.separator-track {
  height: 100%;
  width: 100%;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--transition-fast);
}

.separator-track--completed {
  transform: scaleX(1);
}

/* For vertical orientation */
.stepper--vertical .step-separator {
  position: absolute;
  top: calc(var(--space-4) + var(--space-1)); /* Position below the indicator */
  left: calc(var(--space-4) / 2); /* Center with the indicator */
  width: 2px;
  height: calc(100% - var(--space-4));
  flex: none;
  margin: 0;
}

.stepper--vertical .separator-track {
    transform: scaleY(0);
    transform-origin: top;
}

.stepper--vertical .separator-track--completed {
    transform: scaleY(1);
}
</style>
