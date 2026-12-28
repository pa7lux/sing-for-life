/**
 * Explanations in the corner of the screen (a bottom sheet on phones).
 * A click opens them and keeps them open until a click elsewhere or on the explanation itself.
 * Elements with data-hover also open while the mouse is over them.
 */
const triggers = [...document.querySelectorAll<HTMLElement>('[data-tooltip]')];
const canHover = matchMedia('(hover: hover) and (min-width: 640px)');

let opened: HTMLElement | undefined;
let pinned = false;

const tooltipOf = (trigger: HTMLElement) => document.getElementById(trigger.dataset.tooltip!);

function close() {
  if (!opened) return;
  tooltipOf(opened)?.hidePopover();
  opened.setAttribute('aria-expanded', 'false');
  opened = undefined;
  pinned = false;
}

function open(trigger: HTMLElement) {
  if (opened === trigger) return;
  close();
  tooltipOf(trigger)?.showPopover({ source: trigger });
  trigger.setAttribute('aria-expanded', 'true');
  opened = trigger;
}

for (const trigger of triggers) {
  // role="button" on a link has to react to the space bar as well
  trigger.addEventListener('keydown', (event) => {
    if (event.key !== ' ' || trigger instanceof HTMLButtonElement) return;
    event.preventDefault();
    trigger.click();
  });
  if ('hover' in trigger.dataset) {
    trigger.addEventListener('pointerenter', () => canHover.matches && !pinned && open(trigger));
    trigger.addEventListener('pointerleave', () => canHover.matches && !pinned && close());
  }
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    if (opened === trigger && pinned) return close();
    open(trigger);
    pinned = true;
  });
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  // releasing the mouse after selecting text is a click too
  const selecting = target.closest('.tooltip') && !getSelection()?.isCollapsed;
  if (!target.closest('[data-tooltip]') && !selecting) close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') close();
});
