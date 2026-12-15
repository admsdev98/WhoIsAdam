import { hasEffects } from './preferences';

/** Space between the technology and its note, and between the note and the edge of the screen. */
const GAP = 12;
const HOVER_MS = 180;

/** A small note that says what a technology has been used for, and where. The mouse shows it for
    a moment. A click leaves it open until the next one. */
export function setupSkillNote(board: HTMLElement) {
  const note = board.querySelector<HTMLElement>('[data-note]')!;
  const text = note.querySelector<HTMLElement>('[data-note-text]')!;
  const places = note.querySelector<HTMLElement>('[data-note-places]')!;
  const place = places.firstElementChild!.cloneNode(true) as HTMLElement;
  const skills = [...board.querySelectorAll<HTMLElement>('[data-skill]')];
  const cables = [...board.querySelectorAll<HTMLElement>('[data-cable]')];
  let shown: HTMLElement | undefined;
  let isFixed = false;
  let timer = 0;

  const mark = (skill: HTMLElement | undefined) => {
    skills.forEach((item, index) => {
      item.setAttribute('aria-expanded', String(item === skill));
      cables[index].classList.toggle('lit', item === skill);
    });
    shown = skill;
  };

  const hide = () => {
    clearTimeout(timer);
    isFixed = false;
    mark(undefined);
    note.classList.remove('shown');
  };

  /** Below its technology, or above when the screen ends. Never out of the sides. */
  const move = (skill: HTMLElement) => {
    const area = board.getBoundingClientRect();
    const box = skill.getBoundingClientRect();
    const center = box.left - area.left + box.width / 2;
    const left = Math.min(Math.max(center - note.offsetWidth / 2, 0), area.width - note.offsetWidth);
    const navigation = document.querySelector<HTMLElement>('[data-nav]')!.getBoundingClientRect();
    const limit = navigation.top > box.top ? navigation.top : window.innerHeight;
    const isAbove = box.bottom + GAP * 2 + note.offsetHeight > limit;
    const top = isAbove ? box.top - GAP - note.offsetHeight : box.bottom + GAP;
    note.classList.toggle('above', isAbove);
    note.style.left = `${left}px`;
    note.style.top = `${top - area.top}px`;
    note.style.setProperty('--arrow', `${center - left}px`);
  };

  const show = (skill: HTMLElement) => {
    clearTimeout(timer);
    if (shown === skill) return;
    text.textContent = skill.dataset.text ?? '';
    const names = skill.dataset.places?.split('|') ?? [];
    places.replaceChildren(
      ...names.map((name) => {
        const item = place.cloneNode(true) as HTMLElement;
        item.querySelector('span')!.textContent = name;
        return item;
      }),
    );
    mark(skill);
    note.classList.add('shown');
    move(skill);
    if (!hasEffects()) return;
    note.animate(
      { opacity: [0, 1], scale: [0.85, 1], filter: ['blur(6px)', 'blur(0)'] },
      { duration: 260, easing: 'cubic-bezier(0.2, 0.9, 0.25, 1)' },
    );
  };

  skills.forEach((skill) => {
    skill.addEventListener('click', () => {
      if (isFixed && shown === skill) {
        hide();
        return;
      }
      show(skill);
      isFixed = true;
    });
    skill.addEventListener('pointerenter', ({ pointerType }) => {
      if (pointerType !== 'mouse' || isFixed) return;
      clearTimeout(timer);
      timer = window.setTimeout(() => show(skill), HOVER_MS);
    });
    skill.addEventListener('pointerleave', ({ pointerType }) => {
      if (pointerType === 'mouse' && !isFixed) hide();
    });
  });
  document.addEventListener('click', ({ target }) => {
    if (!(target as Element).closest('[data-skill]')) hide();
  });
  document.addEventListener('keydown', ({ key }) => {
    if (key === 'Escape') hide();
  });
  window.addEventListener('resize', hide);

  return { hide };
}
