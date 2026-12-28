export const site = {
  name: 'Песни её стороны',
  description: 'Альманах женских вокальных практик',
  themeTrack: 'theme',
};

export const sections = [
  { href: '/places', label: 'места' },
  { href: '/stories', label: 'истории' },
  { href: '/songs', label: 'песни' },
];

/** Address of a page as visitors see it: /krapivie, without .html. */
export function pagePath(url: URL): string {
  return url.pathname.replace(/\.html$/, '').replace(/^\/index$/, '/');
}
