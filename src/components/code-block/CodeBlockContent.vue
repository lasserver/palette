<template>
  <pre class="code-block-content"><code :class="`language-${lang}`"><slot /></code></pre>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';

defineProps({
  lang: {
    type: String,
    default: 'text',
  },
});
</script>

<style scoped>
.code-block-content {
  padding: var(--space-2);
  overflow-x: auto;
  font-family: 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
}
</style>
