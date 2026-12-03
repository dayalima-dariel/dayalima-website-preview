(() => {
  const syncStickyHeader = () => {
    const scrolled = window.scrollY > 24;
    document.querySelectorAll('.topbar').forEach((header) => {
      header.classList.toggle('is-scrolled', scrolled);
    });
  };

  window.addEventListener('scroll', syncStickyHeader, { passive: true });
  syncStickyHeader();
})();
