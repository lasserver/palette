<template>
  <div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide, computed } from 'vue';
import { TABS_INJECTION_KEY } from './keys';

interface Props {
  modelValue: string;
}
const props = defineProps<Props>();

const emit = defineEmits(['update:modelValue']);

const activeTab = computed(() => props.modelValue);

const selectTab = (tabName: string) => {
  emit('update:modelValue', tabName);
};

provide(TABS_INJECTION_KEY, {
  activeTab,
  selectTab,
});
</script>
