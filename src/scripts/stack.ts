import { hasEffects } from './preferences';

const RESIZE = { duration: 450, easing: 'cubic-bezier(0.2, 0.9, 0.25, 1)' };

/** The four areas hang from the title. Opening one closes the one that was open. */
export function setupStack() {
  const section = document.querySelector<HTMLElement>('[data-stack]');
  const tree = section?.querySelector<HTMLElement>('[data-tree]');
  if (!section || !tree) return;
  const areas = [...section.querySelectorAll<HTMLElement>('[data-area]')];
  const buttons = [...section.querySelectorAll<HTMLButtonElement>('[data-root]')];

  const open = (chosen: number) => {
    const height = tree.offsetHeight;
    section.style.setProperty('--group', buttons[chosen].dataset.color ?? '');
    section.style.setProperty('--chosen', String(chosen));
    buttons.forEach((button, index) => {
      button.setAttribute('aria-expanded', String(index === chosen));
    });
    areas.forEach((area, index) => {
      area.classList.toggle('open', index === chosen);
      area.classList.toggle('waiting', index !== chosen);
    });
    // What comes below moves along, instead of jumping.
    if (hasEffects() && tree.offsetHeight !== height) {
      tree.animate({ height: [`${height}px`, `${tree.offsetHeight}px`] }, RESIZE);
    }
  };
  buttons.forEach((button, index) => button.addEventListener('click', () => open(index)));
  if (!hasEffects()) return;

  // The first area grows when it is seen for the first time.
  areas.forEach((area) => area.classList.add('waiting'));
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      areas.find((area) => area.classList.contains('open'))?.classList.remove('waiting');
    },
    { rootMargin: '0px 0px -25% 0px' },
  );
  observer.observe(tree);
}
