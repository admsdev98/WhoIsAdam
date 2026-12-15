const HALF_TURN_MS = 85;

/** A split-flap card. If the value changes while it turns, it goes straight to the last one. */
export function createFlap(card: HTMLElement, halfTurn = HALF_TURN_MS) {
  const [top, bottom, falling, landing] = ['top', 'bottom', 'falling', 'landing'].map(
    (name) => card.querySelector<HTMLElement>(`.${name}`)!,
  );
  const write = (half: HTMLElement, value: string) => {
    half.firstElementChild!.textContent = value;
  };
  let shown = top.textContent?.trim() ?? '';
  let target = shown;
  let turning: Promise<void> | undefined;

  const turn = async () => {
    while (shown !== target) {
      const next = target;
      write(falling, shown);
      write(top, next);
      write(landing, next);
      await falling.animate(
        { transform: ['rotateX(0deg)', 'rotateX(-90deg)'], visibility: ['visible', 'visible'] },
        { duration: halfTurn, easing: 'ease-in' },
      ).finished;
      await landing.animate(
        { transform: ['rotateX(90deg)', 'rotateX(0deg)'], visibility: ['visible', 'visible'] },
        { duration: halfTurn, easing: 'ease-out' },
      ).finished;
      write(bottom, next);
      shown = next;
    }
  };

  /** Resolves when the card has stopped on the value. */
  return (value: string): Promise<void> => {
    target = value;
    // Cleared from outside: `turn` can end before this assignment happens.
    turning ??= turn().finally(() => {
      turning = undefined;
    });
    return turning;
  };
}
