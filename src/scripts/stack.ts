import { drawCables } from './cables';
import { hasEffects } from './preferences';
import { setupSkillNote } from './skill-note';

const RESIZE = { duration: 450, easing: 'cubic-bezier(0.2, 0.9, 0.25, 1)' };
const ARROWS: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

/** Tabs with the technologies hanging from their groups. */
export function setupStack() {
  const section = document.querySelector<HTMLElement>('[data-stack]');
  const board = section?.querySelector<HTMLElement>('[data-board]');
  if (!section || !board) return;
  const tabs = [...section.querySelectorAll<HTMLButtonElement>('[data-tab]')];
  const panels = [...section.querySelectorAll<HTMLElement>('[data-panel]')];
  const note = setupSkillNote(board);

  // The cables go from box to box, so they are drawn again when the boxes change their size.
  const sizes = new ResizeObserver((entries) =>
    entries.forEach(({ target }) => drawCables(target as HTMLElement)),
  );
  section.querySelectorAll('[data-group]').forEach((group) => sizes.observe(group));

  const open = (chosen: number) => {
    if (tabs[chosen].getAttribute('aria-selected') === 'true') return;
    note.hide();
    const height = board.offsetHeight;
    section.style.setProperty('--area', tabs[chosen].dataset.color ?? '');
    section.style.setProperty('--tab', String(chosen));
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-selected', String(index === chosen));
      tab.tabIndex = index === chosen ? 0 : -1;
    });
    panels.forEach((panel, index) => {
      panel.classList.toggle('open', index === chosen);
      panel.classList.toggle('waiting', index !== chosen);
    });
    // What comes below moves along, instead of jumping.
    if (hasEffects() && board.offsetHeight !== height) {
      board.animate({ height: [`${height}px`, `${board.offsetHeight}px`] }, RESIZE);
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => open(index));
    tab.addEventListener('keydown', ({ key }) => {
      const step = ARROWS[key];
      if (!step) return;
      const next = (index + step + tabs.length) % tabs.length;
      open(next);
      tabs[next].focus();
    });
  });
  if (!hasEffects()) return;

  // The first tab grows when it is seen for the first time.
  panels.forEach((panel) => panel.classList.add('waiting'));
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      panels.find((panel) => panel.classList.contains('open'))?.classList.remove('waiting');
    },
    { rootMargin: '0px 0px -25% 0px' },
  );
  observer.observe(board);
}
