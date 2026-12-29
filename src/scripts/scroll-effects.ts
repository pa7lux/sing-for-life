/**
 * Effects tied to scrolling. An element declares them in data-scroll:
 *   "zoom"          the picture grows by 10% over 1000 px of scrolling
 *   "fade"          appears over 300 px
 *   "bird"          appears over 150 px, then rises by 20
 *   "drift:-372"    moves by that many design pixels over 1000 px; "drift:-372:800" does it over 800
 *   "pan"           a wide strip slides sideways until it reaches the top of the screen
 * Distances are design pixels and scale with the window like the layout does.
 * On phones and tablets everything simply stands still.
 */
type Effect = (element: HTMLElement, distance: number, unit: number) => void;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const effects: Record<string, (value: number, length?: number) => Effect> = {
  zoom: () => (element, distance, unit) => {
    element.style.scale = String(1 + 0.1 * clamp(distance / (1000 * unit)));
  },
  fade: () => (element, distance, unit) => {
    element.style.opacity = String(clamp(distance / (300 * unit)));
  },
  bird: () => (element, distance, unit) => {
    element.style.opacity = String(clamp(distance / (150 * unit)));
    element.style.translate = `0 ${-20 * unit * clamp((distance - 150 * unit) / (300 * unit))}px`;
  },
  drift: (offset, length = 1000) => (element, distance, unit) => {
    element.style.translate = `0 ${offset * unit * clamp(distance / (length * unit))}px`;
  },
  pan: () => (element, distance) => {
    const frame = element.parentElement!;
    const hidden = Math.max(0, element.scrollWidth - frame.clientWidth);
    element.style.translate = `${-hidden * clamp(distance / innerHeight)}px 0`;
  },
};

const wideScreen = matchMedia('(min-width: 980px)');
const items = [...document.querySelectorAll<HTMLElement>('[data-scroll]')].map((element) => {
  const [name = '', value = '0', length] = element.dataset.scroll!.split(':');
  return { element, apply: effects[name]!(Number(value), length ? Number(length) : undefined), start: 0 };
});

if (items.length > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let unit = 1;
  let queued = false;

  const update = () => {
    queued = false;
    if (!wideScreen.matches) return;
    for (const { element, apply, start } of items) apply(element, scrollY - start, unit);
  };
  const requestUpdate = () => {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  };

  /** An effect starts when the element's own place, without the shift, reaches the bottom of the screen. */
  const measure = () => {
    unit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u'));
    for (const item of items) {
      Object.assign(item.element.style, { translate: '', scale: '', opacity: '' });
    }
    for (const item of items) {
      const top = item.element.getBoundingClientRect().top + scrollY;
      item.start = Math.max(0, top - innerHeight);
    }
    update();
  };

  measure();
  addEventListener('scroll', requestUpdate, { passive: true });
  new ResizeObserver(measure).observe(document.body);
}
