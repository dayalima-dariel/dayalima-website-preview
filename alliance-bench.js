const bench = document.querySelector('.alliance-bench');

if (bench) {
  const cards = [...bench.querySelectorAll('.bench-partner')];
  const hoverInput = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  let selected = cards.find(card => card.open);
  let previewing = false;

  for (const card of cards) {
    card.addEventListener('pointerenter', event => {
      if (!hoverInput.matches || event.pointerType !== 'mouse') return;
      const focusedCard = document.activeElement.closest('.bench-partner');
      if (focusedCard && focusedCard !== card &&
          document.activeElement.matches('.bench-profile a:focus-visible')) return;
      previewing = true;
      card.open = true;
    });

    card.querySelector('summary').addEventListener('click', event => {
      if (previewing) {
        event.preventDefault();
        card.open = true;
      }
      selected = card.open && !previewing ? null : card;
    });
  }

  bench.addEventListener('pointerleave', event => {
    if (!previewing || event.pointerType !== 'mouse') return;
    previewing = false;
    const focusedCard = document.activeElement.closest('.bench-partner');
    if (focusedCard && document.activeElement.matches('.bench-profile a:focus-visible')) {
      selected = focusedCard;
    }
    if (selected) selected.open = true;
  });
}
