<template>
  <div class="app-layout">
    <Sidebar :open="isSidebarOpen">
      <SidebarHeader>
        <div class="logo">
          <img :src="Logo" alt="Logo" />
          <span v-if="isSidebarOpen">LaSserver</span>
        </div>
      </SidebarHeader>
      <SidebarNav>
        <SidebarNavItem
          v-for="item in navItems"
          :key="item.name"
          :active="activeSection === item.name"
          @click="scrollToSection(item.name)"
        >
          <template #icon>
            <component :is="item.icon" />
          </template>
          {{ item.label }}
        </SidebarNavItem>
      </SidebarNav>
      <SidebarFooter>
        by LaSserver.net with ♥
      </SidebarFooter>
    </Sidebar>

    <main class="main-content" ref="mainContentRef">
      <header class="main-header">
        <Button @click="isSidebarOpen = !isSidebarOpen" variant="ghost">
          {{ isSidebarOpen ? '‹' : '›' }}
        </Button>
        <ThemeSwitcher />
      </header>
      <div class="content-wrapper">
        <MainContent />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useTheme } from './composables/useTheme';
import { Sidebar, SidebarHeader, SidebarNav, SidebarNavItem, SidebarFooter } from './components/sidebar';
import MainContent from './MainContent.vue';
import ThemeSwitcher from './components/ThemeSwitcher.vue';
import Button from './components/Button.vue';
import {
  Component as ComponentIcon,
  SquareStack,
  ListOrdered,
  FormInput,
  List as ListIcon,
  Table as TableIcon,
  Download
} from 'lucide-vue-next';
import Logo from '@/assets/images/logo.webp';

useTheme();
const isSidebarOpen = ref(true);
const activeSection = ref('buttons');

const mainContentRef = ref<HTMLElement | null>(null);

const navItems = [
  { name: 'installation', label: 'Installation', icon: Download },
  { name: 'buttons', label: 'Buttons', icon: ComponentIcon },
  { name: 'tabs', label: 'Tabs', icon: SquareStack },
  { name: 'stepper', label: 'Stepper', icon: ListOrdered },
  { name: 'form-components', label: 'Form Components', icon: FormInput },
  { name: 'list-components', label: 'List Components', icon: ListIcon },
  { name: 'table-components', label: 'Table Components', icon: TableIcon },
];

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element && mainContentRef.value) {
    const mainContentTop = mainContentRef.value.getBoundingClientRect().top;
    const elementTop = element.getBoundingClientRect().top;
    mainContentRef.value.scrollTo({
      top: elementTop - mainContentTop + mainContentRef.value.scrollTop,
      behavior: 'smooth',
    });
    activeSection.value = id;
  }
};

onMounted(() => {
  if (window.location.hash) {
    const id = window.location.hash.substring(1);
    scrollToSection(id);
  }
});
</script>

<style>
body {
  padding: 0;
}

.app-layout {
  display: flex;
  height: 100vh;
}

.main-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow-y: auto;
}

.main-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--color-neutral-200);
  flex-shrink: 0;
}

.content-wrapper {
  padding: var(--space-3);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 20px;
  font-weight: 600;
  padding: var(--space-1) 0;
}

.logo img {
  width: 32px;
  height: 32px;
}
</style>
