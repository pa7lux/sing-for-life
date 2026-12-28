/** Enlarges a photo with data-zoom="<url>". Esc, a click on the photo or beside it closes it. */
const dialog = document.querySelector<HTMLDialogElement>('.lightbox')!;
const picture = dialog.querySelector('img')!;

for (const trigger of document.querySelectorAll<HTMLElement>('[data-zoom]')) {
  trigger.addEventListener('click', () => {
    picture.src = trigger.dataset.zoom!;
    picture.alt = trigger.querySelector('img')?.alt ?? '';
    dialog.showModal();
  });
}

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => picture.removeAttribute('src'));
