(() => {
  const english = document.documentElement.lang === 'en';
  const copy = (id, en) => english ? en : id;
  const inquiry = copy('inquiry.html', 'inquiry-en.html');
  const solutions = copy('solutions.html', 'solutions-en.html');
  const contact = copy('contact.html', 'contact-en.html');
  const topics = [
    ['recruitment', 0, 'Rekrutmen dan seleksi', 'Recruitment and selection', 'Dayalima Recruitment · Daya Dimensi Indonesia'],
    ['leadership', 1, 'Pengembangan pemimpin dan tim', 'Leadership and team development', 'Daya Dimensi Indonesia'],
    ['transformation', 1, 'Kinerja dan transformasi organisasi', 'Performance and organizational transformation', 'Dayainara'],
    ['vocational', 1, 'Kesiapan kerja dan keterampilan vokasi', 'Work readiness and vocational skills', 'Daya Mahir Insani'],
    ['succession', 2, 'Suksesi untuk posisi kritis', 'Succession for critical roles', 'Daya Dimensi Indonesia'],
    ['global-workforce', 2, 'Talenta untuk kebutuhan global', 'Talent for global workforce needs', 'Daya Talenta Global'],
    ['other', null, 'Bantu saya menentukan kebutuhan', 'Help me identify the right solution', 'Dayalima Group'],
  ];
  const findTopic = id => topics.find(topic => topic[0] === id);
  const title = topic => copy(topic[2], topic[3]);
  const email = 'info@dayalima.com';
  const cta = copy('Diskusikan kebutuhan Anda', 'Discuss your needs');
  const topicDetails = {
    recruitment: ['Susun strategi mencari dan menyeleksi kandidat sesuai kebutuhan peran.', 'Design a sourcing and selection process around what the role requires.'],
    leadership: ['Kembangkan kemampuan pemimpin dan tim melalui assessment dan program pembelajaran.', 'Develop leaders and their teams through assessment and learning programs.'],
    transformation: ['Selaraskan budaya, cara kerja, dan target kinerja saat organisasi berubah.', 'Align culture, ways of working, and performance goals through organizational change.'],
    vocational: ['Siapkan keterampilan praktis yang sesuai dengan kebutuhan industri.', 'Build practical skills that match what employers need.'],
    succession: ['Petakan kandidat penerus dan siapkan rencana pengembangan untuk posisi kunci.', 'Identify potential successors and build development plans for critical roles.'],
    'global-workforce': ['Siapkan akses ke talenta untuk kebutuhan lintas negara.', 'Build access to talent for workforce needs across borders.'],
  };

  function mark(event, topic = 'general') {
    const key = 'dayalima.inquiry.preview';
    const safeTopic = findTopic(topic)?.[0] || 'general';
    try {
      const counts = JSON.parse(localStorage.getItem(key) || '{}');
      const counter = event + ':' + safeTopic;
      counts[counter] = (counts[counter] || 0) + 1;
      localStorage.setItem(key, JSON.stringify(counts));
    } catch { /* The inquiry still works when preview storage is unavailable. */ }
    window.dispatchEvent(new CustomEvent('dayalima:inquiry', { detail: { event, topic: safeTopic } }));
  }

  function renderInquiry(main) {
    const requested = new URLSearchParams(location.search).get('topic');
    const selected = findTopic(requested)?.[0] || '';
    main.innerHTML = `<section class="inner-hero preview-detail-hero">
      <div class="shell hero-inner">
        <div class="eyebrow">Business Inquiry · Dayalima</div>
        <h1>${cta}</h1>
        <p>${copy('Ceritakan tantangan organisasi dan hasil yang ingin Anda capai. Tim Dayalima bisa membantu menentukan langkah berikutnya.', 'Tell us about your organizational challenge and what you want to achieve. Dayalima can help you identify the next step.')}</p>
        <div class="hero-actions"><a class="cta cta-primary" href="#inquiry-form">${copy('Isi formulir', 'Start an inquiry')}</a></div>
      </div>
    </section>
    <section class="section-pad section-warm"><div class="shell inquiry-layout">
      <form class="preview-form" id="inquiry-form" method="post">
        <h2>${copy('Konsultasi bisnis', 'Business inquiry')}</h2>
        <div class="preview-form-grid">
          <label>${copy('Nama lengkap', 'Full name')}<input name="name" required maxlength="120" autocomplete="name"></label>
          <label>${copy('Organisasi', 'Organization')}<input name="organization" required maxlength="150" autocomplete="organization"></label>
          <label>${copy('Email kerja', 'Work email')}<input name="email" type="email" required maxlength="180" autocomplete="email"></label>
          <label>${copy('Nomor telepon (opsional)', 'Phone number (optional)')}<input name="phone" type="tel" maxlength="40" autocomplete="tel"></label>
        </div>
        <label>${copy('Apa yang ingin Anda bahas?', 'What would you like to discuss?')}
          <select name="topic" required><option value="">${copy('Pilih kebutuhan', 'Select a need')}</option>
            ${topics.map(topic => `<option value="${topic[0]}"${topic[0] === selected ? ' selected' : ''}>${title(topic)}</option>`).join('')}
          </select>
        </label>
        <label>${copy('Ceritakan kebutuhan Anda', 'Tell us what you need')}
          <textarea name="message" rows="5" maxlength="1200" required placeholder="${copy('Misalnya, kami ingin menyiapkan penerus untuk tiga posisi kritis.', 'For example, we need to prepare successors for three critical roles.')}"></textarea>
        </label>
        <p>${copy('Formulir ini menyiapkan draf ke info@dayalima.com. Tinjau dan kirim pesan dari aplikasi email Anda.', 'This form prepares a draft to info@dayalima.com. Review and send it from your email app.')}</p>
        <button class="cta cta-primary" type="submit">${copy('Siapkan draft inquiry', 'Prepare inquiry draft')}</button>
        <div class="inquiry-handoff" data-handoff hidden>
          <p role="status" data-inquiry-status></p>
          <a class="cta cta-primary" data-inquiry-draft href="mailto:${email}">${copy('Buka draf email', 'Open email draft')}</a>
        </div>
      </form>
      <aside class="preview-aside inquiry-sidebar">
        <h2>${copy('Tim yang relevan', 'Relevant team')}</h2><p data-inquiry-team></p>
        <p>${copy('Tim Dayalima dapat membantu mengarahkan inquiry Anda jika kebutuhannya mencakup lebih dari satu layanan.', 'Dayalima can help direct your inquiry if it spans more than one service.')}</p>
        <p><a href="${solutions}">${copy('Pelajari solusi kami', 'Explore our solutions')}</a></p>
        <p><a href="${contact}">${copy('Lihat kontak dan lokasi kantor', 'See contact details and office locations')}</a></p>
        <a class="cta cta-primary" data-inquiry-channel="whatsapp" href="https://wa.me/6281289525949">${copy('Hubungi via WhatsApp', 'Contact us on WhatsApp')}</a>
      </aside>
    </div></section>`;

    const form = main.querySelector('form');
    const select = form.elements.topic;
    const handoff = form.querySelector('[data-handoff]');
    const draft = form.querySelector('[data-inquiry-draft]');
    const status = form.querySelector('[data-inquiry-status]');
    const team = main.querySelector('[data-inquiry-team]');
    const updateTeam = () => {
      team.textContent = findTopic(select.value)?.[4] || 'Dayalima Group';
    };
    select.addEventListener('change', updateTeam);
    form.addEventListener('input', () => {
      handoff.hidden = true;
      status.textContent = '';
      draft.removeAttribute('href');
    });
    updateTeam();
    mark('page_view', selected);
    if (location.hash === '#inquiry-form') requestAnimationFrame(() => form.scrollIntoView());
    main.querySelector('[data-inquiry-channel]').addEventListener('click', () => mark('whatsapp_open', select.value));
    draft.addEventListener('click', () => mark('email_draft_open', select.value));
    form.addEventListener('submit', event => {
      event.preventDefault();
      const values = new FormData(form);
      const topic = findTopic(select.value);
      if (!topic) return;
      const body = [
        copy('Kebutuhan', 'Need') + ': ' + title(topic),
        copy('Nama', 'Name') + ': ' + values.get('name'),
        copy('Organisasi', 'Organization') + ': ' + values.get('organization'),
        'Email: ' + values.get('email'),
        values.get('phone') ? copy('Telepon', 'Phone') + ': ' + values.get('phone') : '',
        '',
        values.get('message')
      ].join('\n');
      draft.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Dayalima Inquiry — ' + title(topic)) + '&body=' + encodeURIComponent(body);
      handoff.hidden = false;
      status.textContent = copy('Draft siap dibuka. Inquiry belum dikirim.', 'Your draft is ready. The inquiry has not been sent.');
      mark('draft_prepared', topic[0]);
      draft.focus();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('[data-client-inquiry]');
    if (main) renderInquiry(main);
    document.querySelectorAll('[data-inquiry-phase]').forEach(container => {
      const phase = Number(container.dataset.inquiryPhase);
      container.innerHTML = topics.filter(topic => topic[1] === phase).map(topic => {
        const details = topicDetails[topic[0]];
        return `<a class="inquiry-topic-link" data-inquiry-topic="${topic[0]}" href="${inquiry}?topic=${topic[0]}#inquiry-form">
          <strong>${title(topic)}</strong>
          ${details ? `<span class="inquiry-topic-summary">${copy(...details)}</span>` : ''}
          <small>${topic[4]}</small>
          <span class="inquiry-topic-action">${copy('Bahas kebutuhan ini', 'Discuss this need')} <span aria-hidden="true">→</span></span>
        </a>`;
      }).join('');
    });
    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-inquiry-topic], a[data-inquiry-cta], a[data-solutions-cta]');
      if (link) mark(link.hasAttribute('data-solutions-cta') ? 'solutions_click' : 'cta_click', link.dataset.inquiryTopic);
    });
  });
})();
