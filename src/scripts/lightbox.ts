/** Enlarges a photo with data-zoom="<url>". Esc, a click on the photo or beside it closes it. */
const dialog = document.querySelector<HTMLDialogElement>('.lightbox')!;
const picture = dialog.querySelector('img')!;

for (const trigger of document.querySelectorAll<HTMLElement>('[data-zoom]')) {
  trigger.addEventListener('click', () => {
    picture.src = trigger.dataset.zoom!;
    dialog.setAttribute('aria-label', trigger.querySelector('img')?.alt || 'Фотография');
    dialog.showModal();
  });
}

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => picture.removeAttribute('src'));
