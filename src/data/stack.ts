import BookOpenText from '@lucide/astro/icons/book-open-text';
import Bot from '@lucide/astro/icons/bot';
import Braces from '@lucide/astro/icons/braces';
import ClipboardList from '@lucide/astro/icons/clipboard-list';
import Feather from '@lucide/astro/icons/feather';
import FlaskConical from '@lucide/astro/icons/flask-conical';
import Images from '@lucide/astro/icons/images';
import KeyRound from '@lucide/astro/icons/key-round';
import Monitor from '@lucide/astro/icons/monitor';
import Puzzle from '@lucide/astro/icons/puzzle';
import Rocket from '@lucide/astro/icons/rocket';
import Server from '@lucide/astro/icons/server';
import ShieldCheck from '@lucide/astro/icons/shield-check';
import Sparkles from '@lucide/astro/icons/sparkles';
import SquareTerminal from '@lucide/astro/icons/square-terminal';
import Webhook from '@lucide/astro/icons/webhook';
import {
  siAngular,
  siClaude,
  siDocker,
  siFastapi,
  siGithubactions,
  siGitlab,
  siLinux,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNodedotjs,
  siOpencode,
  siPhp,
  siPostgresql,
  siPython,
  siRabbitmq,
  siReact,
  siRedis,
  siRender,
  siSupabase,
  siTypescript,
} from 'simple-icons';

/** Drawn here: OpenAI and AWS do not allow their logos in the icon set. */
const SPARK =
  'M12 1c1.100 7 3.900 9.900 11 11-7.100 1.100-9.900 4-11 11-1.100-7-3.900-9.900-11-11 7.100-1.100 9.900-4 11-11z';
const CLOUD =
  'M6.800 19.500A5.300 5.300 0 0 1 6 9a6.800 6.800 0 0 1 13 1.700 4.500 4.500 0 0 1-.8 8.800z';

type Icon = typeof Server;

/** Either a logo, as an SVG path on a 24 by 24 grid, or an icon when there is no brand. */
type Skill = { name: string } & ({ logo: string } | { icon: Icon });

interface Branch {
  name: string;
  skills: Skill[];
}

export interface Area {
  name: string;
  /** For its button on phones, when the name is long. */
  shortName?: string;
  color: string;
  /** Shape of its nodes and the animation that goes with it: see `skill-styles.css`. */
  shape: 'cut' | 'hexagon' | 'diamond' | 'octagon';
  icon: Icon;
  branches: Branch[];
}

/** From what people see to what holds it up. */
export const areas: Area[] = [
  {
    name: 'Frontend',
    color: '#1fd0f0',
    shape: 'cut',
    icon: Monitor,
    branches: [
      {
        name: 'Frameworks',
        skills: [
          { name: 'React', logo: siReact.path },
          { name: 'Angular', logo: siAngular.path },
        ],
      },
      {
        name: 'Lenguaje',
        skills: [{ name: 'TypeScript', logo: siTypescript.path }],
      },
    ],
  },
  {
    name: 'Backend',
    color: '#f5d90a',
    shape: 'hexagon',
    icon: Server,
    branches: [
      {
        name: 'Desarrollo',
        skills: [
          { name: 'Python', logo: siPython.path },
          { name: 'FastAPI', logo: siFastapi.path },
          { name: 'PHP', logo: siPhp.path },
          { name: 'Node.js', logo: siNodedotjs.path },
        ],
      },
      {
        name: 'Bases de datos',
        skills: [
          { name: 'PostgreSQL', logo: siPostgresql.path },
          { name: 'Supabase', logo: siSupabase.path },
          { name: 'MySQL', logo: siMysql.path },
          { name: 'MongoDB', logo: siMongodb.path },
        ],
      },
      {
        name: 'Colas y caché',
        skills: [
          { name: 'Redis', logo: siRedis.path },
          { name: 'RabbitMQ', logo: siRabbitmq.path },
        ],
      },
      {
        name: 'Integraciones',
        skills: [
          { name: 'API REST', icon: Braces },
          { name: 'Webhooks', icon: Webhook },
          { name: 'OAuth', icon: KeyRound },
        ],
      },
    ],
  },
  {
    name: 'Inteligencia artificial',
    shortName: 'IA',
    color: '#a27bff',
    shape: 'diamond',
    icon: Sparkles,
    branches: [
      {
        name: 'En productos',
        skills: [
          { name: 'OpenAI API', logo: SPARK },
          { name: 'RAG', icon: BookOpenText },
          { name: 'Imagen y vídeo', icon: Images },
        ],
      },
      {
        name: 'Para programar',
        skills: [
          { name: 'Claude Code', logo: siClaude.path },
          { name: 'Codex', icon: SquareTerminal },
          { name: 'OpenCode', logo: siOpencode.path },
        ],
      },
      {
        name: 'Agentes',
        skills: [
          { name: 'Agentes de IA', icon: Bot },
          { name: 'MCP', logo: siModelcontextprotocol.path },
          { name: 'Skills', icon: Puzzle },
        ],
      },
      {
        name: 'Metodologías',
        skills: [
          { name: 'TDD', icon: FlaskConical },
          { name: 'Spec-driven', icon: ClipboardList },
          { name: 'Clean Code', icon: Feather },
          { name: 'Guardrails', icon: ShieldCheck },
        ],
      },
    ],
  },
  {
    name: 'Infraestructura',
    shortName: 'Infra',
    color: '#ff4f8f',
    shape: 'octagon',
    icon: Rocket,
    branches: [
      {
        name: 'Servidores',
        skills: [
          { name: 'Docker', logo: siDocker.path },
          { name: 'Linux', logo: siLinux.path },
          { name: 'Render', logo: siRender.path },
          { name: 'AWS S3', logo: CLOUD },
        ],
      },
      {
        name: 'Publicación',
        skills: [
          { name: 'GitHub Actions', logo: siGithubactions.path },
          { name: 'GitLab CI', logo: siGitlab.path },
        ],
      },
    ],
  },
];
