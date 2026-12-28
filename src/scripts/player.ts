/**
 * One <audio> for the whole page. Every play button only names its track:
 * <button data-track="https://…">. Starting a track stops the previous one,
 * and when a track ends the next button on the page starts, unless the button has data-stop.
 */
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-track]')];

if (buttons.length > 0) {
  const audio = new Audio();
  audio.preload = 'none';
  let current: HTMLButtonElement | undefined;

  const setState = (button: HTMLButtonElement, playing: boolean) => {
    button.toggleAttribute('data-playing', playing);
    button.setAttribute('aria-pressed', String(playing));
  };

  const play = (button: HTMLButtonElement) => {
    // after a network failure the file has to be requested again
    if (current !== button || audio.error) {
      if (current) setState(current, false);
      current = button;
      audio.src = button.dataset.track!;
    }
    audio.play().catch(() => setState(button, false));
  };

  audio.addEventListener('play', () => current && setState(current, true));
  audio.addEventListener('pause', () => current && setState(current, false));
  audio.addEventListener('error', () => current && setState(current, false));
  audio.addEventListener('ended', () => {
    if (!current || 'stop' in current.dataset) return;
    const next = buttons[buttons.indexOf(current) + 1];
    if (next) play(next);
  });

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (current === button && !audio.paused) audio.pause();
      else play(button);
    });
  }
}
