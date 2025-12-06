<template>
  <div v-show="isActive" class="tab-panel">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue';
import { TABS_INJECTION_KEY } from './keys';

interface Props {
  name: string;
}
const props = defineProps<Props>();

const context = inject(TABS_INJECTION_KEY);

if (!context) {
  throw new Error('TabPanel component must be used within a Tabs component.');
}

const { activeTab } = context;

const isActive = computed(() => activeTab.value === props.name);
</script>

<style scoped>
.tab-panel {
  /* Add any panel-specific styling here if needed */
}
</style>
