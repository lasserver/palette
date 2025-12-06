<template>
  <div :class="['stepper', `stepper--${orientation}`]">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide, toRefs, computed } from 'vue';
import { STEPPER_INJECTION_KEY, type StepperSize, type StepperOrientation } from './keys';

interface Props {
  modelValue: number;
  size?: StepperSize;
  orientation?: StepperOrientation;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  orientation: 'horizontal',
});

const emit = defineEmits(['update:modelValue']);

const currentStep = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const { size, orientation } = toRefs(props);

provide(STEPPER_INJECTION_KEY, {
  currentStep,
  size,
  orientation,
});
</script>

<style scoped>
.stepper {
  display: flex;
  width: 100%;
}

.stepper--vertical {
  flex-direction: column;
  /* You might want to define a height or let it be defined by its content */
}
</style>
