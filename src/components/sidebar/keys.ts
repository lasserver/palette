import type { InjectionKey, Ref } from 'vue';

export interface SidebarContext {
  isOpen: Ref<boolean>;
}

export const SIDEBAR_INJECTION_KEY = Symbol('Sidebar') as InjectionKey<SidebarContext>;
