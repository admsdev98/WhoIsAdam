import { hasEffects } from './preferences';
import { ramp, stepAt } from './scroll';

/** Goes to 1 and comes back to 0 inside a stretch of the scroll. */
const pulse = (position: number, from: number, to: number) =>
  ramp(position, from, from + 0.15) - ramp(position, to - 0.1, to);

/** The captures turn a little towards the pointer. */
function followPointer(section: HTMLElement) {
  section.addEventListener('pointermove', ({ pointerType, clientX, clientY }) => {
    if (pointerType !== 'mouse') return;
    section.style.setProperty('--pointer-x', (clientX / window.innerWidth - 0.5).toFixed(3));
    section.style.setProperty('--pointer-y', (clientY / window.innerHeight - 0.5).toFixed(3));
  });
}

/** Places each capture of the project. Positions are counted in captions. */
function placeCaptures(section: HTMLElement, position: number) {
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
}

/**
 * The captures have a scroll of their own, so the page only stops on them with the pointer on top.
 * Without effects they jump from one text to the next instead of moving.
 */
export function setupShowcase() {
  const section = document.querySelector<HTMLElement>('[data-showcase]');
  const scroller = section?.querySelector<HTMLElement>('[data-scroller]');
  const count = section?.querySelector<HTMLElement>('[data-count]');
  if (!section || !scroller || !count) return;
  const captions = [...section.querySelectorAll<HTMLElement>('[data-rest]')];
  const rests = captions.map(({ dataset }) => Number(dataset.rest));
  const buttons = [...section.querySelectorAll<HTMLButtonElement>('[data-move]')];
  const isSmooth = hasEffects();
  let current = 0;

  // It goes down with a mouse and sideways with a finger: one of the two is always 0.
  const length = () => ({
    top: scroller.scrollHeight - scroller.clientHeight,
    left: scroller.scrollWidth - scroller.clientWidth,
  });

  const render = () => {
    const { top, left } = length();
    const progress = ramp(scroller.scrollTop + scroller.scrollLeft, 0, top + left);
    current = stepAt(progress, captions.length);
    placeCaptures(section, isSmooth ? progress * captions.length : rests[current]);
    captions.forEach((caption, index) => {
      caption.classList.toggle('current', index === current);
      caption.classList.toggle('past', index < current);
    });
    count.textContent = `${current + 1} de ${captions.length}`;
    buttons.forEach((button) => {
      const isEnd = !captions[current + Number(button.dataset.move)];
      button.setAttribute('aria-disabled', String(isEnd));
    });
  };

  const goTo = (index: number) => {
    const share = rests[index] / captions.length;
    const { top, left } = length();
    scroller.scrollTo({
      top: top * share,
      left: left * share,
      behavior: isSmooth ? 'smooth' : 'instant',
    });
    // The scroll event waits for the next frame, and a second click may come before.
    render();
  };

  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const next = current + Number(button.dataset.move);
      if (captions[next]) goTo(next);
    }),
  );
  scroller.addEventListener('scroll', render, { passive: true });
  section.classList.add('live');
  if (isSmooth) followPointer(section);
  render();
}
