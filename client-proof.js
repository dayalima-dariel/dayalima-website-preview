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
      sector: copy('Badan Usaha Milik Negara', 'State-Owned Enterprise'),
      quote: copy(
        'Dayalima Recruitment telah menjadi mitra tepercaya dalam membantu kami mendapatkan talenta yang tepat. Berkat metode asesmen yang terukur, pemahaman mendalam tentang kebutuhan organisasi kami, dan dukungan teknologi yang optimal, setiap proses rekrutmen berjalan efektif dan efisien.',
        'Dayalima Recruitment has become a trusted partner in helping us secure the right talent. Thanks to its measurable assessment methods, a thorough understanding of our organisation’s needs, and optimal technological support, every recruitment process runs effectively and efficiently.'
      )
    },
    {
      sector: copy('Perusahaan energi swasta', 'Private Energy Company'),
      quote: copy(
        'Daya Dimensi Indonesia telah menjadi mitra strategis yang membantu kami membangun budaya berkinerja tinggi dan memperkuat fondasi organisasi. Melalui pendekatan yang terstruktur, kolaboratif, dan berpusat pada manusia, tim Daya Dimensi mampu mendorong perubahan yang berdampak nyata serta melibatkan seluruh pemangku kepentingan dalam proses transformasi.',
        'Daya Dimensi Indonesia has successfully become a strategic partner that has helped us build a high-performance culture and strengthen our organisational foundations. Through a structured, collaborative and people-centred approach, the Daya Dimensi team has been able to drive change that makes a real difference and engage all stakeholders in the transformation process.'
      )
    },
    {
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

  const renderTestimony = (isHome) => `
    <section class="client-proof client-proof-testimonials${isHome ? ' home-testimonials' : ''}" id="testimony" aria-labelledby="testimony-title">
      <div class="client-proof-inner">
        <div class="client-proof-heading">
          <p>${copy('Testimoni', 'Testimony')}</p>
          <h2 id="testimony-title">${copy('Pengalaman klien bekerja dengan Dayalima', 'What clients say about working with Dayalima')}</h2>
        </div>
        <div class="${isHome ? 'home-testimony-layout' : 'client-proof-quotes'}">
          ${isHome ? `
          <div class="home-testimony-options" role="tablist" aria-label="${copy('Pilih testimoni klien', 'Choose a client testimonial')}">
            ${testimonials.map(({sector}, index) => `
              <button type="button" role="tab" id="testimony-tab-${index}" aria-selected="${index === 0}" aria-controls="testimony-panel-${index}" tabindex="${index === 0 ? 0 : -1}">${sector}</button>`).join('')}
          </div>` : ''}
          ${testimonials.map(({sector,quote,video}, index) => {
            const quotation = `<figure class="client-proof-card">
              <blockquote><p>${quote}</p></blockquote>
              <figcaption>${sector}</figcaption>
            </figure>`;
            return isHome ? `
              <div class="home-testimony-stage" id="testimony-panel-${index}" role="tabpanel" aria-labelledby="testimony-tab-${index}" tabindex="0"${index > 0 ? ' hidden' : ''}>
                <div class="home-testimony-media">
                  ${video ? `<video src="${video}" controls playsinline preload="none" aria-label="${sector}"></video>` :
                    `<p>${copy('Video testimoni akan ditambahkan', 'Client testimonial video coming soon')}</p>`}
                </div>
                ${quotation}
              </div>` : quotation;
          }).join('')}
        </div>
      </div>
    </section>`;

  document.querySelectorAll('[data-client-proof]').forEach(mount => {
    const isImpact = mount.dataset.clientProof === 'impact';
    const isHome = !isImpact && mount.closest('main#top');
    mount.innerHTML = isImpact ? proofSection : renderTestimony(isHome);

    if (isHome) {
      const options = [...mount.querySelectorAll('.home-testimony-options button')];
      const panels = [...mount.querySelectorAll('.home-testimony-stage')];
      const selectTestimony = index => {
        options.forEach((option, position) => {
          const active = position === index;
          option.setAttribute('aria-selected', String(active));
          option.tabIndex = active ? 0 : -1;
          if (!active && !panels[position].hidden) panels[position].querySelector('video')?.pause();
          panels[position].hidden = !active;
        });
      };
      options.forEach((button, index) => {
        button.addEventListener('click', () => selectTestimony(index));
        button.addEventListener('keydown', event => {
          const destinations = {
            ArrowLeft: (index + options.length - 1) % options.length,
            ArrowRight: (index + 1) % options.length,
            Home: 0,
            End: options.length - 1
          };
          const destination = destinations[event.key];
          if (!Number.isInteger(destination)) return;
          event.preventDefault();
          selectTestimony(destination);
          options[destination].focus();
        });
      });
    }
  });
})();
