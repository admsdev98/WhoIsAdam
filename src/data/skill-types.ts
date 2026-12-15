import type Circle from '@lucide/astro/icons/circle';

type Icon = typeof Circle;

/** Where the technologies have been used, with the names that visitors read. */
export const PLACES = {
  funiglobal: 'Funiglobal',
  bahia: 'Bahía Software',
  neux: 'Neux',
  newspaper: 'ThereWillBeCode',
  portfolio: 'Este portfolio',
  own: 'Proyectos personales',
  daily: 'En mi día a día',
} as const;

/** Either a logo, as an SVG path on a 24 by 24 grid, or an icon when there is no brand. */
export type Picture = { logo: string } | { icon: Icon };

export type Skill = Picture & {
  name: string;
  /** What it has been used for, not what it is: the reader already knows that. */
  text: string;
  places?: (typeof PLACES)[keyof typeof PLACES][];
};

export interface SkillGroup {
  name: string;
  icon: Icon;
  skills: Skill[];
}

export interface Area {
  name: string;
  /** For its tab on phones, when the name is long. */
  shortName?: string;
  color: string;
  icon: Icon;
  groups: SkillGroup[];
}
