export function initStickyHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('is-sticky', window.scrollY > 150);
    },
    { passive: true }
  );
}
