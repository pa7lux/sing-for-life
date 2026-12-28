import { z } from 'astro/zod';

/**
 * A value for each width of the design. The desktop one is required;
 * a missing width takes the value of the next larger one.
 */
export const perBreakpoint = <Value extends z.ZodType>(value: Value) =>
  z.strictObject({
    '1200': value,
    '960': value.optional(),
    '640': value.optional(),
    '480': value.optional(),
    '320': value.optional(),
  });

/** Position on the canvas: [left, top, width] in design pixels. */
export const placement = perBreakpoint(z.tuple([z.number(), z.number(), z.number()]));
export type Placement = z.infer<typeof placement>;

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
