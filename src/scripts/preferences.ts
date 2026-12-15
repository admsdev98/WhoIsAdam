/** Set before the first paint by the script in the layout. */
export const hasEffects = () => document.documentElement.dataset.effects !== 'off';

/** The effects are wired when the page loads, so changing them loads it again. */
export function setupEffectsToggle() {
  document.querySelector('[data-effects-toggle]')?.addEventListener('click', () => {
    localStorage.setItem('effects', hasEffects() ? 'off' : 'on');
    location.reload();
  });
}
