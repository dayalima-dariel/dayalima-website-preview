(() => {
  const english = document.documentElement.lang === 'en';
  const copy = (id, en) => english ? en : id;
  // Category assignments reflect the published Daya Dimensi Indonesia client directory.
  const logos = [
    ["gov","Untitled-1.webp",""],
    ["gov","Untitled-2.webp","Kementerian Pekerjaan Umum"],
    ["gov","Untitled-3.webp","Kementerian Pertahanan"],
    ["gov","Untitled-4.webp",""],
    ["gov","Untitled-5.webp","Kominfo"],
    ["gov","Untitled-6.webp","Kementerian Keuangan"],
    ["gov","Untitled-7.webp","Kementerian BUMN"],
    ["gov","Untitled-8.webp","Komisi Pemberantasan Korupsi"],
    ["gov","Untitled-9.webp","Otoritas Jasa Keuangan"],
    ["gov","Untitled-10.webp",""],
    ["gov","Untitled-11.webp","Institut Teknologi Bandung"],
    ["gov","Untitled-12.webp","Universitas Indonesia"],
    ["gov","Untitled-13.webp","IPB University"],
    ["gov","Untitled-14.webp","Universitas Hasanuddin"],
    ["gov","Untitled-15.webp","Lembaga Penjamin Simpanan"],
    ["soe","Untitled-a1.webp","Angkasa Pura II"],
    ["gov","Untitled-a2.webp","Direktorat Jenderal Pajak"],
    ["soe","Untitled-a3.webp","Jasa Marga"],
    ["soe","Untitled-a4.webp","Perumnas"],
    ["soe","Untitled-a5.webp","Rajawali Nusantara Indonesia"],
    ["soe","Untitled-a6.webp","PLN"],
    ["soe","Untitled-a7.webp","MIND ID"],
    ["soe","Untitled-a8.webp","Pertamina"],
    ["soe","Untitled-a9.webp","Semen Indonesia"],
    ["soe","Untitled-a10.webp","Pupuk Indonesia"],
    ["soe","Untitled-a11.webp","Hutama Karya"],
    ["soe","Untitled-a12.webp","Kimia Farma"],
    ["soe","Untitled-a13.webp","Bahana"],
    ["soe","Untitled-a14.webp","Bio Farma"],
    ["soe","Untitled-a15.webp","Bank Mandiri"],
    ["soe","Untitled-a16.webp","Bank BRI"],
    ["soe","Untitled-a17.webp","Bank BNI"],
    ["soe","Untitled-a18.webp","Bank BTN"],
    ["soe","Untitled-a19.webp","Pegadaian"],
    ["soe","Untitled-a20.webp","Telkom Indonesia"],
    ["pvt","Untitled-b1.webp","Toyota"],
    ["pvt","Untitled-b2.webp","Bank Central Asia"],
    ["pvt","Untitled-b3.webp","Kapal Api"],
    ["pvt","Untitled-b4.webp","Kompas Gramedia"],
    ["pvt","Untitled-b5.webp","Samudera Indonesia"],
    ["pvt","Untitled-b6.webp","Tempo"],
    ["pvt","Untitled-b7.webp","XL Axiata"],
    ["pvt","Untitled-b8.webp","Blibli"],
    ["pvt","Untitled-b9.webp","ParagonCorp"],
    ["pvt","Untitled-b10.webp","Kalbe"],
    ["pvt","Untitled-b11.webp","Gunung Sewu"],
    ["pvt","Untitled-b12.webp","INPEX"],
    ["pvt","Untitled-b13.webp","Djarum"],
    ["pvt","Untitled-b14.webp","MPM"],
    ["pvt","Untitled-b15.webp","MedcoEnergi"],
    ["pvt","Untitled-b16.webp","DSN Group"],
    ["pvt","Untitled-b17.webp","AKR"],
    ["pvt","Untitled-b18.webp","PermataBank"],
    ["pvt","Untitled-b19.webp","Suzuki"],
    ["pvt","Untitled-b20.webp","Yamaha"],
    ["pvt","Untitled-b21.webp","Astra"],
  ];
  const sectors = [
    ['all', copy('Semua', 'All')],
    ['gov', copy('Pemerintah', 'Government')],
    ['soe', copy('BUMN', 'State-owned enterprises')],
    ['pvt', copy('Perusahaan swasta', 'Private enterprises')],
  ];
  document.querySelectorAll('[data-client-logos]').forEach(mount => {
    mount.innerHTML = `<div class="client-sector-filters" role="group" aria-label="${copy('Filter sektor klien', 'Filter client sectors')}">
      ${sectors.map(([id, label]) => `<button type="button" data-sector="${id}" aria-pressed="${id === 'all'}">${label}</button>`).join('')}
    </div><ul class="client-sector-logos" aria-label="${copy('Logo klien Daya Dimensi Indonesia', 'Daya Dimensi Indonesia client logos')}" aria-live="polite"></ul>`;
    const controls = [...mount.querySelectorAll('[data-sector]')];
    const grid = mount.querySelector('.client-sector-logos');
    const render = key => {
      grid.innerHTML = logos.filter(([sector]) => key === 'all' || key === sector).map(([, filename, name]) =>
        `<li><img src="assets/client-logos/ddi/${filename}" alt="${name || copy('Logo klien Daya Dimensi Indonesia', 'Daya Dimensi Indonesia client logo')}" loading="lazy" decoding="async"></li>`).join('');
      controls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.sector === key)));
    };
    controls.forEach(button => button.addEventListener('click', () => render(button.dataset.sector)));
    render('all');
  });
})();
