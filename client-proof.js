(() => {
  const english = document.documentElement.lang === 'en';
  const copy = (id, en) => english ? en : id;

  // Company Profile, 10 November 2026, page 10.
  const outcomes = [
    {
      sector: copy('BUMN nasional', 'National state-owned enterprise'),
      title: copy('Suksesi kepemimpinan', 'Leadership succession'),
      number: '82%',
      metric: copy('cakupan suksesi dalam 18 bulan', 'succession coverage within 18 months'),
      before: copy('Calon penerus baru teridentifikasi untuk kurang dari 30% posisi senior. Pergantian pemimpin menyebabkan kesenjangan produktivitas selama 3–6 bulan.', 'Successors had been identified for less than 30% of senior roles. Leadership changes caused productivity gaps lasting 3–6 months.'),
      after: copy('Cakupan suksesi mencapai 82% dalam 18 bulan. Transisi kepemimpinan berlangsung tanpa gangguan kinerja.', 'Succession coverage reached 82% within 18 months. Leadership transitions took place without performance disruption.')
    },
    {
      sector: copy('Jasa keuangan', 'Financial services'),
      title: copy('Budaya kinerja', 'Performance culture'),
      number: '+40%',
      metric: copy('kenaikan skor keterlibatan karyawan', 'increase in employee engagement scores'),
      before: copy('Sistem KPI terfragmentasi, keterlibatan manajemen menengah rendah, dan produktivitas 35% di bawah tolok ukur industri.', 'KPI systems were fragmented, middle management was disengaged, and productivity was 35% below the industry benchmark.'),
      after: copy('Sistem kinerja terpadu diterapkan untuk lebih dari 4.000 karyawan. Skor keterlibatan naik 40% dan produktivitas kembali ke tolok ukur industri.', 'A unified performance system reached more than 4,000 employees. Engagement scores rose 40% and productivity returned to the industry benchmark.')
    },
    {
      sector: copy('Konglomerat', 'Enterprise conglomerate'),
      title: copy('Diagnostik talenta', 'Talent diagnostics'),
      number: '−45%',
      metric: copy('biaya per rekrutmen', 'cost per hire'),
      before: copy('Ketidaksesuaian dalam perekrutan menyebabkan 60% karyawan pada posisi kritis keluar di tahun pertama, dengan biaya yang tinggi.', 'Hiring mismatches drove 60% first-year attrition in critical roles, with high costs for unsuccessful hires.'),
      after: copy('Setelah seleksi psikometrik diterapkan, retensi tahun pertama mencapai 88% dan biaya per rekrutmen turun 45%.', 'After psychometric selection was introduced, first-year retention reached 88% and cost per hire fell 45%.')
    }
  ];

  // Company Profile, 10 November 2026, page 13. English quotes follow the source.
  const testimonials = [
    {
      sector: copy('Perusahaan energi terbarukan', 'Renewable Energy Company'),
      quote: copy(
        'Kami berterima kasih kepada tim Dayalima atas dukungannya sepanjang program. Pendekatan mereka berperan penting dalam membantu kami mencapai target bisnis, sebagaimana terlihat dari peningkatan kinerja indikator Rencana Kerja Tahunan dibandingkan tahun sebelumnya.',
        'We would like to thank the Dayalima team for their support throughout the programme. Their approach has been instrumental in helping us achieve our business targets, as reflected in the improved performance of our Annual Work Plan indicators compared to the previous year.'
      )
    },
    {
      group: 'soe',
      sector: copy('Badan Usaha Milik Negara', 'State-Owned Enterprise'),
      quote: copy(
        'Dayalima Recruitment telah menjadi mitra tepercaya dalam membantu kami mendapatkan talenta yang tepat. Berkat metode asesmen yang terukur, pemahaman mendalam tentang kebutuhan organisasi kami, dan dukungan teknologi yang optimal, setiap proses rekrutmen berjalan efektif dan efisien.',
        'Dayalima Recruitment has become a trusted partner in helping us secure the right talent. Thanks to its measurable assessment methods, a thorough understanding of our organisation’s needs, and optimal technological support, every recruitment process runs effectively and efficiently.'
      )
    },
    {
      group: 'pvt',
      sector: copy('Perusahaan energi swasta', 'Private Energy Company'),
      quote: copy(
        'Daya Dimensi Indonesia telah menjadi mitra strategis yang membantu kami membangun budaya berkinerja tinggi dan memperkuat fondasi organisasi. Melalui pendekatan yang terstruktur, kolaboratif, dan berpusat pada manusia, tim Daya Dimensi mampu mendorong perubahan yang berdampak nyata serta melibatkan seluruh pemangku kepentingan dalam proses transformasi.',
        'Daya Dimensi Indonesia has successfully become a strategic partner that has helped us build a high-performance culture and strengthen our organisational foundations. Through a structured, collaborative and people-centred approach, the Daya Dimensi team has been able to drive change that makes a real difference and engage all stakeholders in the transformation process.'
      )
    },
    {
      group: 'soe',
      sector: copy('BUMN multisektor', 'Multisector State-Owned Enterprise'),
      quote: copy(
        'Terima kasih kepada seluruh tim penyelenggara atas program pelatihan yang sangat bermanfaat dan berkesan. Materi yang disampaikan relevan, praktis, dan mudah diterapkan dalam pekerjaan sehari-hari. Seluruh program berjalan lancar, didukung fasilitator yang kompeten, panitia yang responsif, dan lingkungan belajar yang nyaman.',
        'Thank you to the entire organising team for a highly beneficial and memorable training programme. The material presented was relevant, practical and easy to apply in our day-to-day work. The entire programme ran very smoothly, supported by competent facilitators, a responsive organising committee and a comfortable learning environment.'
      )
    }
  ];

  const proofSection = `
    <section class="client-proof" id="proof-of-impact" aria-labelledby="proof-of-impact-title">
      <div class="client-proof-inner">
        <div class="client-proof-heading">
          <p>Proof of Impact</p>
          <h2 id="proof-of-impact-title">${copy('Hasil kerja bersama klien', 'Results from our client work')}</h2>
        </div>
        <div class="client-proof-outcomes">
          ${outcomes.map(({sector,title,number,metric,before,after}) => `
            <article class="client-proof-card">
              <p class="client-proof-sector">${sector}</p>
              <h3>${title}</h3>
              <p class="client-proof-metric"><strong>${number}</strong><span>${metric}</span></p>
              <dl>
                <dt>${copy('Sebelum', 'Before')}</dt><dd>${before}</dd>
                <dt>${copy('Sesudah', 'After')}</dt><dd>${after}</dd>
              </dl>
            </article>`).join('')}
        </div>
      </div>
    </section>`;

  const sectors = [
    ['gov', copy('Pemerintah', 'Government')],
    ['soe', copy('BUMN', 'State-owned enterprises')],
    ['pvt', copy('Perusahaan swasta', 'Private enterprises')],
  ];
  const quote = ({quote: text, sector}) => `<figure class="client-proof-card"><blockquote><p>${text}</p></blockquote><figcaption>${sector}</figcaption></figure>`;
  const renderTestimony = isHome => `
    <section class="client-proof client-proof-testimonials${isHome ? ' home-testimonials' : ''}" id="testimony" aria-labelledby="testimony-title">
      <div class="client-proof-inner">
        <div class="client-proof-heading">
          <p>${copy('Testimoni', 'Testimony')}</p>
          <h2 id="testimony-title">${copy('Pengalaman klien bekerja dengan Dayalima', 'What clients say about working with Dayalima')}</h2>
        </div>
        ${isHome ? `<div class="home-testimony-layout">
          <div class="home-testimony-options" role="tablist" aria-label="${copy('Sektor klien', 'Client sector')}">
            ${sectors.map(([key, label]) => `<button type="button" id="testimony-tab-${key}" role="tab" aria-selected="false" aria-controls="testimony-panel-${key}" tabindex="-1">${label}</button>`).join('')}
          </div>
          ${sectors.map(([key]) => `<div id="testimony-panel-${key}" role="tabpanel" aria-labelledby="testimony-tab-${key}" tabindex="0" hidden></div>`).join('')}
          <div class="testimony-pagination" role="group" aria-label="${copy('Navigasi testimoni', 'Testimonial navigation')}" hidden>
            <button type="button" data-testimony-step="-1" aria-label="${copy('Testimoni sebelumnya','Previous testimonial')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button>
            <span class="testimony-pagination-status" aria-live="polite"></span>
            <button type="button" data-testimony-step="1" aria-label="${copy('Testimoni berikutnya','Next testimonial')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button>
          </div>
          <details class="additional-testimony"><summary>${copy('Testimoni lain','Another client testimonial')}</summary>${testimonials.filter(item => !item.group).map(quote).join('')}</details>
        </div>` : `<div class="client-proof-quotes">${testimonials.map(quote).join('')}</div>`}
      </div>
    </section>`;

  document.querySelectorAll('[data-client-proof]').forEach(mount => {
    const impact = mount.dataset.clientProof === 'impact';
    const isHome = !impact && mount.closest('main#top');
    mount.innerHTML = impact ? proofSection : renderTestimony(isHome);
    if (!isHome) return;

    const tabs = [...mount.querySelectorAll('[role="tab"]')];
    const panels = [...mount.querySelectorAll('[role="tabpanel"]')];
    const pagination = mount.querySelector('.testimony-pagination');
    const arrows = [...pagination.querySelectorAll('button')];
    let active = 1;
    let page = 0;

    const render = () => {
      panels[active].querySelector('video')?.pause();
      const items = testimonials.filter(item => item.group === sectors[active][0]);
      const item = items[page];
      panels[active].innerHTML = item ? `<div class="home-testimony-stage">
        <div class="home-testimony-media">${item.video ? `<video src="${item.video}" controls playsinline preload="none" aria-label="${item.sector}"></video>` :
          `<p>${copy('Video testimoni akan ditambahkan', 'Client testimonial video coming soon')}</p>`}</div>
        ${quote(item)}
      </div>` : `<p class="testimony-empty">${copy('Belum ada testimoni pemerintah yang dipublikasikan.','No government testimonials have been published yet.')}</p>`;
      pagination.hidden = items.length < 2;
      pagination.querySelector('span').textContent = `${page + 1} / ${items.length}`;
      arrows[0].disabled = page === 0;
      arrows[1].disabled = page >= items.length - 1;
    };
    const select = index => {
      panels[active].querySelector('video')?.pause();
      active = index;
      page = 0;
      tabs.forEach((tab, i) => {
        tab.tabIndex = i === active ? 0 : -1;
        tab.setAttribute('aria-selected', String(i === active));
        panels[i].hidden = i !== active;
      });
      render();
    };
    arrows.forEach(button => button.addEventListener('click', () => {
      page += Number(button.dataset.testimonyStep);
      render();
      if (button.disabled) arrows.find(arrow => !arrow.disabled)?.focus({ preventScroll: true });
    }));
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', event => {
        const keyTargets = { ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
        const destination = keyTargets[event.key];
        if (!Number.isInteger(destination)) return;
        event.preventDefault();
        select(destination);
        tabs[destination].focus();
      });
    });
    select(active);
  });
})();
