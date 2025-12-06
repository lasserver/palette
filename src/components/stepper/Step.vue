<template>
  <div :class="['step', { 'step--active': isActive, 'step--completed': isCompleted }]">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide, inject, computed, toRefs } from 'vue';
import { STEPPER_INJECTION_KEY, STEP_INJECTION_KEY } from './keys';

interface Props {
  index: number;
}
const props = defineProps<Props>();

const stepperContext = inject(STEPPER_INJECTION_KEY);
if (!stepperContext) {
  throw new Error('Step must be used within a Stepper component.');
}

const { currentStep } = stepperContext;
const { index } = toRefs(props);

const isActive = computed(() => currentStep.value === props.index);
const isCompleted = computed(() => currentStep.value > props.index);

provide(STEP_INJECTION_KEY, {
  index,
  isActive,
  isCompleted,
});
</script>

<style scoped>
.step {
  display: flex;
  align-items: center;
  flex: 1;
  position: relative;
}

/* For vertical orientation */
.stepper--vertical .step {
  flex-direction: column;
  align-items: flex-start;
  flex: none;
  padding: var(--space-1) 0;
}
</style>
