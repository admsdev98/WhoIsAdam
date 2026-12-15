interface Point {
  x: number;
  y: number;
}

/** Falls straight until `turn`, and then bends to arrive from above, like the cable of a node. */
export function cablePath(from: Point, to: Point, turn: number): string {
  const middle = (turn + to.y) / 2;
  return `M${from.x} ${from.y}V${turn}C${from.x} ${middle} ${to.x} ${middle} ${to.x} ${to.y}`;
}

/** Draws the cables of a group where its boxes are. Offsets do not count the animations. */
export function drawCables(group: HTMLElement) {
  const hub = group.querySelector<HTMLElement>('[data-hub]')!;
  const skills = [...group.querySelectorAll<HTMLElement>('[data-skill]')];
  const from = { x: hub.offsetLeft + hub.offsetWidth / 2, y: hub.offsetTop + hub.offsetHeight };
  const place = (circle: Element, { x, y }: Point) => {
    circle.setAttribute('cx', String(x));
    circle.setAttribute('cy', String(y));
  };

  place(group.querySelector('[data-port]')!, from);
  group.querySelectorAll('[data-cable]').forEach((cable, index) => {
    const { offsetLeft, offsetTop, offsetWidth } = skills[index];
    const to = { x: offsetLeft + offsetWidth / 2, y: offsetTop };
    const above = skills.filter((skill) => skill.offsetTop < offsetTop);
    const turn = Math.max(from.y, ...above.map((skill) => skill.offsetTop + skill.offsetHeight));
    cable.querySelectorAll('path').forEach((path) => path.setAttribute('d', cablePath(from, to, turn)));
    place(cable.querySelector('circle')!, to);
  });
}
