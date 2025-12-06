import { ref, watchEffect } from 'vue';

type Theme = 'light' | 'dark' | 'system';

const theme = ref<Theme>((localStorage.getItem('theme') as Theme) || 'system');

export function useTheme() {
  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme;
    localStorage.setItem('theme', newTheme);
  };

  watchEffect(() => {
    const root = document.documentElement;
    // Remove all theme classes
    root.classList.remove('light', 'dark', 'system');
    // Add the current theme class
    root.classList.add(theme.value);

    // For 'system' theme, we don't need to do anything extra here.
    // The CSS media query `prefers-color-scheme` will handle it automatically
    // when the `system` class is present.
  });

  return {
    theme,
    setTheme,
  };
}
