/** [left, top, width] in design pixels for a breakpoint. Missing breakpoints inherit from the next larger one. */
export type Placement = Record<string, readonly number[]>;

/** Inline custom properties that components/Placed.astro turns into a position. */
export function placementStyle(at: Placement): string {
  return Object.entries(at)
    .flatMap(([width, [left, top, size]]) => [
      `--x${width}:${left}`,
      `--y${width}:${top}`,
      `--w${width}:${size}`,
    ])
    .join(';');
}
