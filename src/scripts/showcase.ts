import { prefersReducedMotion } from './preferences';
import { onScrollProgress, pinWhenItFits, ramp } from './scroll';

/** Moves each capture of the project with the scroll. Positions are counted in captions. */
export function setupShowcase() {
  const section = document.querySelector<HTMLElement>('[data-showcase]');
  const stage = section?.querySelector<HTMLElement>('[data-stage]');
  if (!section || !stage || prefersReducedMotion()) return;
  pinWhenItFits(section, stage);
  const captions = [...section.querySelectorAll<HTMLElement>('[data-caption]')];

  onScrollProgress(section, (progress) => {
    const position = progress * captions.length;
    const values = {
      '--issue': ramp(position, 0.8, 1.95),
      '--article': ramp(position, 1.9, 2.1),
      '--reading': ramp(position, 2.15, 2.8),
      '--zoom': ramp(position, 2.9, 3.25) - ramp(position, 3.85, 4.1),
      '--subscribe': ramp(position, 3.9, 4.1),
      '--home': ramp(position, 4.9, 5.1),
      '--devices': ramp(position, 4.95, 5.45),
    };
    Object.entries(values).forEach(([name, value]) => {
      section.style.setProperty(name, value.toFixed(4));
    });
    const current = Math.min(Math.floor(position), captions.length - 1);
    captions.forEach((caption, index) => {
      caption.classList.toggle('current', index === current);
      caption.classList.toggle('past', index < current);
    });
  });
}
