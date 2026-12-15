import { calendarAt, formatMonth, toMonth } from './calendar';
import { createFlap } from './flap';
import { prefersReducedMotion } from './preferences';
import { onScrollProgress, pinWhenItFits } from './scroll';

/** Where a job is already on screen and its calendar has not started turning. */
const JOB_ENTRY = 0.08;

export function setupExperience() {
  const section = document.querySelector<HTMLElement>('[data-experience]');
  const monthCard = section?.querySelector<HTMLElement>('[data-flap="month"]');
  const yearCard = section?.querySelector<HTMLElement>('[data-flap="year"]');
  const stage = section?.querySelector<HTMLElement>('[data-stage]');
  if (!section || !stage || !monthCard || !yearCard || prefersReducedMotion()) return;
  pinWhenItFits(section, stage);

  const today = new Date();
  const thisMonth = toMonth(`${today.getFullYear()}-${today.getMonth() + 1}`);
  const jobs = [...section.querySelectorAll<HTMLElement>('[data-job]')];
  const links = [...section.querySelectorAll<HTMLButtonElement>('[data-jump]')];
  const spans = jobs.map(({ dataset }) => ({
    start: toMonth(dataset.start ?? ''),
    end: dataset.end ? toMonth(dataset.end) : thisMonth,
  }));
  const showMonth = createFlap(monthCard);
  const showYear = createFlap(yearCard);

  onScrollProgress(section, (progress) => {
    const { job: current, month } = calendarAt(progress, spans);
    const { short, year } = formatMonth(month);
    void showMonth(short);
    void showYear(year);
    jobs.forEach((job, index) => {
      job.classList.toggle('current', index === current);
      job.classList.toggle('past', index < current);
    });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  });

  links.forEach((link, index) =>
    link.addEventListener('click', () => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      const length = section.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (length * (index + JOB_ENTRY)) / jobs.length });
    }),
  );
}
