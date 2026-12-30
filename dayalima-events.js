(() => {
  const english = document.documentElement.lang === 'en';
  const copy = (id, en) => english ? en : id;
  const archive = english ? 'events-en.html' : 'events.html';
  const topics = {
    'public-training': 'Public Training',
    'webinar-workshop': 'Webinar & Workshop',
    'buka-pintu': 'Buka Pintu',
    'executive-breakfast': 'Executive Breakfast',
    forum: 'Forum',
  };
  const trainingSite = 'https://www.dayalima.space/public-training-2026/';
  const reports = (window.dayalimaOfficialPublications || []).filter(item => item.eventDate).map(item => ({
    slug: item.slug,
    title: item.eventTitle || copy(...item.title),
    date: item.eventDate,
    format: item.format,
    location: item.location,
    poster: item.photo,
    illustration: item.illustration,
    url: copy(...item.source),
    description: item.summary
  }));
  const records = [...(window.dayalimaEventRecaps || []), ...reports];
  const programs = [
    ['diagnosis', 'Focused Behavior Interview', 2, 'focused-behavior-interview', copy('Latih wawancara berbasis kompetensi untuk menilai kandidat secara konsisten.', 'Practice competency-based interviewing for consistent candidate evaluation.')],
    ['learning', 'Trainer In Action (TACT)', 3, 'trainer-in-action', copy('Kembangkan cara merancang dan memfasilitasi sesi belajar.', 'Develop practical skills for designing and facilitating learning sessions.')],
    ['learning', 'Driving Results through Effective Leadership', 2, 'leading-for-execution-excellence', copy('Selaraskan prioritas tim dan latih cara menindaklanjuti rencana kerja.', 'Align team priorities and practice following through on work plans.')],
    ['learning', 'Communicating to Drive Action at Work', 1, 'communicating-to-drive-action-at-work', copy('Latih komunikasi yang membantu percakapan kerja menghasilkan tindakan.', 'Practice communication that helps teams turn conversations into action.')],
    ['learning', 'Coaching for Performance Acceleration', 1, 'coaching-for-performance-acceleration', copy('Bangun keterampilan coaching untuk mendukung peningkatan kinerja tim.', 'Build coaching skills that support better team performance.')],
    ['learning', 'Building Commitment Through Trust-Based Leadership', 1, 'building-commitment-through-trust-based-leadership', copy('Pelajari cara membangun kepercayaan dalam hubungan kerja.', 'Learn how to build trust in working relationships.')],
    ['diagnosis', 'Assessment Center Assessor Certification', 5, 'assessment-center-assessor-certification', copy('Pelajari metodologi assessment center, dari observasi hingga penilaian.', 'Study assessment center methodology, from observation to evaluation.')],
  ];
  const programDates = {
    'focused-behavior-interview': [['2026-11-18','2026-11-19']],
    'trainer-in-action': [['2026-06-03','2026-06-05'],['2026-08-19','2026-08-21']],
    'leading-for-execution-excellence': [['2026-07-16','2026-07-17'],['2026-10-15','2026-10-16']],
    'communicating-to-drive-action-at-work': [['2026-07-09'],['2026-10-15']],
    'coaching-for-performance-acceleration': [['2026-06-18'],['2026-09-10']],
    'building-commitment-through-trust-based-leadership': [['2026-08-13']],
    'assessment-center-assessor-certification': [['2026-11-23','2026-11-27']],
  };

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
  const renderPoster = (event, archived = false) => `<article class="event-poster-card${archived && !event.poster ? ' event-poster-text-only' : ''}">
    <a href="${archived ? (english ? 'article-en.html' : 'article.html') + '?post=' + encodeURIComponent(event.slug) : escape(event.url)}"${archived ? '' : ' target="_blank" rel="noopener noreferrer"'}>
      ${event.poster
        ? `<img class="event-poster${!archived && event.format ? ' event-poster-upcoming' : ''}${event.imageFocus === 'portrait' ? ' event-poster-portrait' : ''}" src="${escape(event.poster)}" alt="" loading="lazy">`
        : ''}
      <div class="event-poster-copy">
        <p class="event-poster-date">${dateMarkup(event)}</p>
        ${event.format ? `<p>${escape(topics[event.format])}</p>` : ''}
        ${event.location ? `<p>${escape(event.location)}</p>` : ''}
        <h3>${escape(event.title)}</h3>
        ${archived && event.description ? `<p class="event-poster-summary">${escape(copy(...event.description))}</p>` : ''}
        <span>${archived && !event.agendaOnly ? copy('Baca liputan', 'Read recap') : copy('Lihat detail acara', 'View event details')}</span>
      </div>
    </a>
  </article>`;
  const empty = copy('Belum ada jadwal yang terkonfirmasi.', 'No dates have been confirmed yet.');
  const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const live = records.filter(event => (event.endDate || event.date) >= day).sort((a, b) => a.date.localeCompare(b.date));
  const past = records.filter(event => (event.endDate || event.date) < day).sort((a, b) => b.date.localeCompare(a.date));

  const catalog = document.querySelector('[data-events-catalog]');
  if (catalog) {
    const format = new URLSearchParams(location.search).get('format');
    const title = Object.hasOwn(topics, format) ? topics[format] : '';
    const formatLinks = [['', copy('Semua format', 'All formats')], ...Object.entries(topics)];
    catalog.querySelector('[data-events-formats]').innerHTML = formatLinks.map(([id, label]) =>
      `<a href="${archive}${id ? '?format=' + id : ''}#upcoming-events"${id === (title ? format : '') ? ' aria-current="page"' : ''}>${escape(label)}</a>`).join('');
    const upcoming = title ? live.filter(event => event.format === format) : live;
    catalog.querySelector('[data-events-upcoming]').innerHTML = upcoming.length
      ? upcoming.map(event => renderPoster(event)).join('')
      : `<p class="event-empty">${empty}</p>`;
    const archiveFilters = catalog.querySelector('[data-events-archive-filters]');
    const archiveGrid = catalog.querySelector('[data-events-past]');
    const archiveChoices = formatLinks.filter(([id]) => !id || past.some(event => event.format === id));
    archiveFilters.innerHTML = archiveChoices.map(([id, label]) => `<button type="button" data-past-format="${id}" aria-pressed="false">${escape(label)}</button>`).join('');
    const pastButtons = [...archiveFilters.querySelectorAll('button')];
    const renderArchive = key => {
      const entries = key ? past.filter(event => event.format === key) : past;
      archiveGrid.innerHTML = entries.length ? entries.map(event => renderPoster(event, true)).join('')
        : `<p class="event-empty">${copy('Belum ada arsip untuk format ini.', 'No past events are listed for this format.')}</p>`;
      pastButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.pastFormat === key)));
    };
    pastButtons.forEach(button => button.addEventListener('click', () => renderArchive(button.dataset.pastFormat)));
    renderArchive(archiveChoices.some(([id]) => id === format) ? format : '');
    const programList = catalog.querySelector('[data-training-programs]');
    const choices = [...catalog.querySelectorAll('[data-training-filter]')];
    const renderPrograms = key => {
      programList.innerHTML = programs.filter(([group]) => key === 'all' || key === group).map(([group, name, days, slug, description]) =>
        `<article class="training-program">
          <img src="assets/event-programs/${slug}.webp" alt="" loading="lazy">
          <div class="training-program-copy">
            <p class="eyebrow eyebrow-red">${group === 'diagnosis' ? 'Diagnosis' : 'Learning'}</p>
            <h3>${escape(name)}</h3><p>${escape(description)}</p>
            <p class="training-duration">${days} ${copy('hari', days === 1 ? 'day' : 'days')}</p>
            <p class="training-schedule"><strong>${copy('Jadwal 2026', '2026 dates')}</strong><br>${programDates[slug].map(([date,endDate])=>dateMarkup({date,endDate})).join('<br>')}</p>
            <a class="cta cta-primary" href="${trainingSite + slug}/">${copy('Lihat program', 'View program')}</a>
          </div>
        </article>`).join('');
      choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.trainingFilter === key)));
    };
    choices.forEach(button => button.addEventListener('click', () => renderPrograms(button.dataset.trainingFilter)));
    renderPrograms('all');
  }

  const preview = document.querySelector('#events');
  if (!preview) return;
  const featured = preview.querySelector('[data-featured-event]');
  const nextEvent = live.find(event => event.poster);
  if (featured && nextEvent) {
    featured.innerHTML = `<div class="home-featured-intro"><h3>${copy('Acara mendatang', 'Upcoming event')}</h3><p>${copy('Lihat jadwal dan detail dari penyelenggara.', 'Check the schedule and details from the organizer.')}</p></div>${renderPoster(nextEvent)}`;
    featured.hidden = false;
  }
})();
