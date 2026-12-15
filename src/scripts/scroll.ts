/** Share of the way between two points, from 0 to 1. */
export function ramp(value: number, from: number, to: number): number {
  return Math.min(Math.max((value - from) / (to - from), 0), 1);
}

/** A fixed section shows its steps one by one, each with the same share of the scroll. */
export function stepAt(progress: number, count: number): number {
  return Math.min(Math.floor(progress * count), count - 1);
}

function fits(stage: HTMLElement): boolean {
  const { paddingTop, paddingBottom } = getComputedStyle(stage);
  const top = Math.floor(parseFloat(paddingTop));
  const bottom = Math.ceil(stage.clientHeight - parseFloat(paddingBottom));
  return [...stage.children].every((child) => {
    const { offsetTop, offsetHeight } = child as HTMLElement;
    return offsetTop >= top && offsetTop + offsetHeight <= bottom;
  });
}

/** Keeps the stage fixed while scrolling, but only on screens where all of it fits. */
export function pinWhenItFits(section: HTMLElement, stage: HTMLElement) {
  const update = () => {
    section.classList.add('pinned');
    section.classList.toggle('pinned', fits(stage));
  };
  window.addEventListener('resize', update);
  update();
}

/** Reports how far a section taller than the screen has been scrolled, from 0 to 1. */
export function onScrollProgress(section: HTMLElement, callback: (progress: number) => void) {
  let queued = false;

  const update = () => {
    queued = false;
    const { top, height } = section.getBoundingClientRect();
    callback(ramp(-top, 0, height - window.innerHeight));
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
}
