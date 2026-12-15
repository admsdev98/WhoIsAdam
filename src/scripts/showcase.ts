import { hasEffects } from './preferences';
import { onScrollProgress, pinWhenItFits, ramp, stepAt } from './scroll';

/** Goes to 1 and comes back to 0 inside a stretch of the scroll. */
const pulse = (position: number, from: number, to: number) =>
  ramp(position, from, from + 0.15) - ramp(position, to - 0.1, to);

/** Moves each capture of the project with the scroll. Positions are counted in captions. */
export function setupShowcase() {
  const section = document.querySelector<HTMLElement>('[data-showcase]');
  const stage = section?.querySelector<HTMLElement>('[data-stage]');
  if (!section || !stage || !hasEffects()) return;
  pinWhenItFits(section, stage);
  const captions = [...section.querySelectorAll<HTMLElement>('[data-caption]')];

  // The captures turn a little towards the pointer.
  section.addEventListener('pointermove', ({ pointerType, clientX, clientY }) => {
    if (pointerType !== 'mouse') return;
    section.style.setProperty('--pointer-x', (clientX / window.innerWidth - 0.5).toFixed(3));
    section.style.setProperty('--pointer-y', (clientY / window.innerHeight - 0.5).toFixed(3));
  });

  onScrollProgress(section, (progress) => {
    const position = progress * captions.length;
    const values = {
      '--issue': ramp(position, 0.8, 1.95),
      '--article': ramp(position, 1.9, 2.1),
      '--reading': ramp(position, 2.15, 2.8),
      '--zoom': ramp(position, 2.9, 3.25) - ramp(position, 3.85, 4.1),
      '--newsletter': ramp(position, 3.9, 4.1),
      // The light on the part of the capture that the text talks about.
      '--sources': pulse(position, 2.5, 2.95),
      '--buttons': pulse(position, 3.2, 3.9),
      '--form': pulse(position, 4.2, 4.9),
      '--home': ramp(position, 4.9, 5.1),
      '--devices': ramp(position, 4.95, 5.45),
    };
    Object.entries(values).forEach(([name, value]) => {
      section.style.setProperty(name, value.toFixed(4));
    });
    const current = stepAt(progress, captions.length);
    captions.forEach((caption, index) => {
      caption.classList.toggle('current', index === current);
      caption.classList.toggle('past', index < current);
    });
  });
}
