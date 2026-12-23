(() => {
  const english = document.documentElement.lang === 'en';
  const copy = (id, en) => english ? en : id;
  const suffix = english ? '-en' : '';
  const overview = `solutions${suffix}.html#phase-1`;
  const inquiry = `inquiry${suffix}.html?topic=leadership#inquiry-form`;
  const episodes = [
    {
      file: 'capability',
      title: copy('Memetakan kemampuan tim', 'Mapping team capabilities'),
      role: copy('Contoh pembicara · Product Owner Assessment', 'Sample speaker · Assessment Product Owner'),
      summary: copy('Tentukan kemampuan yang paling berpengaruh terhadap sasaran bisnis, lalu petakan kondisi awal tim sebelum menyusun program pengembangan.', 'Identify the capabilities that matter most to the business goal and establish a team baseline before designing a development program.'),
    },
    {
      file: 'learning',
      title: copy('Mendesain pengembangan pemimpin', 'Designing leadership development'),
      role: copy('Contoh pembicara · Director, Leadership Development', 'Sample speaker · Director, Leadership Development'),
      summary: copy('Pilih situasi kerja yang perlu dilatih. Libatkan atasan agar peserta mendapat kesempatan untuk mencoba keterampilan baru dan menerima umpan balik.', 'Choose the work situations participants need to practice. Involve managers so participants can apply new skills and get feedback.'),
    },
    {
      file: 'performance',
      title: copy('Mengukur perubahan kinerja', 'Measuring performance change'),
      role: copy('Contoh pembicara · Product Owner Performance', 'Sample speaker · Performance Product Owner'),
      summary: copy('Sepakati perilaku yang ingin berubah dan indikator kinerja tim yang akan ditinjau setelah program berjalan.', 'Agree on the behaviors you want to change and the team performance indicators you will review once the program is underway.'),
    },
  ];
  const steps = [
    [copy('Petakan kemampuan', 'Map capabilities'), copy('Gunakan asesmen dan percakapan dengan pemimpin untuk menentukan kesenjangan yang paling berpengaruh terhadap pekerjaan.', 'Use assessments and conversations with leaders to identify the gaps that affect day-to-day work most.')],
    [copy('Rancang pengembangan', 'Design the development plan'), copy('Pilih metode pengembangan sesuai kebutuhan peran. Sertakan kesempatan berlatih dalam pekerjaan sehari-hari.', 'Choose development methods around role needs, with opportunities to practice in everyday work.')],
    [copy('Tinjau hasil bersama', 'Review the results together'), copy('Pantau perubahan perilaku dan kinerja bersama atasan peserta. Gunakan hasilnya untuk menentukan tindak lanjut.', 'Review behavior and performance with participants’ managers and use the findings to plan the next steps.')],
  ];
  const materials = [
    [copy('Checklist sebelum memulai', 'Before you start'), [
      copy('Tentukan sasaran bisnis atau indikator tim yang ingin diperbaiki.', 'Identify the business objective or team metric you want to improve.'),
      copy('Tentukan peran dan tim yang paling berpengaruh terhadap sasaran itu.', 'Identify the roles and teams with the greatest influence over that objective.'),
      copy('Sepakati siapa yang akan meninjau perubahan setelah program dimulai.', 'Agree on who will review changes after the program starts.'),
    ]],
    [copy('Contoh indikator dan tindak lanjut', 'Sample indicators and follow-through'), [
      copy('Catat seberapa sering manajer memberi umpan balik yang spesifik.', 'Track how often managers offer specific feedback.'),
      copy('Tinjau kualitas keputusan tim terhadap target yang disepakati.', 'Review the quality of team decisions against agreed goals.'),
      copy('Tentukan waktu evaluasi bersama atasan langsung.', 'Set a review date with the line manager.'),
    ]],
  ];
  const main = document.getElementById('solution-detail');
  main.innerHTML = `
    <section class="inner-hero">
      <div class="shell hero-inner">
        <a class="preview-back" href="${overview}">← ${copy('Semua solusi', 'All solutions')}</a>
        <div class="eyebrow grow-hero-label">Grow · ${copy('Preview detail solusi', 'Solution detail preview')}</div>
        <h1>${copy('Mengembangkan kemampuan yang dibutuhkan.', 'Build the capabilities that matter.')}</h1>
        <p>${copy('Petakan kesenjangan kemampuan, kembangkan pemimpin, dan ukur perubahan yang terlihat dalam cara tim bekerja.', 'Identify capability gaps, develop leaders, and measure changes in how teams work.')}</p>
        <div class="hero-actions">
          <a class="cta cta-primary" href="#videos">${copy('Jelajahi video', 'Explore the videos')}</a>
          <a class="cta cta-secondary" href="${inquiry}">${copy('Diskusikan kebutuhan Anda', 'Discuss your needs')}</a>
        </div>
      </div>
    </section>
    <nav class="grow-contents" aria-label="${copy('Isi halaman', 'On this page')}">
      <div class="shell">
        <a href="#videos">${copy('Video', 'Videos')}</a>
        <a href="#approach">${copy('Pendekatan', 'Approach')}</a>
        <a href="#case-studies">${copy('Studi kasus', 'Case studies')}</a>
        <a href="#resources">${copy('Materi pendukung', 'Resources')}</a>
      </div>
    </nav>
    <section class="section-pad grow-videos" id="videos" aria-labelledby="videos-title">
      <div class="shell">
        <div class="split-heading">
          <div><div class="eyebrow eyebrow-red">${copy('Seri video Grow', 'Grow video series')}</div><h2 id="videos-title">${copy('Dari pemetaan hingga perubahan kinerja.', 'From assessment to performance.')}</h2></div>
          <p>${copy('Tiga topik yang akan dibahas oleh Director dan Product Owner. Pemutar berisi klip ilustrasi singkat tanpa suara untuk preview.', 'Three topics for Directors and Product Owners. The player contains short, silent demonstration clips for this preview.')}</p>
        </div>
        <div class="grow-video-layout">
          <div class="grow-feature">
            <iframe class="grow-video-frame" title="${copy('Pemutar video Grow', 'Grow video player')}" allow="fullscreen" allowfullscreen></iframe>
            <div class="grow-video-caption" aria-live="polite">
              <p class="grow-video-role"></p>
              <h3 class="grow-video-title"></h3>
              <p class="grow-video-summary"></p>
            </div>
          </div>
          <div class="grow-episodes" role="group" aria-label="${copy('Pilih video seri Grow', 'Choose a video in the Grow series')}">
            ${episodes.map((episode, index) => `
              <button type="button" aria-pressed="${index === 0}">
                <span class="grow-episode-number" aria-hidden="true">0${index + 1}</span>
                <span><strong>${episode.title}</strong><small>${episode.role}</small></span>
                <span class="grow-episode-play" aria-hidden="true">▶</span>
              </button>`).join('')}
          </div>
        </div>
      </div>
    </section>
    <section class="section-pad section-warm" id="approach">
      <div class="shell">
        <div class="split-heading">
          <div><div class="eyebrow eyebrow-red">${copy('Pendekatan', 'Approach')}</div><h2>${copy('Dari rencana pengembangan ke praktik kerja.', 'From development plans to everyday practice.')}</h2></div>
          <p>${copy('Pendekatan Grow cocok saat organisasi membutuhkan kemampuan baru atau ingin melihat hasil dari program pengembangan yang sudah berjalan.', 'Grow helps organizations build new capabilities or assess the results of existing development programs.')}</p>
        </div>
        <ol class="grow-steps">
          ${steps.map(([title, description]) => `<li><h3>${title}</h3><p>${description}</p></li>`).join('')}
        </ol>
      </div>
    </section>
    <section class="section-pad" id="case-studies">
      <div class="shell">
        <div class="split-heading">
          <div><div class="eyebrow eyebrow-red">${copy('Studi kasus', 'Case studies')}</div><h2>${copy('Melihat Grow dalam praktik.', 'See Grow in practice.')}</h2></div>
          <p>${copy('Lihat satu hasil kerja Dayalima dan satu skenario ilustrasi untuk menilai bagaimana studi kasus dapat disajikan.', 'Review one Dayalima engagement and one illustrative scenario to see how case studies could be presented.')}</p>
        </div>
        <div class="grow-cases">
          <article class="grow-case grow-case-featured">
            <div class="eyebrow">${copy('Hasil Dayalima · Jasa keuangan', 'Dayalima outcome · Financial services')}</div>
            <h3>${copy('Menyatukan sistem kinerja.', 'Unifying the performance system.')}</h3>
            <p>${copy('Perusahaan menerapkan sistem kinerja terpadu untuk lebih dari 4.000 karyawan. Produktivitas kembali ke tolok ukur industri.', 'The organization rolled out a unified performance system to more than 4,000 employees. Productivity returned to the industry benchmark.')}</p>
            <p class="grow-case-result"><strong>+40%</strong> ${copy('skor keterlibatan karyawan', 'employee engagement scores')}</p>
          </article>
          <article class="grow-case">
            <div class="eyebrow eyebrow-red">${copy('Skenario ilustrasi · Tim operasi', 'Illustrative scenario · Operations team')}</div>
            <h3>${copy('Menyiapkan supervisor baru.', 'Preparing new supervisors.')}</h3>
            <p>${copy('Sebuah tim ingin membantu supervisor baru memberi umpan balik dan menyelesaikan masalah operasional. Program dapat memadukan asesmen awal, latihan dari situasi kerja nyata, dan observasi oleh atasan.', 'An operations team wants new supervisors to give feedback and resolve problems more effectively. A program could combine a baseline assessment, practice drawn from real work, and manager observation.')}</p>
          </article>
        </div>
      </div>
    </section>
    <section class="section-pad section-warm" id="resources">
      <div class="shell">
        <div class="split-heading">
          <div><div class="eyebrow eyebrow-red">${copy('Materi pendukung', 'Resources')}</div><h2>${copy('Siapkan diskusi dengan tim Anda.', 'Prepare for a conversation with your team.')}</h2></div>
          <p>${copy('Gunakan checklist dan contoh indikator ini untuk memperjelas kebutuhan sebelum menentukan program.', 'Use these checklists and sample indicators to clarify your needs before choosing a program.')}</p>
        </div>
        <div class="grow-resources">
          ${materials.map(([title, items]) => `<details><summary>${title}</summary><ul>${items.map(item => `<li>${item}</li>`).join('')}</ul></details>`).join('')}
          <a class="grow-related" href="article${suffix}.html">${copy('Baca artikel 360 Degree Feedback', 'Read the 360 Degree Feedback article')} →</a>
        </div>
      </div>
    </section>
    <section class="conversion-callout cta-banner section-dark">
      <div class="shell conversion-callout-inner">
        <h2>${copy('Kemampuan apa yang perlu diperkuat di tim Anda?', 'What capabilities does your team need to strengthen?')}</h2>
        <div class="conversion-callout-action"><a class="cta cta-primary" href="${inquiry}">${copy('Diskusikan kebutuhan Anda', 'Discuss your needs')}</a></div>
      </div>
    </section>`;

  const frame = main.querySelector('iframe');
  const buttons = [...main.querySelectorAll('.grow-episodes button')];
  const role = main.querySelector('.grow-video-role');
  const title = main.querySelector('.grow-video-title');
  const summary = main.querySelector('.grow-video-summary');

  function selectEpisode(index) {
    const episode = episodes[index];
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
    role.textContent = episode.role;
    title.textContent = episode.title;
    summary.textContent = episode.summary;
    frame.title = episode.title;
    frame.srcdoc = `<!doctype html><html lang="${english ? 'en' : 'id'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>
      html, body { margin: 0; height: 100%; background: #34232a; }
      video { display: block; width: 100%; height: 100%; }
      </style><video controls playsinline preload="none" poster="assets/grow-preview/${episode.file}.jpg" src="assets/grow-preview/${episode.file}.mp4"></video></html>`;
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') !== 'true') selectEpisode(index);
  }));
  selectEpisode(0);
})();
