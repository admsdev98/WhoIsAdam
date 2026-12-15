/** Share of each layer's scroll where nothing moves. */
const REST_SHARE = 0.55;

/** Distance between layers: piled up, open, and extra room for the logos that stand up. */
const GAP = { closed: 0.46, open: 1.12, standing: 1.75 };

const smooth = (value: number) => value * value * (3 - 2 * value);

/** Which layer is lit. Between two layers it returns the point in between. */
export function layerAt(progress: number, count: number): number {
  const position = progress * count;
  const index = Math.min(Math.floor(position), count - 1);
  if (index === count - 1) return index;
  return index + smooth(Math.max((position - index - REST_SHARE) / (1 - REST_SHARE), 0));
}

/** How lit each layer is. Together they always add up to 1. */
export function layerWeights(layer: number, count: number): number[] {
  return Array.from({ length: count }, (_, index) => Math.max(1 - Math.abs(index - layer), 0));
}

/** Height of each layer, with the pile centred on 0. `open` goes from 0 to 1. */
export function layerHeights(weights: number[], open: number): number[] {
  const roomAbove = weights.map(
    (weight) => GAP.closed + (GAP.open - GAP.closed + GAP.standing * weight) * open,
  );
  const heights = weights.map((_, index) =>
    roomAbove.slice(index + 1).reduce((sum, room) => sum + room, 0),
  );
  const center = (heights[0] + roomAbove[0]) / 2;
  return heights.map((height) => height - center);
}
