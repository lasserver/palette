<template>
  <div class="step-indicator">
    <span class="indicator-content">
      <svg v-if="isCompleted" class="checkmark" viewBox="0 0 24 24">
        <path fill="currentColor" d="M9,16.17L4.83,12l-1.42,1.41L9,19 21,7l-1.41-1.41L9,16.17z" />
      </svg>
      <span v-else>{{ index + 1 }}</span>
    </span>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import { STEP_INJECTION_KEY } from './keys';

const stepContext = inject(STEP_INJECTION_KEY);
if (!stepContext) {
  throw new Error('StepIndicator must be used within a Step component.');
}

const { index, isActive, isCompleted } = stepContext;
</script>

<style scoped>
.step-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-4); /* 32px */
  height: var(--space-4); /* 32px */
  border: 2px solid var(--color-neutral-400);
  border-radius: 50%;
  background-color: var(--color-background);
  color: var(--color-neutral-600);
  font-weight: 600;
  transition: border-color var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast);
  position: relative;
  z-index: 1;
}

.step--active .step-indicator {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.step--completed .step-indicator {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-background);
}

.checkmark {
  width: 20px;
  height: 20px;
}
</style>
