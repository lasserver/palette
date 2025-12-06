import type { InjectionKey, ComputedRef, Ref } from 'vue';

export type StepperSize = 'sm' | 'md' | 'lg';
export type StepperOrientation = 'horizontal' | 'vertical';

export interface StepperContext {
  currentStep: Ref<number>;
  size: Ref<StepperSize>;
  orientation: Ref<StepperOrientation>;
}

export interface StepContext {
  index: Ref<number>;
  isActive: ComputedRef<boolean>;
  isCompleted: ComputedRef<boolean>;
}

export const STEPPER_INJECTION_KEY = Symbol('Stepper') as InjectionKey<StepperContext>;
export const STEP_INJECTION_KEY = Symbol('Step') as InjectionKey<StepContext>;
