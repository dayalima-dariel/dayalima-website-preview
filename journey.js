(() => {
  const english = document.documentElement.lang === 'en';
  for (const list of document.querySelectorAll('.track-record .journey-list')) {
    const controls = document.createElement('div');
    controls.className = 'journey-controls';
    const buttons = [english ? 'Previous milestones' : 'Tonggak sebelumnya', english ? 'Next milestones' : 'Tonggak berikutnya'].map((label, index) => {
      const button = document.createElement('button');
      button.className = 'journey-control';
      button.type = 'button';
      button.setAttribute('aria-label', label);
      button.innerHTML = index ? '<span aria-hidden="true">→</span>' : '<span aria-hidden="true">←</span>';
      button.addEventListener('click', () => {
        const card = list.firstElementChild;
        const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
        const motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        list.scrollBy({ left: (card.offsetWidth + gap) * (index ? 1 : -1), behavior: motion });
      });
      controls.append(button);
      return button;
    });
    const update = () => {
      buttons[0].disabled = list.scrollLeft <= 1;
      buttons[1].disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
    };
    list.before(controls);
    list.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
