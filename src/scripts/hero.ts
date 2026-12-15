import { words } from '../data/words';
import { prefersReducedMotion } from './preferences';
import { onThemeChange } from './theme';

const NARROW_WIDTH = 700;
const CELL = 58;
const PULSE_SPEED = 150;
const PULSE_LENGTH = 46;
const TURN_CHANCE = 0.28;
const LABEL_CHANCE = 0.45;
const LABEL_SPACE = 160;
const LENS = { wide: 360, narrow: 220, follow: 0.09 };
const OPACITY = { hidden: 0.2, revealed: 1, behindText: 0.12 };
const IDLE_AFTER_MS = 2200;

interface Point {
  x: number;
  y: number;
}

interface Route {
  points: Point[];
  length: number;
  offset: number;
}

interface Label {
  point: Point;
  /** Set while the lens is over it. */
  text?: string;
}

function createRoute(row: number, columns: number, rows: number, labels: Label[]): Route {
  const points: Point[] = [{ x: -CELL, y: row * CELL }];
  let current = row;
  for (let column = 0; column <= columns + 1; column += 1) {
    const x = column * CELL;
    points.push({ x, y: current * CELL });
    if (Math.random() < TURN_CHANCE) {
      current = Math.min(Math.max(current + (Math.random() < 0.5 ? -1 : 1), 0), rows);
      points.push({ x, y: current * CELL });
    } else if (Math.random() < LABEL_CHANCE) {
      const point = { x, y: current * CELL };
      const isFree = labels.every(
        (label) => label.point.y !== point.y || Math.abs(label.point.x - x) > LABEL_SPACE,
      );
      if (isFree) labels.push({ point });
    }
  }
  const length = points
    .slice(1)
    .reduce((sum, point, index) => sum + distance(point, points[index]), 0);
  return { points, length, offset: Math.random() * length };
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

function pointAt({ points }: Route, travelled: number): Point {
  let left = travelled;
  for (let index = 1; index < points.length; index += 1) {
    const size = distance(points[index], points[index - 1]);
    if (left <= size && size > 0) {
      const share = left / size;
      const from = points[index - 1];
      return {
        x: from.x + (points[index].x - from.x) * share,
        y: from.y + (points[index].y - from.y) * share,
      };
    }
    left -= size;
  }
  return points[points.length - 1];
}

/** The hidden system behind the page. A lens follows the pointer and reveals it. */
export function setupHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const canvas = hero?.querySelector('canvas');
  const text = hero?.querySelector<HTMLElement>('[data-hero-text]');
  const context = canvas?.getContext('2d');
  if (!hero || !canvas || !text || !context) return;

  const isStill = prefersReducedMotion();
  let routes: Route[] = [];
  let labels: Label[] = [];
  let nextWord = 0;
  let size = { width: 0, height: 0 };
  let textBox = { right: 0, top: 0, bottom: 0 };
  let lens: Point = { x: 0, y: 0 };
  let pointer: Point | undefined;
  let pointerTime = -IDLE_AFTER_MS;
  let frame = 0;

  const isNarrow = () => size.width < NARROW_WIDTH;

  /** Without a pointer the lens wanders where there is no text: beside it, or below on phones. */
  const restingPoint = (time: number): Point => {
    const center = isNarrow() ? { x: 0.5, y: 0.84 } : { x: 0.74, y: 0.5 };
    return {
      x: size.width * (center.x + 0.16 * Math.sin(time / 3100)),
      y: size.height * (center.y + (isNarrow() ? 0.05 : 0.24) * Math.cos(time / 2300)),
    };
  };

  const resize = () => {
    const { width, height, left, top } = hero.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    size = { width, height };
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const box = text.getBoundingClientRect();
    textBox = { right: box.right - left, top: box.top - top, bottom: box.bottom - top };
    const rows = Math.ceil(height / CELL);
    const columns = Math.ceil(width / CELL);
    labels = [];
    routes = Array.from({ length: rows }, (_, row) => createRoute(row, columns, rows, labels));
    lens = restingPoint(0);
  };

  const opacityAt = ({ x, y }: Point) => {
    const reach = isNarrow() ? LENS.narrow : LENS.wide;
    const closeness = Math.max(0, 1 - distance({ x, y }, lens) / reach) ;
    const isBehindText = x < textBox.right && y > textBox.top - 20 && y < textBox.bottom + 20;
    const opacity = OPACITY.hidden + (OPACITY.revealed - OPACITY.hidden) * closeness;
    return isBehindText ? opacity * OPACITY.behindText : opacity;
  };

  const draw = (time: number) => {
    const { color, backgroundColor } = getComputedStyle(canvas);
    context.clearRect(0, 0, size.width, size.height);
    context.strokeStyle = color;
    context.font = `500 13px ${getComputedStyle(document.body).fontFamily}`;
    context.textBaseline = 'middle';

    routes.forEach((route) => {
      context.lineWidth = 1;
      route.points.slice(1).forEach((point, index) => {
        const from = route.points[index];
        context.globalAlpha =
          opacityAt({ x: (from.x + point.x) / 2, y: (from.y + point.y) / 2 }) * 0.7;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(point.x, point.y);
        context.stroke();
      });

      const travelled = (route.offset + (time / 1000) * PULSE_SPEED) % route.length;
      context.lineWidth = 3;
      context.lineCap = 'round';
      for (let tail = 0; tail < PULSE_LENGTH; tail += 6) {
        const point = pointAt(route, Math.max(travelled - tail, 0));
        const next = pointAt(route, Math.max(travelled - tail - 6, 0));
        context.globalAlpha = opacityAt(point) * (1 - tail / PULSE_LENGTH);
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(next.x, next.y);
        context.stroke();
      }
    });

    labels.forEach((label) => {
      const { point } = label;
      if (opacityAt(point) < OPACITY.hidden * 1.4) {
        label.text = undefined;
        return;
      }
      // Words come out in order, so the most used technologies are read first.
      label.text ??= words[nextWord++ % words.length];
      const width = context.measureText(label.text).width + 18;
      const opacity = Math.min(opacityAt(point), opacityAt({ ...point, x: point.x - width / 2 }));
      context.globalAlpha = Math.min(opacity * 1.3, 1);
      context.fillStyle = backgroundColor;
      context.beginPath();
      context.roundRect(point.x - width / 2, point.y - 13, width, 26, 13);
      context.fill();
      context.lineWidth = 1;
      context.stroke();
      context.fillStyle = color;
      context.fillText(label.text, point.x - width / 2 + 9, point.y + 1);
    });
    context.globalAlpha = 1;
  };

  const tick = (time: number) => {
    const isIdle = !pointer || time - pointerTime > IDLE_AFTER_MS;
    const target = isIdle
      ? restingPoint(time)
      : pointer!;
    lens.x += (target.x - lens.x) * LENS.follow;
    lens.y += (target.y - lens.y) * LENS.follow;
    draw(time);
    frame = requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener('resize', () => {
    resize();
    if (isStill) draw(0);
  });
  if (isStill) {
    draw(0);
    onThemeChange(() => draw(0));
    return;
  }

  hero.addEventListener('pointermove', (event) => {
    const { left, top } = hero.getBoundingClientRect();
    pointer = { x: event.clientX - left, y: event.clientY - top };
    pointerTime = performance.now();
  });
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  }).observe(hero);
}
