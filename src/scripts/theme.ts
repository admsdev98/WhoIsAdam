import { prefersReducedMotion } from './preferences';

const STORAGE_KEY = 'theme';
const REVEAL_MS = 380;

/** Light unless the visitor has chosen dark with the button. */
export const currentTheme = (): 'light' | 'dark' =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

export function onThemeChange(callback: () => void) {
  new MutationObserver(callback).observe(document.documentElement, {
    attributeFilter: ['data-theme'],
  });
}

/** The new theme grows from the button that was pressed. */
export function setupTheme() {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;

  const apply = () => {
    const theme = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
  };

  button.addEventListener('click', async () => {
    if (!document.startViewTransition || prefersReducedMotion()) {
      apply();
      return;
    }
    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.documentElement.classList.add('theme-changing');
    const transition = document.startViewTransition(apply);
    await transition.ready;
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: REVEAL_MS, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
    );
    await transition.finished;
    document.documentElement.classList.remove('theme-changing');
  });
}
