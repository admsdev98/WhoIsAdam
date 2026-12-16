import { formatMonth, monthBetween, toMonth } from './calendar';
import { createFlap } from './flap';
import { hasEffects } from './preferences';
import { onScrollProgress, pinWhenItFits, stepAt } from './scroll';

/** A job counts as reached when its title goes above this share of the screen. */
const READING_LINE = 0.55;
/** How long the calendar takes to reach the date of another job, on its own. */
const TRAVEL_MS = 1500;

export function setupExperience() {
  const section = document.querySelector<HTMLElement>('[data-experience]');
  const monthCard = section?.querySelector<HTMLElement>('[data-flap="month"]');
  const yearCard = section?.querySelector<HTMLElement>('[data-flap="year"]');
  const stage = section?.querySelector<HTMLElement>('[data-stage]');
  if (!section || !stage || !monthCard || !yearCard || !hasEffects()) return;
  section.classList.add('live');
  pinWhenItFits(section, stage);

  const jobs = [...section.querySelectorAll<HTMLElement>('[data-job]')];
  const links = [...section.querySelectorAll<HTMLButtonElement>('[data-jump]')];
  const starts = jobs.map(({ dataset }) => toMonth(dataset.start ?? ''));
  const showMonth = createFlap(monthCard);
  const showYear = createFlap(yearCard);
  let current = 0;
  let month = starts[0];
  let frame = 0;

  const travelTo = (target: number) => {
    const from = month;
    const departure = performance.now();
    const step = (now: number) => {
      const share = Math.min(Math.max((now - departure) / TRAVEL_MS, 0), 1);
      month = monthBetween(from, target, share);
      const { short, year } = formatMonth(month);
      void showMonth(short);
      void showYear(year);
      if (share < 1) frame = requestAnimationFrame(step);
    };
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(step);
  };

  const show = (next: number) => {
    // The plane turns round to go back, and keeps its heading once it arrives.
    section.classList.toggle('returning', next < current);
    current = next;
    section.style.setProperty('--stop', String(current));
    jobs.forEach((job, index) => {
      job.classList.toggle('current', index === current);
      job.classList.toggle('past', index < current);
    });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    travelTo(starts[current]);
  };
  show(current);

  /** Fixed, the scroll chooses the job. Otherwise, the one being read. */
  const jobOnScreen = (progress: number) => {
    if (section.classList.contains('pinned')) return stepAt(progress, jobs.length);
    const line = window.innerHeight * READING_LINE;
    return Math.max(jobs.findLastIndex((job) => job.getBoundingClientRect().top < line), 0);
  };

  onScrollProgress(section, (progress) => {
    const next = jobOnScreen(progress);
    if (next !== current) show(next);
  });

  links.forEach((link, index) =>
    link.addEventListener('click', () => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      const length = section.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (length * (index + 0.5)) / jobs.length });
    }),
  );
}
