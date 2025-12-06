import type { InjectionKey, ComputedRef } from 'vue';

export interface TabsContext {
  activeTab: ComputedRef<string>;
  selectTab: (tabName: string) => void;
}

export const TABS_INJECTION_KEY = Symbol('Tabs') as InjectionKey<TabsContext>;
