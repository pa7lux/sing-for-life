/** Arrows for photo galleries. Swiping is plain browser scrolling; the arrows also wrap around. */
for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const track = gallery.querySelector('ul')!;
  const count = track.children.length;

  const move = (step: number) => {
    const current = Math.round(track.scrollLeft / track.clientWidth);
    const target = (current + step + count) % count;
    const wraps = Math.abs(target - current) > 1;
    track.scrollTo({ left: target * track.clientWidth, behavior: wraps ? 'instant' : 'smooth' });
  };

  gallery.querySelector('.previous')!.addEventListener('click', () => move(-1));
  gallery.querySelector('.next')!.addEventListener('click', () => move(1));
}
