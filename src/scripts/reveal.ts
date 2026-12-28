/** Fades in elements with data-reveal the first time they appear on screen. */
const observer = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    target.classList.add('is-visible');
    observer.unobserve(target);
  }
});

for (const element of document.querySelectorAll('[data-reveal]')) observer.observe(element);
