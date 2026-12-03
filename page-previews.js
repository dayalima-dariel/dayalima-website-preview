window.dayalimaPreviews = ({ lang, copy, route, esc, hero, renderCallout }) => {
  const jobs = [
    ['business-development-executive', 'Business Development Executive', 'Full-time · Hybrid',
      ['Memetakan peluang pasar, membangun relasi dengan calon mitra, dan menyiapkan proposal bersama tim solusi.', 'Map market opportunities, build relationships with potential partners, and develop proposals with the solutions team.'],
      ['Pengalaman business development atau B2B sales serta kemampuan presentasi yang baik.', 'Business development or B2B sales experience and strong presentation skills.']],
    ['junior-legal-staff', 'Junior Legal Staff', 'Contract · On-site',
      ['Membantu review dokumen, merapikan arsip kontrak, dan melakukan riset hukum dasar.', 'Assist with document review, maintain contract records, and conduct basic legal research.'],
      ['Lulusan hukum dengan kemampuan menulis dan perhatian pada detail.', 'Law graduate with strong writing skills and attention to detail.']],
    ['analyst', 'Analyst', 'Contract · On-site',
      ['Mengolah data program learning, menyusun laporan, dan membantu mengevaluasi hasil pelatihan.', 'Analyze learning program data, prepare reports, and help evaluate training outcomes.'],
      ['Terampil menggunakan spreadsheet dan mampu menjelaskan temuan dengan jelas.', 'Spreadsheet proficiency and the ability to communicate findings clearly.']],
    ['sales-executive', 'Sales Executive', 'Full-time · Hybrid',
      ['Mengembangkan pipeline, menggali kebutuhan klien, dan mengawal proses penjualan hingga kesepakatan.', 'Develop a pipeline, identify client needs, and guide sales conversations through to agreement.'],
      ['Pengalaman penjualan serta keterampilan komunikasi dan negosiasi.', 'Sales experience and strong communication and negotiation skills.']]
  ];

  const feedback = {
    cat: copy('Assessment dan Diagnostics', 'Assessment and Diagnostics'),
    date: copy('17 September 2026', '17 September 2026'),
    title: copy('360 Degree Feedback untuk Pengembangan Kepemimpinan', '360 Degree Feedback for Leadership Development'),
    summary: copy('Cara menjadikan masukan dari berbagai perspektif sebagai rencana pengembangan yang bisa dijalankan.', 'Turn feedback from different perspectives into a practical development plan.'),
    url: 'https://dayadimensi.id/articles/360-degree-feedback/',
    image: 'assets/revamp-content/feedback.webp'
  };

  const languageFile = (name) => name + (lang === 'en' ? '-en' : '') + '.html';
  const jobUrl = (slug) => languageFile('job') + '?role=' + encodeURIComponent(slug);
  const articleUrl = languageFile('article');
  const mapsQuery = encodeURIComponent('Kantor Taman E3.3 Unit B 3-3A Kawasan Mega Kuningan Jakarta 12950, Indonesia');
  const mapsLink = 'https://www.google.com/maps/search/?api=1&query=' + mapsQuery + '&query_place_id=ChIJO0i-xuXzaS4RInbH9LwEgXE';
  const officeMap = () => `<div class="office-map"><iframe title="${copy('Peta kantor Mega Kuningan', 'Map of the Mega Kuningan office')}" src="https://maps.google.com/maps?iwloc=near&amp;output=embed&amp;q=${mapsQuery}&amp;t=m&amp;z=16" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><a class="cta cta-primary" href="${esc(mapsLink)}" target="_blank" rel="noopener">${copy('Buka di Google Maps', 'Open in Google Maps')}</a></div>`;

  const field = (label, name, type, attrs = 'required') =>
    `<label>${label}<input name="${name}" type="${type}" ${attrs}></label>`;
  const contactForm = () => `<form class="preview-form" id="contact-form" data-contact-preview>
    <h2>${copy('Kirim pesan', 'Send a message')}</h2>
    <div class="preview-form-grid">
      ${field(copy('Nama depan', 'First name'), 'firstName', 'text', 'required autocomplete="given-name"')}
      ${field(copy('Nama belakang', 'Last name'), 'lastName', 'text', 'required autocomplete="family-name"')}
      ${field('Email', 'email', 'email', 'required autocomplete="email"')}
      ${field(copy('Nomor telepon', 'Phone number'), 'phone', 'tel', 'required autocomplete="tel"')}
    </div>
    <label>${copy('Topik', 'Subject')}<select name="topic" required>
      <option value="">${copy('Pilih topik', 'Select a subject')}</option>
      ${[copy('Pertanyaan umum','General inquiry'),copy('Dukungan teknis','Technical support'),copy('Tagihan','Billing'),copy('Lainnya','Other')].map(topic => `<option>${topic}</option>`).join('')}
    </select></label>
    <label>${copy('Pesan', 'Message')}<textarea name="message" rows="5" required></textarea></label>
    <p>${copy('Tombol ini membuka draft ke info@dayalima.id di aplikasi email Anda.', 'This opens a draft to info@dayalima.id in your email app.')}</p>
    <button class="cta cta-primary" type="submit">${copy('Buka draft email', 'Open email draft')}</button>
  </form>`;

  const jobCard = ([slug, title, meta, summary]) => `<article class="preview-card">
      <div class="preview-card-content"><p class="preview-meta">Jakarta · ${meta}</p><h3>${title}</h3>
      <p>${copy(...summary)}</p><a class="cta cta-primary" href="${jobUrl(slug)}">${copy('Lihat posisi','View role')}<span class="preview-sr"> — ${title}</span></a></div>
    </article>`;
  const jobCards = () => `<section class="section-pad section-warm" id="lowongan"><div class="shell">
    <h2>${copy('Lowongan kerja', 'Job openings')}</h2>
    <p>${copy('Empat posisi berikut adalah contoh untuk preview.', 'These four sample roles are for preview.')}</p>
    <div class="preview-card-grid job-card-grid">${jobs.map(jobCard).join('')}</div></div></section>`;

  const detailHero = (navigation, title, intro) => `<section class="inner-hero preview-detail-hero"><div class="shell hero-inner">
    ${navigation}<h1>${title}</h1><p>${intro}</p>
  </div></section>`;
  const jobPage = () => {
    const selected = new URLSearchParams(location.search).get('role');
    const [slug, title, meta, summary, qualifications] = jobs.find(job => job[0] === selected) || jobs[0];
    return `<main>
      ${detailHero(`<a class="preview-back" href="${route.career}#lowongan"><span aria-hidden="true">←</span> ${copy('Kembali ke Karier','Back to Careers')}</a>`, title, copy('Contoh lowongan','Sample opening') + ' · Jakarta · ' + meta)}
      <section class="section-pad"><div class="shell preview-detail-layout"><article>
      <h2>${copy('Deskripsi pekerjaan','Job description')}</h2><p>${copy(...summary)}</p>
      <h2>${copy('Kualifikasi','Qualifications')}</h2><p>${copy(...qualifications)}</p>
      </article><aside class="preview-aside"><h2>${copy('Detail posisi','Role details')}</h2><p>Jakarta · ${meta}</p>
      <h3>${copy('Benefit','Benefits')}</h3><p>${copy('Rincian benefit akan dicantumkan saat posisi resmi dibuka.', 'Benefits will be listed if the role officially opens.')}</p>
      <a class="cta cta-primary" href="#lamaran">${copy('Lihat formulir','View application form')}</a></aside></div></section>
      <section class="section-pad section-warm" id="lamaran"><div class="shell">
      <form class="preview-form preview-application" data-job-preview>
        <h2>${copy('Formulir lamaran','Application form')}</h2><p>${copy('Simulasi. Gunakan data dan dokumen contoh.', 'Demo. Use sample details and documents.')}</p>
        <label>${copy('Posisi','Position')}<select name="role" required>${jobs.map(job => `<option value="${job[0]}"${job[0] === slug ? ' selected' : ''}>${job[1]}</option>`).join('')}</select></label>
        <div class="preview-form-grid">
          ${field(copy('Nama depan','First name'),'firstName','text')}
          ${field(copy('Nama belakang','Last name'),'lastName','text')}
          ${field('Email','email','email')}${field('WhatsApp','phone','tel')}
          ${field(copy('Domisili','City of residence'),'city','text')}
          ${field(copy('Pendidikan terakhir','Highest education'),'education','text')}
          ${field(copy('Pengalaman (tahun)','Years of experience'),'experience','number','required min="0" max="70"')}
          ${field('LinkedIn / Portfolio','portfolio','url','')}
          ${field(copy('Perusahaan terakhir','Previous employer'),'employer','text','')}
          ${field(copy('Jabatan terakhir','Previous position'),'previousRole','text','')}
        </div>
        ${field(copy('Keahlian utama','Core skills'),'skills','text','')}
        <label>${copy('Mengapa Anda tertarik?','Why are you interested?')}<textarea name="motivation" rows="4" required></textarea></label>
        ${field('CV / Resume (PDF, DOC, DOCX · max. 5 MB)','cv','file','required accept=".pdf,.doc,.docx"')}
        ${field(copy('Foto profil opsional (JPG, PNG · maks. 2 MB)','Optional profile photo (JPG, PNG · max. 2 MB)'),'photo','file','accept=".jpg,.jpeg,.png"')}
        <button class="cta cta-primary" type="submit">${copy('Coba simulasi lamaran','Try application demo')}</button><p role="status" data-job-status></p>
      </form></div></section>
      <section class="section-pad section-warm"><div class="shell"><h2>${copy('Posisi lainnya','Other roles')}</h2><div class="preview-card-grid related-jobs">${jobs.filter(job => job[0] !== slug).map(jobCard).join('')}</div></div></section>
    </main>`;
  };

  const storySection = (cards, { id, title, surface, pageParam, readLabel }) => {
    const params = new URLSearchParams(location.search);
    const pageSize = 9;
    const pageCount = Math.ceil(cards.length / pageSize);
    const requested = Number(params.get(pageParam));
    const page = Number.isInteger(requested) ? Math.max(1, Math.min(pageCount, requested)) : 1;
    const pageLink = (number, text, label = text) => {
      const query = new URLSearchParams();
      const otherParam = pageParam === 'page' ? 'news-page' : 'page';
      const otherPage = Number(params.get(otherParam));
      if (Number.isSafeInteger(otherPage) && otherPage > 1) query.set(otherParam, otherPage);
      if (number > 1) query.set(pageParam, number);
      const search = query.size ? '?' + query : '';
      return `<a href="${route.stories}${search}#${id}" aria-label="${label}">${text}</a>`;
    };
    const pagination = pageCount > 1 ? `<nav class="article-pagination" aria-label="${copy('Halaman','Pages')} · ${title}">
      ${page > 1 ? pageLink(page - 1, copy('Sebelumnya','Previous')) : ''}
      ${Array.from({ length: pageCount }, (_, i) => i + 1).map(number => number === page
        ? `<span aria-current="page" aria-label="${copy('Halaman','Page')} ${number}">${number}</span>`
        : pageLink(number, String(number), copy('Halaman','Page') + ' ' + number)).join('')}
      ${page < pageCount ? pageLink(page + 1, copy('Berikutnya','Next')) : ''}
    </nav>` : '';
    return `<section class="section-pad perspectives-section ${surface}" id="${id}" aria-labelledby="${id}-title"><div class="shell">
      <h2 class="perspectives-heading" id="${id}-title">${title}</h2>
      <div class="preview-card-grid article-card-grid">${cards.slice((page - 1) * pageSize, page * pageSize).map(article => `<article class="preview-card">
        <div class="preview-cover"><img src="${article.image}" alt="" loading="lazy" onerror="this.hidden=true"></div>
        <div class="preview-card-content"><p class="preview-meta">${article.cat} · ${article.date}</p><h3>${esc(article.title)}</h3><p>${esc(article.summary)}</p>
        <a class="cta cta-primary" href="${article.url}">${readLabel}<span class="preview-sr"> — ${esc(article.title)}</span></a></div>
      </article>`).join('')}</div>
      ${pagination}
    </div></section>`;
  };

  const articleCards = (articles) => {
    const cards = articles.map(article => ({
      ...article, summary: article.desc[lang], image: 'assets/revamp-content/' + article.image
    }));
    const articleSection = storySection([{ ...feedback, url: articleUrl }, ...cards.filter(card => card.type === 'articles')], {
      id: 'article-list', title: copy('Artikel', 'Articles'), surface: 'section-warm',
      pageParam: 'page', readLabel: copy('Baca artikel', 'Read article')
    });
    const newsSection = storySection(cards.filter(card => card.type === 'news'), {
      id: 'news-list', title: copy('Berita', 'News'), surface: '',
      pageParam: 'news-page', readLabel: copy('Baca berita', 'Read news')
    });
    return `<main>${hero}${articleSection}${newsSection}${videoLibrary()}</main>`;
  };

  const articleBreadcrumb = `<nav class="article-breadcrumb" aria-label="${copy('Jejak navigasi','Breadcrumb')}"><ol>
    <li><a href="${route.home}">${copy('Beranda','Home')}</a></li>
    <li><a href="${route.stories}">${copy('Artikel','Articles')}</a></li>
    <li><span aria-current="page">${esc(feedback.title)}</span></li>
  </ol></nav>`;

  const videoLibrary = () => {
    const videos = [
      {
        file: 'capability',
        title: copy('Memetakan kemampuan tim', 'Mapping team capabilities'),
        summary: copy('Cara menentukan keterampilan yang paling dibutuhkan tim sebelum merancang program pengembangan.', 'How to identify the skills a team needs most before designing a development program.'),
        speaker: 'Nadia Pratama',
        role: 'Product Owner, Assessment'
      },
      {
        file: 'learning',
        title: copy('Merancang pembelajaran yang relevan', 'Designing relevant learning'),
        summary: copy('Cara memilih situasi kerja yang perlu dilatih dan melibatkan atasan dalam proses belajar.', 'How to choose which work situations to practice and involve managers in the learning process.'),
        speaker: 'Arif Wicaksana',
        role: 'Director, Leadership Development'
      },
      {
        file: 'performance',
        title: copy('Menerapkan hasil belajar di tempat kerja', 'Applying learning at work'),
        summary: copy('Cara mendampingi tim saat mencoba keterampilan baru dan melihat perubahan dalam pekerjaan sehari-hari.', 'How to support teams as they practice new skills and observe changes in their daily work.'),
        speaker: 'Maya Santoso',
        role: 'Product Owner, Performance'
      }
    ];
    return `<section class="section-pad section-warm video-library" id="video-library" aria-labelledby="video-library-title"><div class="shell">
      <div class="split-heading"><h2 id="video-library-title">${copy('Video bersama para pemimpin','Videos with leaders')}</h2>
        <p>${copy('Pratinjau dengan klip ilustrasi tanpa suara dan profil pembicara fiktif.','Preview with silent sample clips and fictional speaker profiles.')}</p></div>
      <div class="video-library-list">${videos.map(({file, title, summary, speaker, role}) => `<article class="video-story">
        <div class="video-story-media">
          <video controls playsinline preload="none" tabindex="-1" poster="assets/grow-preview/${file}.jpg" aria-labelledby="video-${file}-title">
            <source src="assets/grow-preview/${file}.mp4" type="video/mp4">
            <a href="assets/grow-preview/${file}.mp4">${copy('Buka video','Open video')}</a>
          </video>
          <button class="video-story-play" type="button" aria-label="${esc(copy('Putar video','Play video') + ': ' + title)}">
            <img src="assets/grow-preview/${file}.jpg" alt="" loading="lazy" width="640" height="360">
            <span aria-hidden="true"></span>
          </button>
        </div>
        <div class="video-story-copy">
          <h3 id="video-${file}-title">${esc(title)}</h3>
          <p>${esc(summary)}</p>
          <p class="video-story-speaker"><strong>${esc(speaker)}</strong><span>${esc(role)}</span></p>
          <p class="video-story-status" role="status" hidden></p>
        </div>
      </article>`).join('')}</div>
    </div></section>`;
  };

  const bindVideoLibrary = () => {
    document.querySelectorAll('.video-story').forEach(story => {
      const play = story.querySelector('.video-story-play');
      const video = story.querySelector('video');
      const status = story.querySelector('.video-story-status');
      play.addEventListener('click', async () => {
        status.hidden = true;
        try {
          await video.play();
          const moveFocus = document.activeElement === play;
          video.removeAttribute('tabindex');
          play.hidden = true;
          if (moveFocus) video.focus();
        } catch {
          status.textContent = copy('Video belum bisa diputar. Coba lagi.', 'The video could not play. Try again.');
          status.hidden = false;
        }
      });
      video.addEventListener('play', () => {
        document.querySelectorAll('.video-story video').forEach(other => {
          if (other !== video) other.pause();
        });
      });
    });
  };

  const articlePage = () => `<main>
    ${detailHero(articleBreadcrumb, feedback.title, feedback.summary)}
    <section class="section-pad"><div class="shell preview-detail-layout">
      <article class="preview-prose">
        <p class="preview-meta">Daya Dimensi Indonesia · ${feedback.date} · ${feedback.cat}</p>
        <img class="preview-article-image" src="${feedback.image}" alt="" onerror="this.hidden=true">
        <p>${copy('Masukan dari atasan, rekan, anggota tim, dan penilaian diri membantu pemimpin melihat bagaimana perilaku mereka dialami orang lain. Perbedaan perspektif dapat membuka percakapan pengembangan yang lebih konkret.', 'Feedback from managers, peers, team members, and self-assessment helps leaders see how others experience their behavior. Different perspectives can make development conversations more concrete.')}</p>
        <h2 id="desain">${copy('Rancang proses yang dipercaya','Design a process people can trust')}</h2>
        <p>${copy('Jelaskan tujuan, siapa yang dapat melihat laporan, dan bagaimana masukan akan digunakan. Pilih pemberi masukan yang pernah melihat perilaku yang dinilai dalam situasi kerja yang relevan.', 'Explain the purpose, who will see the report, and how feedback will be used. Choose raters who have observed the relevant behavior in a real work setting.')}</p>
        <h2 id="pola">${copy('Baca pola di balik angka','Look for patterns behind the scores')}</h2>
        <p>${copy('Cari perilaku yang muncul berulang pada beberapa sumber. Bila penilaian berbeda, bahas konteks kerja tiap kelompok sebelum mengambil kesimpulan.', 'Look for behaviors that recur across sources. Where ratings differ, discuss the groups’ work contexts before drawing conclusions.')}</p>
        <h2 id="tindak-lanjut">${copy('Tentukan langkah berikutnya','Agree on the next step')}</h2>
        <p>${copy('Pilih satu atau dua perilaku untuk dipraktikkan. Sepakati dukungan yang diperlukan, bentuk kemajuan yang bisa diamati, dan waktu untuk meninjau hasilnya.', 'Pick one or two behaviors to practice. Agree on the support needed, what progress will look like, and when to review it.')}</p>
        <a class="cta cta-primary" href="${feedback.url}">${copy('Baca artikel lengkap di Daya Dimensi','Read the full article at Daya Dimensi')}</a>
      </article>
      <aside class="article-sidebar"><section class="article-sidebar-card"><h2>${copy('Dalam artikel ini','In this article')}</h2><ul class="preview-link-list">
        <li><a href="#desain">${copy('Desain proses','Process design')}</a></li>
        <li><a href="#pola">${copy('Membaca pola','Interpreting patterns')}</a></li>
        <li><a href="#tindak-lanjut">${copy('Tindak lanjut','Follow-up')}</a></li>
      </ul></section><section class="article-sidebar-card"><h2>${copy('Bacaan terkait','Related reading')}</h2><ul class="preview-link-list">
        <li><a href="https://www.dayalima.com/en/articles/employee-experience/">Employee Experience</a></li>
        <li><a href="https://www.dayalima.com/en/articles/employee-engagement/">Employee Engagement</a></li>
      </ul><a class="article-sidebar-video" href="${route.stories}#video-library">${copy('Lihat kumpulan video','Explore the video library')}</a>
      </section></aside></div></section>
      ${renderCallout(copy('Ingin menerapkan 360 degree feedback di organisasi Anda?', 'Planning to introduce 360 degree feedback?'),
        `<a class="cta cta-primary" data-inquiry-topic="leadership" href="${route.inquiry}?topic=leadership#inquiry-form">${copy('Diskusikan kebutuhan Anda','Discuss your needs')}</a>`)}
    </main>`;

  const bindForms = () => {
    document.querySelector('[data-contact-preview]')?.addEventListener('submit', event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const text = [form.get('message'), '', [form.get('firstName'), form.get('lastName')].join(' '), form.get('email'), form.get('phone')].join('\n');
      location.href = 'mailto:info@dayalima.id?subject=' + encodeURIComponent(form.get('topic')) + '&body=' + encodeURIComponent(text);
    });
    document.querySelector('[data-job-preview]')?.addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      const status = form.querySelector('[data-job-status]');
      const cv = form.elements.cv.files[0];
      const photo = form.elements.photo.files[0];
      if (!cv || !/\.(pdf|docx?)$/i.test(cv.name) || cv.size > 5 * 1024 * 1024 ||
          (photo && (!/\.(jpe?g|png)$/i.test(photo.name) || photo.size > 2 * 1024 * 1024))) {
        status.textContent = copy('Periksa format dan ukuran dokumen.', 'Check the document formats and size limits.');
        return;
      }
      status.textContent = copy('Simulasi selesai. Data dan dokumen tidak dikirim.', 'Demo complete. No details or files were sent.');
    });
  };

  return { jobCards, jobPage, articlePage, articleCards, contactForm, officeMap, mapsLink, bindForms, bindVideoLibrary };
};
