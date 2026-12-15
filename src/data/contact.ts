import { profile } from './profile';

/** Letters that fit in a row of the board. The address is the longest text. */
export const BOARD_COLUMNS = 18;

export const contactRows = [
  { label: 'Correo', text: profile.email, url: `mailto:${profile.email}` },
  { label: 'LinkedIn', text: 'adam malti sobrino', url: profile.linkedin },
  { label: 'GitHub', text: 'admsdev98', url: profile.github },
].map((row) => ({ ...row, letters: [...row.text.toUpperCase().padEnd(BOARD_COLUMNS)] }));
