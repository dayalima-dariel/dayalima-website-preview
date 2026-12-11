(() => {
  const english = document.documentElement.lang === 'en';
  const copy = (id, en) => english ? en : id;
  const archive = english ? 'events-en.html' : 'events.html';
  const topics = {
    'public-training': 'Public Training',
    'webinar-workshop': 'Webinar & Workshop',
    'buka-pintu': 'Buka Pintu',
    'executive-breakfast': 'Executive Breakfast',
  };
  const organizer = 'https://dayadimensi.id/events/';
  // Add confirmed events here with format, date (YYYY-MM-DD), optional endDate and location, title, poster, and external URL.
  const upcoming = [];
  const finished = [
    {
      date: '2026-06-23',
      title: 'Workforce Planning & Talent Ecosystem · Rebana CEO Club',
      poster: 'assets/revamp-content/rebana.jpeg',
      url: 'https://www.dayalima.com/id/articles/rebana-ceo-club-workforce-supply-industry-needs/',
    },
    {
      date: '2026-02-25',
      title: copy('Mini Workshop: Invisible Misalignment', 'Mini Workshop: Invisible Misalignment'),
      url: 'https://dayadimensi.id/articles/mini-workshop-invisible-misalignment/',
    },
  ];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  const dateLabel = date => new Intl.DateTimeFormat(english ? 'en-GB' : 'id-ID', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(date));
  const dateMarkup = event => {
    if (!event.date) return copy('Tanggal akan diumumkan', 'Date to be announced');
    const start = `<time datetime="${event.date}">${dateLabel(event.date)}</time>`;
    return event.endDate && event.endDate !== event.date
      ? `${start} – <time datetime="${event.endDate}">${dateLabel(event.endDate)}</time>`
      : start;
  };
  const renderPoster = (event, sample = false) => `<article class="event-poster-card">
    <a href="${escape(event.url)}" target="_blank" rel="noopener noreferrer">
      ${event.poster
        ? `<img class="event-poster ${event.format ? 'event-poster-upcoming' : ''}" src="${escape(event.poster)}" alt="" loading="lazy">`
        : `<div class="event-poster event-poster-type" aria-hidden="true"><img src="assets/brand/Logo-Dayalima-White.png" alt=""><strong>${escape(event.title)}</strong></div>`}
      <div class="event-poster-copy">
        <p class="event-poster-date">${dateMarkup(event)}</p>
        ${event.location ? `<p>${escape(event.location)}</p>` : ''}
        ${sample ? `<p class="event-poster-sample">${copy('Contoh kartu poster', 'Sample poster card')}</p>` : ''}
        <h3>${escape(event.title)}</h3>
        <span>${sample ? copy('Lihat halaman penyelenggara', 'Visit organizer’s page') : copy('Lihat detail acara', 'View event details')}</span>
      </div>
    </a>
  </article>`;
  const empty = copy('Belum ada jadwal yang terkonfirmasi.', 'No dates have been confirmed yet.');
  const allEvents = copy('Lihat semua acara', 'View all events');
  const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const live = upcoming.filter(event => (event.endDate || event.date) >= day).sort((a, b) => a.date.localeCompare(b.date));
  const past = [...finished, ...upcoming.filter(event => (event.endDate || event.date) < day)].sort((a, b) => b.date.localeCompare(a.date));

  const catalog = document.querySelector('[data-events-catalog]');
  if (catalog) {
    const format = new URLSearchParams(location.search).get('format');
    const title = Object.hasOwn(topics, format) ? topics[format] : '';
    const entries = title ? live.filter(event => event.format === format) : live;
    const sectionTitle = catalog.querySelector('#upcoming-events h2');
    if (title) sectionTitle.append(' · ', title);
    catalog.querySelector('[data-events-upcoming]').innerHTML = entries.length
      ? entries.map(event => renderPoster(event)).join('')
      : `<p class="event-empty">${empty}</p>`;
    catalog.querySelector('[data-events-past]').innerHTML = past.map(event => renderPoster(event)).join('');
  }

  const preview = document.querySelector('#events');
  if (!preview) return;
  const featured = preview.querySelector('[data-featured-event]');
  const nextEvent = live.find(event => event.poster);
  if (featured && nextEvent) {
    featured.innerHTML = `<div class="home-featured-intro"><h3>${copy('Acara mendatang', 'Upcoming event')}</h3><p>${copy('Lihat jadwal dan detail dari penyelenggara.', 'Check the schedule and details from the organizer.')}</p></div>${renderPoster(nextEvent)}`;
    featured.hidden = false;
  }
  if (!window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'editorial-dialog event-dialog';
  dialog.setAttribute('aria-labelledby', 'event-dialog-title');
  dialog.innerHTML = `<div class="editorial-dialog-head"><h2 id="event-dialog-title"></h2>
    <form method="dialog"><button type="submit" aria-label="${copy('Tutup agenda', 'Close events')}">×</button></form></div>
    <div class="event-dialog-content"></div><div class="event-dialog-footer"><a class="cta cta-primary" href="${archive}">${allEvents}</a></div>`;
  preview.append(dialog);
  const heading = dialog.querySelector('h2');
  const content = dialog.querySelector('.event-dialog-content');
  preview.querySelectorAll('[data-event-format]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const format = link.dataset.eventFormat;
      const title = topics[format];
      const matches = live.filter(item => item.format === format);
      heading.textContent = title;
      dialog.classList.toggle('event-dialog-single', matches.length < 2);
      content.innerHTML = matches.length
        ? `<div class="event-poster-grid">${matches.map(item => renderPoster(item)).join('')}</div>`
        : `<p class="event-empty">${empty}</p><div class="event-poster-grid">${renderPoster({title, url: organizer + format + '/'}, true)}</div>`;
      dialog.showModal();
    });
  });
})();
