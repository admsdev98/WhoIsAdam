import { prefersReducedMotion } from './preferences';
import { onScrollProgress, pinWhenItFits } from './scroll';
import { currentTheme, onThemeChange } from './theme';
import { layerAt } from './tower';

/** Where a group is at rest on screen, counted from the start of its share of the scroll. */
const GROUP_ENTRY = 0.25;
/** The pile follows the scroll from behind, and never run past a comfortable speed. */
const FOLLOW = { pull: 4.5, maxPerSecond: 0.3, close: 0.0002 };
const MAX_FRAME_SECONDS = 1 / 20;

function hasWebGL(): boolean {
  return Boolean(document.createElement('canvas').getContext('webgl2'));
}

/** A pile of layers, one per technology group. Without 3D, the groups show as a list. */
export function setupStack() {
  const section = document.querySelector<HTMLElement>('[data-stack]');
  const stage = section?.querySelector<HTMLElement>('[data-stage]');
  const canvas = section?.querySelector('canvas');
  if (!section || !stage || !canvas || prefersReducedMotion() || !hasWebGL()) return;

  pinWhenItFits(section, stage);
  const groups = [...section.querySelectorAll<HTMLButtonElement>('[data-group]')];
  const looks = groups.map(({ dataset }) => ({
    color: dataset.color ?? '',
    logos: JSON.parse(dataset.logos ?? '[]') as string[],
  }));
  let target = 0;
  let progress = 0;
  let onScreen = -1;
  let frame = 0;
  let setLayer = (_: number) => {};

  const show = () => {
    const layer = layerAt(progress, groups.length);
    setLayer(layer);
    const shown = Math.round(layer);
    if (shown === onScreen) return;
    onScreen = shown;
    section.style.setProperty('--group', looks[shown].color);
    groups.forEach((group, index) => {
      group.classList.toggle('past', index < shown);
      if (index === shown) group.setAttribute('aria-current', 'true');
      else group.removeAttribute('aria-current');
    });
  };

  const choose = (index: number) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const length = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (length * (index + GROUP_ENTRY)) / groups.length });
  };
  groups.forEach((group, index) => group.addEventListener('click', () => choose(index)));

  const follow = (previous: number) => {
    frame = requestAnimationFrame((now) => {
      const seconds = Math.min((now - previous) / 1000, MAX_FRAME_SECONDS);
      const limit = FOLLOW.maxPerSecond * seconds;
      const step = (target - progress) * (1 - Math.exp(-FOLLOW.pull * seconds));
      progress += Math.min(Math.max(step, -limit), limit);
      const hasArrived = Math.abs(target - progress) < FOLLOW.close;
      if (hasArrived) progress = target;
      show();
      frame = 0;
      if (!hasArrived) follow(now);
    });
  };

  onScrollProgress(section, (value) => {
    target = value;
    if (!frame && target !== progress) follow(performance.now());
  });
  show();

  // The 3D library is heavy, so it waits until the section is one screen away.
  const loader = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      const { createTowerScene } = await import('./tower-scene');
      const scene = createTowerScene(canvas, looks, currentTheme, choose);
      onThemeChange(scene.paint);
      setLayer = scene.setLayer;
      setLayer(layerAt(progress, groups.length));
      canvas.classList.add('ready');
    },
    { rootMargin: '100% 0px' },
  );
  loader.observe(section);
}
