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

type Breakpoint = keyof Placement;

/** Inline custom properties with one value per width: name320, name480… */
export function breakpointStyle(name: string, values: Partial<Record<Breakpoint, number>>): string {
  return Object.entries(values)
    .map(([width, value]) => `--${name}${width}:${value}`)
    .join(';');
}

/** Inline custom properties that components/Placed.astro turns into a position. */
export function placementStyle(at: Placement): string {
  const side = (index: 0 | 1 | 2) =>
    Object.fromEntries(Object.entries(at).map(([width, position]) => [width, position[index]]));
  return [
    breakpointStyle('x', side(0)),
    breakpointStyle('y', side(1)),
    breakpointStyle('w', side(2)),
  ].join(';');
}
