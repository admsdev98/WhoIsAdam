import { profile } from './profile';

/** Letters that fit in a row of the board. The address is the longest text. */
export const BOARD_COLUMNS = 18;

const toLetters = (text: string) => [...text.toUpperCase().padEnd(BOARD_COLUMNS)];

/** The board says it in English first and stays in Spanish. */
export const destination = {
  spanish: '¿Hablamos?',
  english: "Let's talk?",
  letters: toLetters('¿Hablamos?'),
};

export const contactRows = [
  { label: 'Correo · Email', text: profile.email, url: `mailto:${profile.email}` },
  { label: 'LinkedIn', text: 'adam malti sobrino', url: profile.linkedin },
  { label: 'GitHub', text: 'admsdev98', url: profile.github },
].map((row) => ({ ...row, letters: toLetters(row.text) }));
