/**
 * Explanations in the corner of the screen (a bottom sheet on phones).
 * With a mouse they open on hover and close when it leaves; a click keeps them open.
 */
const triggers = [...document.querySelectorAll<HTMLElement>('[data-tooltip]')];
const canHover = matchMedia('(hover: hover) and (min-width: 641px)');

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
  tooltipOf(trigger)?.showPopover();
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
  trigger.addEventListener('pointerenter', () => canHover.matches && open(trigger));
  trigger.addEventListener('pointerleave', () => canHover.matches && !pinned && close());
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    if (opened === trigger && pinned) return close();
    open(trigger);
    pinned = true;
  });
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  if (!target.closest('[data-tooltip], .tooltip')) close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') close();
});
