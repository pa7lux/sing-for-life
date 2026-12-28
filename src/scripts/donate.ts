/** The donation window: opens it, shows bank details and copies them on click. */
const dialog = document.querySelector<HTMLDialogElement>('#donate')!;
const intro = dialog.querySelector<HTMLElement>('[data-step="intro"]')!;
const rubles = dialog.querySelector<HTMLElement>('[data-step="rubles"]')!;
const toggle = dialog.querySelector<HTMLButtonElement>('[data-donate-rubles]')!;
const status = dialog.querySelector<HTMLElement>('[data-copy-status]')!;

function showRubles(visible: boolean) {
  intro.hidden = visible;
  rubles.hidden = !visible;
  toggle.setAttribute('aria-expanded', String(visible));
}

document.querySelector('[data-donate-open]')!.addEventListener('click', () => {
  showRubles(false);
  dialog.showModal();
});
toggle.addEventListener('click', () => showRubles(rubles.hidden !== false));
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy!);
    } catch {
      status.textContent = 'Не получилось скопировать, выделите текст вручную';
      return;
    }
    status.textContent = `Скопировано: ${button.dataset.copy}`;
    button.toggleAttribute('data-copied', true);
    setTimeout(() => button.toggleAttribute('data-copied', false), 300);
  });
}
