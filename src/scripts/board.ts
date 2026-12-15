import { createFlap } from './flap';
import { hasEffects } from './preferences';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@.';
const HALF_TURN_MS = 34;
const TURNS = { first: 3, perColumn: 0.45 };
/** The nod to GTA. The label next to it says what has happened. */
const COPIED = 'misión superada';
const COPIED_LABEL = 'Correo copiado';
const COPIED_MS = 3200;
/** How long the board stays in English before changing to Spanish. */
const ENGLISH_MS = 2600;

const randomLetter = () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)];

function createRow(row: HTMLElement) {
  const cards = [...row.querySelectorAll<HTMLElement>('.card')];
  const flaps = cards.map((card) => createFlap(card, HALF_TURN_MS));
  const text = cards.map((card) => card.querySelector('.top')?.textContent?.trim() ?? '').map((letter) => letter || ' ');
  let round = 0;

  /** Every letter spins through the alphabet and stops from left to right. */
  const spell = (letters: string[]) => {
    round += 1;
    const current = round;
    flaps.forEach(async (show, column) => {
      const turns = hasEffects() ? TURNS.first + Math.floor(column * TURNS.perColumn) : 0;
      for (let turn = 0; turn < turns && current === round; turn += 1) await show(randomLetter());
      if (current === round) await show(letters[column] ?? ' ');
    });
  };

  return { spell: (message?: string) => spell(message ? [...message.toUpperCase()] : text) };
}

/** Says it in English and ends in Spanish, as the boards of an airport do. */
function createDestination(row: HTMLElement) {
  const { spell } = createRow(row);
  let timer = 0;
  return () => {
    clearTimeout(timer);
    spell(row.dataset.english);
    timer = window.setTimeout(() => spell(row.dataset.spanish), ENGLISH_MS);
  };
}

/** The contact details on a departures board. */
export function setupBoard() {
  const board = document.querySelector<HTMLElement>('[data-board]');
  if (!board) return;
  const rows = [...board.querySelectorAll<HTMLElement>('[data-row]')];
  const boards = rows.map(createRow);

  const destination = board.querySelector<HTMLElement>('[data-destination]');

  if (hasEffects() && destination) {
    const announce = createDestination(destination);
    const onHover = (row: HTMLElement, callback: () => void) =>
      row.addEventListener('pointerenter', ({ pointerType }) => {
        if (pointerType === 'mouse') callback();
      });
    onHover(destination, announce);
    rows.forEach((row, index) => onHover(row, () => boards[index].spell()));

    new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        announce();
        boards.forEach((row) => row.spell());
      },
      { threshold: 0.5 },
    ).observe(board);
  }

  const button = board.querySelector<HTMLButtonElement>('[data-copy]');
  const status = board.querySelector<HTMLElement>('[data-status]');
  const label = rows[0]?.querySelector<HTMLElement>('[data-label]');
  const initialLabel = label?.textContent ?? '';
  let timer = 0;
  button?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');
    } catch {
      if (status) status.textContent = 'No se ha podido copiar';
      return;
    }
    if (status) status.textContent = COPIED_LABEL;
    if (label) label.textContent = COPIED_LABEL;
    button.classList.add('done');
    boards[0].spell(COPIED);
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.classList.remove('done');
      if (status) status.textContent = '';
      if (label) label.textContent = initialLabel;
      boards[0].spell();
    }, COPIED_MS);
  });
}
