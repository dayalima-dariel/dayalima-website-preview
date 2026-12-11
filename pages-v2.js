(()=>{
  const lang=document.documentElement.lang==='en'?'en':'id';
  const key=document.body.dataset.page||'about';
  const ID={home:'index.html',about:'about.html',solutions:'solutions.html',business:'business.html',alliance:'aliansi5.html',impact:'social-impact.html',career:'career.html',job:'job.html',article:'article.html',stories:'articles.html',contact:'contact.html',inquiry:'inquiry.html'};
  const EN={home:'en.html',about:'about-en.html',solutions:'solutions-en.html',business:'business-en.html',alliance:'aliansi5-en.html',impact:'social-impact-en.html',career:'career-en.html',job:'job-en.html',article:'article-en.html',stories:'articles-en.html',contact:'contact-en.html',inquiry:'inquiry-en.html'};
  const route=lang==='id'?ID:EN;
  const labels={id:{nav:['Solusi','Bisnis','Strategic Alliance','Social Impact','Perspectives','Kontak'],explore:'Jelajahi',contact:'Hubungi kami',cta:'Mari berdiskusi',read:'Baca selengkapnya',home:'Beranda',more:'Selengkapnya',tag:'A People Strategist Group'},en:{nav:['Solutions','Businesses','Strategic Alliance','Social Impact','Perspectives','Contact'],explore:'Explore',contact:'Contact us',cta:'Start a conversation',read:'Read more',home:'Home',more:'Explore more',tag:'A People Strategist Group'}}[lang];
  const A={
    about:{id:{k:'Tentang Dayalima',h:'Strategi SDM yang mendukung tujuan bisnis.',d:'Kami membantu organisasi membangun kemampuan, menyiapkan leaders, dan mengubah strategi menjadi kinerja—dengan people sebagai pusatnya.'},en:{k:'About Dayalima',h:'People strategy that moves with business.',d:'We help organizations build capability, prepare leaders, and turn strategy into performance—with people at the center.'}},
    solutions:{id:{k:'Solusi kami',h:'Hire. Grow. Elevate.',d:'Temukan talenta yang tepat, tingkatkan kinerja, dan siapkan pemimpin berikutnya.'},en:{k:'Our solutions',h:'Hire. Grow. Elevate.',d:'One people journey, from finding talent to strengthening performance and preparing the next generation of leaders.'}},
    business:{id:{k:'Dayalima Group',h:'Keahlian yang saling melengkapi.',d:'Kenali tim Dayalima, inisiatif global workforce, dan platform karier Klob.'},en:{k:'Dayalima Group',h:'Expertise that works together.',d:'Meet Dayalima’s teams, its global workforce initiative, and the Klob career platform.'}},
    alliance:{id:{k:'Strategic Alliance',h:'Keahlian yang tepat untuk menjalankan strategi Anda.',d:'Dayalima berkolaborasi dengan MakkiMakki, Skha, Aroai, dan Aquila Labs untuk membantu klien mewujudkan strategi mereka. Setiap mitra membawa keahlian di bidangnya: brand, bisnis, keuangan, people, atau digital.'},en:{k:'Strategic Alliance',h:'The right expertise to put your strategy into action.',d:'Dayalima works with MakkiMakki, Skha, Aroai, and Aquila Labs to help clients put strategy into practice. Each partner brings a distinct capability across brand, business, finance, people, and digital.'}},
    impact:{id:{k:'Social Impact',h:'Membuka ruang agar lebih banyak orang bisa berkembang.',d:'Dayalima bekerja bersama komunitas untuk memperluas akses pendidikan dan membuka kesempatan yang lebih setara.'},en:{k:'Social Impact',h:'Making room for more people to grow.',d:'Dayalima works with communities to widen access to education and create more equal opportunities.'}},
    career:{id:{k:'Karier',h:'Kerja yang memberi ruang untuk membuat dampak.',d:'Bergabunglah dengan orang-orang yang ingin mengembangkan leaders dan membantu organisasi bertumbuh.'},en:{k:'Careers',h:'Work that makes room for meaningful impact.',d:'Join people who want to develop leaders and help organizations grow.'}},
    stories:{id:{k:'Perspectives',h:'Wawasan tentang kepemimpinan, talenta, dan dunia kerja.',d:'Baca artikel, berita, dan pandangan pemimpin Dayalima tentang dunia kerja.'},en:{k:'Perspectives',h:'Insights on leadership, talent, and work.',d:'Explore Dayalima’s thinking on leadership, employee experience, talent, and the future of the workforce.'}},
    contact:{id:{k:'Kontak',h:'Mari mulai dari percakapan.',d:'Ceritakan tantangan organisasi yang sedang Anda hadapi. Kami bantu menghubungkan Anda dengan keahlian yang relevan.'},en:{k:'Contact',h:'Let’s start with a conversation.',d:'Tell us about the organizational challenge you are working through. We can connect you with relevant expertise.'}}
  };
  const c=A[key]||A.about;
  const copy=(id,en)=>lang==='id'?id:en;
  const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const link=(k,text,cls='btn')=>`<a class="${cls}" href="${route[k]}">${text}</a>`;
  const heroActions = {
    about: ['#leadership', copy('Kenali kepemimpinan kami','Meet our leadership team')],
    solutions: [route.inquiry, copy('Diskusikan kebutuhan Anda','Discuss your needs')],
    business: ['#business-units', copy('Lihat unit bisnis','Explore our businesses')],
    alliance: ['#alliance-partners', copy('Kenali para mitra','Meet the partners')],
    impact: ['#impact-programs', copy('Lihat program Social Impact','Explore social impact programs')],
    career: ['#lowongan', copy('Lihat posisi','Explore roles')],
    stories: ['#article-list', copy('Jelajahi artikel','Explore articles')],
    contact: ['#contact-form', copy('Tulis pesan','Write a message')],
  };
  const [heroUrl, heroLabel] = heroActions[key] || heroActions.about;
  const secondaryHeroAction = {
    business: link('alliance', copy('Kenali Strategic Alliance', 'Explore Strategic Alliance'), 'cta cta-secondary'),
    stories: `<a class="cta cta-secondary" href="#video-library">${copy('Lihat kumpulan video', 'Explore the video library')}</a>`
  };
  const hero=`<section class="inner-hero inner-hero-${key}"><div class="shell hero-inner"><div class="eyebrow">${esc(c[lang].k)} <span>·</span> ${labels.tag}</div><h1>${esc(c[lang].h)}</h1><p>${esc(c[lang].d)}</p><div class="hero-actions"><a class="cta cta-primary" href="${heroUrl}"${key === 'solutions' ? ' data-inquiry-cta' : ''}>${heroLabel}</a>${secondaryHeroAction[key] || ''}</div></div></section>`;
  const renderCallout = (title, action, description = '') => `<section class="conversion-callout cta-banner section-dark"><div class="shell conversion-callout-inner"><h2>${title}</h2>${description ? `<p class="conversion-callout-description">${description}</p>` : ''}<div class="conversion-callout-action">${action}</div></div></section>`;
  const previews = window.dayalimaPreviews?.({lang, copy, route, esc, hero, renderCallout});
  const figures = [
    ['27+', copy('tahun di Indonesia', 'years in Indonesia')],
    ['1K+', copy('organisasi dilayani', 'organizations served')],
    ['150K+', copy('pemimpin yang dikembangkan', 'leaders developed')],
    ['300+', copy('pakar industri', 'industry experts')],
  ];
  const stats = `<section class="about-metrics proof-strip"><div class="shell ribbon-metrics">
    ${figures.map(([figure, label]) => `<div class="ribbon-metric"><strong>${figure}</strong><span>${label}</span></div>`).join('')}
  </div></section>`;
  const businessAssets=['assets/business-logos/Logo-Daya-Dimensi.png','assets/business-logos/logo-dayainara.png','assets/business-logos/DayaLima-Recruitment-2-1.png','assets/business-logos/logo-daya-mahir-insani.png','assets/business-logos/daya-talenta.png','assets/business-logos/logo-klob-text-og.png','assets/home-programs/perantau-global.svg'];
  const businessUrls=["https://dayadimensi.id/","https://dayainara.id/","https://dayalimarecruitment.com/",null,"https://dayatalentaglobal.id/","https://www.klob.id/","https://www.perantauglobal.com/"];
  const businessData=[
    ['Daya Dimensi Indonesia','Assessment · Leadership','Mitra bagi lebih dari 1.350 perusahaan, dengan layanan assessment center, selection, learning, serta transformasi individu dan organisasi.','A partner to more than 1,350 companies, offering assessment centers, selection, learning, and individual and organizational transformation.'],
    ['Dayainara','Business transformation','Mendampingi organisasi beradaptasi, memaksimalkan potensi people, dan menjalankan business transformation.','Supports organizations as they adapt, unlock people potential, and put business transformation into practice.'],
    ['Dayalima Recruitment','Recruitment · Talent','Membantu perusahaan menemukan talent yang tepat lewat talent acquisition dan Klob, job marketplace dengan lebih dari satu juta pengguna.','Helps companies find the right talent through recruitment services and Klob, a job marketplace with more than one million users.'],
    ['Daya Mahir Insani','Vocational · Learning','Menjembatani dunia pendidikan dan industri. Kurikulum yang relevan dan bimbingan praktisi membantu lulusan vokasi lebih siap bekerja.','Connects education with industry. Industry-relevant curricula and expert guidance help vocational graduates prepare for work.'],
    ['Daya Talenta Global','Global workforce','Inisiatif Dayalima Recruitment yang bekerja sama dengan organisasi di luar negeri untuk membuka peluang kerja global bagi talenta Indonesia, dari sourcing hingga onboarding.','A Dayalima Recruitment initiative working with overseas organizations to connect Indonesian talent with global opportunities, from sourcing through onboarding.'],
    ['Klob','Career platform','Menghubungkan talent dengan kesempatan kerja dan mendukung recruitment ecosystem yang lebih terbuka.','Connects talent with work opportunities and supports a more open recruitment ecosystem.'],
    ['Perantau Global','International career services','Layanan PT Daya Talenta Global yang membuka akses ke lowongan terverifikasi di luar negeri dan mendampingi pelamar melalui proses rekrutmen.','A PT Daya Talenta Global service that connects Indonesian workers with verified overseas vacancies and guides applicants through recruitment.']
  ];
  const renderBusinessRow = (b,i)=>`<article class="business-row" id="${b[0].toLowerCase().replaceAll(' ','-')}"><div class="business-logo-box"><img src="${businessAssets[i]}" alt="${esc(b[0])} logo" loading="lazy"></div><div class="business-row-copy"><span>${esc(b[1])}</span><h3>${esc(b[0])}</h3><p>${esc(lang==='id'?b[2]:b[3])}</p></div>${businessUrls[i]?`<a class="cta cta-primary" href="${businessUrls[i]}" target="_blank" rel="noopener">${copy('Kunjungi website','Visit website')}</a>`:link('contact',copy('Hubungi tim','Contact the team'),'cta cta-primary')}</article>`;
  const businessPage=()=>`<main>${hero}<section class="section-pad business-intro"><div class="shell business-intro-lead"><div><div class="eyebrow eyebrow-red">${copy('Bisnis kami','Our businesses')}</div><h2>${copy('Temukan tim Dayalima sesuai kebutuhan Anda.','Find the right Dayalima team for your needs.')}</h2></div><div class="business-intro-copy"><p>${copy('Daya Dimensi Indonesia membantu organisasi menilai potensi dan mengembangkan pemimpin. Dayainara mendampingi tim menjalankan perubahan bisnis, sedangkan Dayalima Recruitment membantu perusahaan menjangkau dan menyeleksi kandidat.','Daya Dimensi Indonesia helps organizations assess potential and develop leaders. Dayainara helps teams put business change into practice, and Dayalima Recruitment helps employers reach and select candidates.')}</p><p>${copy('Daya Mahir Insani menghubungkan pendidikan vokasi dengan kebutuhan industri. Daya Talenta Global mendampingi penempatan talenta Indonesia di luar negeri, dari pencarian kandidat hingga onboarding.','Daya Mahir Insani connects vocational education with industry needs. Daya Talenta Global supports overseas placements for Indonesian talent, from sourcing through onboarding.')}</p></div></div><div class="shell business-directory" id="business-units">${businessData.slice(0,5).map(renderBusinessRow).join('')}</div></section><section class="section-pad section-warm"><div class="shell ecosystem-callout"><div><div class="eyebrow eyebrow-red">${copy('Ekosistem Dayalima','The Dayalima ecosystem')}</div><h2>${copy('Satu group, banyak pintu masuk.','One group, many ways to start.')}</h2><p>${copy('Mulai dari satu kebutuhan, lalu temukan tim yang paling sesuai. Solusi dapat dirangkai lintas keahlian bila tantangannya membutuhkan.','Start with one need and meet the team best placed to help. Expertise can be brought together when the challenge calls for it.')}</p></div>${link('solutions',copy('Lihat solusi kami','Explore our solutions'),'cta cta-primary')}</div><div class="shell business-directory">${businessData.slice(5).map((business, index) => renderBusinessRow(business, index + 5)).join('')}</div></section>${renderCallout(copy('Ada tantangan people yang sedang Anda hadapi?','Working through a people challenge?'), `<a class="cta cta-primary" data-inquiry-cta href="${route.inquiry}">${copy('Diskusikan kebutuhan Anda','Discuss your needs')}</a>`)}</main>`;
  const leadershipProfiles=[
    {name:'Rozan Anwar',role:copy('Komisaris Utama', 'President Commissioner'),photo:'assets/revamp-content/Rozan-Anwar.webp',linkedin:'https://www.linkedin.com/search/results/people/?keywords=Dr.%20Rozan%20Anwar%20Dayalima',id:'Dr. Rozan Anwar ikut mendirikan Daya Dimensi Indonesia pada 1998. Sepanjang kariernya, ia mengembangkan pemimpin dan organisasi yang berpusat pada people, serta mendukung inisiatif Klob dan Dayainara.',en:'Dr. Rozan Anwar co-founded Daya Dimensi Indonesia in 1998. His work has focused on developing leaders and people-centered organizations, while supporting initiatives such as Klob and Dayainara.'},
    {name:'Endah Afiff',role:copy('Komisaris', 'Commissioner'),photo:'assets/revamp-content/Endah-Afiff.webp',linkedin:'https://id.linkedin.com/in/endah-afiff-ba1927193',id:'Endah ikut mendirikan Daya Dimensi Indonesia pada 1998. Dengan latar belakang accounting dan auditing, ia membawa perhatian pada detail dalam mengembangkan bisnis dan organisasi.',en:'Endah co-founded Daya Dimensi Indonesia in 1998. With a background in accounting and auditing, she brings a thoughtful eye for detail to business and organizational development.'},
    {name:'Meike Malaon',role:copy('Komisaris', 'Commissioner'),photo:'assets/revamp-content/Meike-Malaon.webp',linkedin:'https://id.linkedin.com/in/meike-malaon-320178194',id:'Meike ikut mendirikan Dayalima pada 1998 dan berfokus pada business development. Ia juga memimpin inisiatif Nenilai dan mendukung program leadership untuk berbagai institusi.',en:'Meike co-founded Dayalima in 1998 and has focused on business development. She also leads the Nenilai initiative and supports leadership programs for a range of institutions.'},
    {name:'Novi Laurina',role:copy('Komisaris', 'Commissioner'),photo:'assets/revamp-content/Novi-Laurina.webp',linkedin:'https://id.linkedin.com/in/novi-laurina-a3b43125',id:'Novi ikut mendirikan Daya Dimensi Indonesia dan berkontribusi pada pengembangan solusi assessment dan teknologi people, termasuk assessment online.',en:'Novi co-founded Daya Dimensi Indonesia and has contributed to assessment and people technology solutions, including online assessment tools.'},
    {name:'Vina G. Pendit',role:copy('Komisaris', 'Commissioner'),photo:'assets/revamp-content/Vina-G.-Pendit.webp',linkedin:'https://id.linkedin.com/in/vina-g-pendit-ba58a1b4',id:'Vina berpengalaman dalam assessment center dan selection solutions. Ia turut memperkuat praktik assessment di Indonesia melalui perannya di Indonesian AC Task Force dan PASSTI.',en:'Vina brings deep experience in assessment centers and selection solutions. She has also helped strengthen assessment practice in Indonesia through her work with the Indonesian AC Task Force and PASSTI.'},
    {name:'Yuri Yogaswara',role:copy('Direktur Utama', 'President Director'),photo:'assets/revamp-content/Yuri-Yogaswara.webp',linkedin:'https://id.linkedin.com/in/yuri-yogaswara-9b05827b',id:'Yuri memiliki pengalaman panjang di bidang people and organization development. Ia bekerja bersama pemimpin lintas industri dalam transformation, leadership pipeline, dan strategi organisasi.',en:'Yuri has extensive experience in people and organization development. He works with leaders across industries on transformation, leadership pipelines, and organizational strategy.'},
    {name:'Joshua Paundra',role:copy('Direktur', 'Director'),photo:'assets/revamp-content/Joshua-Paundra.webp',linkedin:'https://id.linkedin.com/in/joshuapaundra',id:'Joshua berpengalaman dalam pemasaran produk digital dan pengembangan bisnis di pasar regional. Ia meraih gelar doktor bidang manajemen dari Rotterdam School of Management, Erasmus University.',en:'Joshua has experience in digital product marketing and business growth across regional markets. He holds a PhD in management from Rotterdam School of Management, Erasmus University.'}
  ];
  const leadershipGroup = (title, type, members) => `<div class="leadership-group">
    <div class="leadership-group-heading"><h3>${title}</h3></div>
    <div class="leadership-grid ${type}">${members.map(i => {
      const person = leadershipProfiles[i];
      return `<button class="leader-card" type="button" aria-haspopup="dialog" data-profile="${i}">
        <div class="leader-photo"><img src="${person.photo}" alt="" loading="lazy"></div>
        <div class="leader-info"><h4>${esc(person.name)}</h4><p>${esc(person.role)}</p><span class="leader-bio-link">${copy('Profil singkat','Short bio')}</span></div>
      </button>`;
    }).join('')}</div>
  </div>`;
  const leadershipSection = () => {
    const commissioners = leadershipGroup(copy('Dewan Komisaris', 'Board of Commissioners'), 'commissioners', [0,1,2,3,4]);
    const directors = leadershipGroup(copy('Dewan Direksi', 'Board of Directors'), 'directors', [5,6]);
    return `<section class="section-pad leadership-section" id="leadership" aria-labelledby="leadership-title"><div class="shell">
      <h2 id="leadership-title">${copy('Kepemimpinan Dayalima','Dayalima leadership')}</h2>
      ${commissioners + directors}
      <div class="leadership-group solution-heads"><div class="leadership-group-heading"><h3>Solution Heads</h3></div>
        <article class="solution-head-profile"><div><h4>Lydia Septriani</h4><p>Solution Head · Daya Dimensi Indonesia</p></div><a href="https://dayadimensi.id/articles/mini-workshop-invisible-misalignment/">${copy('Lihat workshop Lydia','See Lydia’s workshop')}</a></article>
      </div>
    </div><dialog class="leader-dialog" id="leader-dialog" aria-labelledby="leader-dialog-name">
      <button class="leader-dialog-close" type="button" aria-label="${copy('Tutup profil','Close profile')}">×</button>
      <div class="leader-dialog-photo"><img id="leader-dialog-image" alt=""></div>
      <div class="leader-dialog-copy"><span class="eyebrow eyebrow-red" id="leader-dialog-role"></span><h3 id="leader-dialog-name"></h3><p id="leader-dialog-bio"></p><a class="cta cta-primary" id="leader-dialog-link" href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
    </dialog></section>`;
  };
  const collaborationReasons = [
    [
      "Solusi yang terintegrasi",
      "Solutions for a New Planet",
      "Kami menghubungkan strategi bisnis dan pengembangan talent dengan proses, sistem, dan teknologi yang mendukung pelaksanaannya.",
      "We connect business strategy and talent development with the processes, systems, and technology needed to put them into practice."
    ],
    [
      "Mitra pilihan",
      "Partner of Choice",
      "Kami merancang dukungan sesuai tantangan tiap organisasi, dengan pengalaman bekerja bersama klien dari berbagai industri.",
      "We tailor our support to each organization’s challenges, drawing on experience across industries."
    ],
    [
      "Mendampingi sejak 1998",
      "By Your Side",
      "Sejak 1998, kami mendampingi organisasi di Indonesia dalam mengembangkan pemimpin dan memperkuat kemampuan tim.",
      "Since 1998, we have worked alongside organizations in Indonesia to develop leaders and strengthen teams."
    ],
    [
      "Tumbuh bersama",
      "Grow Together",
      "Kami bekerja sama dengan praktisi dan penyedia solusi global untuk membawa pendekatan yang relevan bagi organisasi di Indonesia.",
      "We work with practitioners and solution providers around the world to bring relevant approaches to organizations in Indonesia."
    ],
    [
      "Didukung tim ahli",
      "In Good Hands",
      "Tim kami mencakup konsultan, fasilitator, asesor, rekruter, developer, dan analis yang bekerja dengan standar profesional internasional.",
      "Our team includes consultants, facilitators, assessors, recruiters, developers, and analysts who work to international professional standards."
    ],
    [
      "Berangkat dari konteks Indonesia",
      "Indonesian Context",
      "Pengalaman menjalankan assessment center serta program leadership dan workforce development membantu kami menerapkan metodologi global sesuai konteks kerja di Indonesia.",
      "Our experience with assessment centers, leadership programs, and workforce development helps us apply global methods to the Indonesian workplace."
    ]
  ];
  const collaborationSection = () => `<section class="section-pad collaboration-case" id="reasons-to-collaborate" aria-labelledby="collaboration-title"><div class="shell"><div class="collaboration-case-intro"><h2 id="collaboration-title">${copy('Alasan bekerja sama dengan Dayalima','Reasons to Collaborate')}</h2><p>${copy('Keahlian global, diterapkan sesuai konteks organisasi di Indonesia.','Global expertise applied to the realities of organizations in Indonesia.')}</p></div><div class="collaboration-reasons">${collaborationReasons.map(([idTitle,enTitle,idBody,enBody]) => `<article><div><h3>${copy(idTitle,enTitle)}</h3><p>${copy(idBody,enBody)}</p></div></article>`).join('')}</div></div></section>`;
  const milestones = [
  [
    "1998",
    "DDI hadir di Indonesia",
    "DDI begins in Indonesia",
    "Daya Dimensi menjadi perwakilan resmi DDI dan memperkenalkan pendekatan pengembangan SDM berstandar global.",
    "Daya Dimensi became DDI’s official representative and introduced global standards for people development."
  ],
  [
    "2003",
    "Standar assessment diperkuat",
    "Assessment standards strengthened",
    "Dayalima ikut mengembangkan standar assessment center di Indonesia melalui PASSTI.",
    "Dayalima helped strengthen assessment center standards in Indonesia through PASSTI."
  ],
  [
    "2012",
    "Dayalima Group terbentuk",
    "Dayalima Group is established",
    "Dayalima menyatukan keahlian di bidang rekrutmen, teknologi HR, dan transformasi organisasi.",
    "Dayalima brought together expertise in recruitment, HR technology, and organizational transformation."
  ],
  [
    "2018",
    "Klob dan Klobility diluncurkan",
    "Klob and Klobility launch",
    "Klob membuka akses karier bagi generasi muda. Klobility memperluas kesempatan bagi penyandang disabilitas.",
    "Klob expanded career access for young people. Klobility widened opportunities for people with disabilities."
  ],
  [
    "2023",
    "Kemitraan regional berkembang",
    "Regional partnerships expand",
    "Pada ulang tahun ke-25, Dayalima meraih sertifikasi Great Place to Work® dan memperluas kemitraan ke ASEAN, Australia, dan Selandia Baru.",
    "In its 25th year, Dayalima earned Great Place to Work® certification and expanded partnerships across ASEAN, Australia, and New Zealand."
  ],
  [
    "2026",
    "PortrAI diperkenalkan",
    "PortrAI is introduced",
    "Dayalima memperkenalkan platform assessment berbasis AI untuk membantu organisasi mengambil keputusan tentang talenta.",
    "Dayalima introduced an AI-enabled assessment platform to support talent decisions."
  ]
];
  const journeyVisuals = [
  "<div class=\"journey-visual journey-visual--brand\" aria-hidden=\"true\"><img src=\"assets/business-logos/Logo-Daya-Dimensi.png\" alt=\"\" loading=\"lazy\" decoding=\"async\"></div>",
  "<div class=\"journey-visual journey-visual--type\" aria-hidden=\"true\"><span>PASSTI</span></div>",
  "<div class=\"journey-visual journey-visual--brand\" aria-hidden=\"true\"><img src=\"assets/brand/Logo-Dayalima.png\" alt=\"\" loading=\"lazy\" decoding=\"async\"></div>",
  "<div class=\"journey-visual journey-visual--brand\" aria-hidden=\"true\"><img src=\"assets/business-logos/logo-klob-text-og.png\" alt=\"\" loading=\"lazy\" decoding=\"async\"></div>",
  "<div class=\"journey-visual journey-visual--photo\"><img src=\"assets/revamp-content/perayaan-25-tahun-dayalima-thumbnail.jpg\" alt=\"Dayalima’s 25th anniversary celebration\" loading=\"lazy\" decoding=\"async\"></div>",
  "<div class=\"journey-visual journey-visual--type\" aria-hidden=\"true\"><span>PortrAI</span></div>"
];
  const clientLogos = [["BCA","bca.svg"],["BRI","bri.png"],["Bank Mandiri","mandiri.png"],["Indofood","indofood.png"],["Kalbe","kalbe.svg"],["Pertamina","pertamina.svg"],["Bluebird Group","bluebird.svg"],["Paragon Technology and Innovation","paragon.png"],["Djarum Group","djarum.png"],["Bank Indonesia","bank-indonesia.svg"],["Otoritas Jasa Keuangan","ojk.png"],["BPJS Kesehatan","bpjs.svg"]];
  const aboutPage=()=>`<main>${hero}${stats}<section class="section-pad"><div class="shell about-story"><div class="about-photo about-brand"><img src="assets/brand/Logo-Dayalima.png" alt="Dayalima" loading="lazy"></div><div class="about-copy"><div class="eyebrow eyebrow-red">${copy('Sejak 1998','Since 1998')}</div><h2>${copy('Bertumbuh bersama organisasi Indonesia.','Growing alongside Indonesian organizations.')}</h2><p>${copy('Perjalanan Dayalima dimulai ketika Daya Dimensi menjadi perwakilan resmi DDI di Indonesia. Sejak itu, keahlian group terus berkembang mengikuti perubahan kebutuhan people dan bisnis.','Dayalima’s journey began when Daya Dimensi became the official DDI representative in Indonesia. Since then, the group’s expertise has grown with changing people and business needs.')}</p><p>${copy('Hari ini, kami menghubungkan assessment, leadership, recruitment, transformation, vocational skills, dan global talent dalam satu grup.','Today, we connect assessment, leadership, recruitment, transformation, vocational skills, and global talent within one group.')}</p></div></div></section><section class="section-pad"><div class="shell split-heading"><div><div class="eyebrow eyebrow-red">${copy('Intention statement','Intention statement')}</div><h2>${copy('Leaders of a new planet.','Leaders of a new planet.')}</h2></div><p>${copy('Kami ingin mengembangkan leaders yang memajukan kehidupan melalui gagasan segar, keterampilan terdepan, dan kepedulian terhadap generasi mendatang.','We aim to develop leaders who advance humanity through fresh ideas, forefront skills, and care for future generations.')}</p></div></section>${collaborationSection()}${leadershipSection()}<section class="section-pad section-warm about-practice"><div class="shell about-practice-layout"><figure class="about-practice-photo"><img src="assets/revamp-content/rebana.jpeg" alt="" loading="lazy"><figcaption>Dayalima · Rebana CEO Club</figcaption></figure><div class="about-practice-intro"><div class="eyebrow eyebrow-red">${copy('Cara kami bekerja','How we work')}</div><h2>${copy('Mengembangkan pemimpin untuk Indonesia.','Developing leaders for Indonesia.')}</h2></div><div class="about-practice-principles"><article><h3>National Purpose</h3><p>${copy('Pengembangan pemimpin dan organisasi ikut memperkuat kesiapan talenta Indonesia.','Developing leaders and organizations helps build Indonesia’s talent readiness.')}</p></article><article><h3>Proven Methodology</h3><p>${copy('Kami menggunakan metode assessment yang teruji dan menilai hasil berdasarkan bukti.','We use validated assessment methods and look for evidence of results.')}</p></article><article><h3>Future-First Mindset</h3><p>${copy('Kami membantu organisasi menyiapkan kemampuan digital, beradaptasi dengan AI, dan bersaing secara global.','We help organizations build digital capabilities, adapt to AI, and compete globally.')}</p></article></div></div></section><section class="section-pad track-record" id="about-journey"><div class="shell"><div class="split-heading"><div><div class="eyebrow eyebrow-red">${copy('Perjalanan Dayalima','Dayalima’s journey')}</div><h2>${copy('Dibangun dari pengalaman, terus bergerak ke depan.','Built on experience, moving forward.')}</h2></div><p>${copy('Beberapa momen yang membentuk cakupan keahlian Dayalima saat ini.','A few milestones that shaped Dayalima’s capabilities today.')}</p></div><ol class="journey-list">${milestones.map(([year, idTitle, enTitle, idBody, enBody], index) => `<li class="journey-entry"><div class="journey-copy"><time datetime="${year}">${year}</time><h3>${copy(idTitle,enTitle)}</h3><p>${copy(idBody,enBody)}</p></div>${journeyVisuals[index].replace('Dayalima’s 25th anniversary celebration', copy('Perayaan ulang tahun ke-25 Dayalima','Dayalima’s 25th anniversary celebration'))}</li>`).join('')}</ol></div></section><section class="section-pad about-client-section"><div class="shell"><div class="split-heading"><div><div class="eyebrow">${copy('Dipercaya lintas sektor','Across sectors')}</div><h2>${copy('Partner untuk tantangan people yang beragam.','A partner for a range of people challenges.')}</h2></div><p>${copy('Kami bekerja dengan organisasi dari berbagai sektor, mulai dari perusahaan dan konglomerasi hingga regulator, kementerian, dan BUMN.','We work with organizations across sectors, from companies and conglomerates to regulators, ministries, and state-owned enterprises.')}</p></div><ul class="client-logo-grid">${clientLogos.map(([name, file])=>`<li><img src="assets/client-logos/${file}" alt="${name}" loading="lazy"${file === 'djarum.png' ? ' class="dark-wordmark"' : ''}></li>`).join('')}</ul></div></section>${renderCallout(copy('Mari bicarakan kebutuhan organisasi Anda.','Let’s talk about your organization’s needs.'), `<a class="cta cta-primary" data-inquiry-cta href="${route.inquiry}">${copy('Diskusikan kebutuhan Anda','Discuss your needs')}</a>`, copy('Ceritakan kebutuhan Anda dalam rekrutmen, pengembangan pemimpin, atau penyiapan penerus.', 'Tell us about your hiring, leadership development, or succession priorities.'))}</main>`;
  const solutionsData=[
    ['HIRE','Menemukan talent yang tepat.','Build the right talent pipeline.','Employer branding, talent sourcing, assessment, dan recruitment funnel untuk menjangkau serta memilih talent yang sesuai.','Employer branding, talent sourcing, assessment, and recruitment funnel design to reach and select the right talent.',['Recruitment marketing','Dynamic selection & tools','Recruitment funnel design']],
    ['GROW','Mengembangkan kemampuan yang dibutuhkan.','Build the capabilities that matter.','Capability diagnostics, learning acquisition, performance improvement, dan impact creation membantu potensi menjadi kinerja.','Capability diagnostics, learning acquisition, performance improvement, and impact creation connect potential to performance.',['Capability diagnostics','Learning acquisition','Performance improvement','Impact creation']],
    ['ELEVATE','Menyiapkan langkah berikutnya.','Prepare for what comes next.','Succession system, career elevation, dan global talent supply mendukung kesinambungan leadership dan workforce.','Succession systems, career elevation, and global talent supply support leadership continuity and workforce readiness.',['Succession system','Career elevation','Global talent supply']]
  ];
  const serviceDetails = [
    [
      ['Menentukan pesan dan kanal untuk menjangkau calon talenta yang sesuai.', 'Choose the messages and channels that reach the right candidates.'],
      ['Memadukan asesmen psikometrik teruji, analisis data, dan seleksi terstruktur.', 'Combine validated psychometrics, data analysis, and structured selection.'],
      ['Menata proses dari pencarian kandidat hingga keputusan akhir.', 'Design the workflow from candidate sourcing to the final decision.']
    ],
    [
      ['Memetakan kemampuan kepemimpinan, manajerial, dan fungsional sebagai dasar pengembangan.', 'Assess leadership, managerial, and functional capabilities to set a development baseline.'],
      ['Mengembangkan keterampilan sesuai kebutuhan peran dan organisasi.', 'Build skills around role and organizational needs.'],
      ['Memperkuat kinerja individu dan tim melalui sasaran, sistem, dan insentif yang selaras.', 'Improve individual and team performance through aligned goals, systems, and incentives.'],
      ['Mengukur perubahan perilaku dan kontribusinya terhadap hasil bisnis atau sosial.', 'Measure changes in behavior and their contribution to business or social outcomes.']
    ],
    [
      ['Menyiapkan penerus dan menjaga kesinambungan pada posisi penting.', 'Prepare successors and maintain continuity in critical roles.'],
      ['Mendukung perpindahan peran dan transisi karier agar produktivitas tetap terjaga.', 'Support role changes and career transitions while protecting productivity.'],
      ['Menghubungkan kebutuhan tenaga kerja lintas negara dengan talenta Indonesia.', 'Connect international workforce needs with Indonesian talent.']
    ]
  ];
  const foundations = [
    ['Right-Fit Structure','Menata peran dan tanggung jawab agar mendukung strategi.','Shape roles and responsibilities to support the strategy.'],
    ['Workforce Alignment','Menyelaraskan kapasitas dan keterampilan tenaga kerja dengan kebutuhan bisnis.','Align workforce capacity and skills with business needs.'],
    ['Value-Driven Culture','Menerjemahkan nilai organisasi menjadi perilaku kerja sehari-hari.','Translate organizational values into everyday behaviors.'],
    ['People Tech & System','Memilih teknologi dan proses yang mendukung keputusan tentang talenta.','Choose technology and processes that support talent decisions.']
  ];
  const solutionsPage=()=>`<main>${hero}<section class="section-pad service-approach"><div class="shell service-approach-inner"><div><div class="eyebrow eyebrow-red">Performance partner</div><h2>${copy('Dari strategi ke kinerja.','From strategy to performance.')}</h2><p>${copy('Tim Dayalima bekerja bersama organisasi, dari mengidentifikasi kebutuhan hingga mengukur perubahan dalam leadership, kinerja, dan pengembangan talent. Kami berangkat dari konteks Indonesia, termasuk perubahan akibat AI dan otomasi, kebutuhan keterampilan digital, persaingan global, serta tantangan engagement dan retensi.','Dayalima works alongside organizations, from diagnosing needs to measuring changes in leadership, performance, and talent development. Our work reflects the Indonesian context, including AI and automation, demand for digital skills, global competition, and challenges with engagement and retention.')}</p></div><figure class="service-approach-art"><img src="assets/revamp-content/rebana.jpeg" alt="" loading="lazy"><figcaption>Dayalima · Rebana CEO Club</figcaption></figure></div></section><section class="section-pad solution-intro"><div class="shell split-heading"><div><div class="eyebrow eyebrow-red">${copy('Tahapan solusi','Solution stages')}</div><h2>${copy('Dari rekrutmen hingga penyiapan pemimpin berikutnya.','From hiring talent to preparing future leaders.')}</h2></div><p>${copy('Tidak setiap organisasi membutuhkan hal yang sama. Hire, Grow, dan Elevate menghubungkan tantangan dengan solusi dan hasil yang ingin dicapai. Pada tahap Grow, fokus Activate adalah mengubah kemampuan menjadi kinerja yang terukur.','Organizations do not all need the same thing. Hire, Grow, and Elevate connect challenges with solutions and intended outcomes. Within Grow, Activate focuses on turning capability into measurable performance.')}</p></div></section>${solutionsData.map((x,i)=>`<section class="solution-phase ${i===1?'section-warm':''}" id="phase-${i}"><div class="shell solution-phase-grid"><div class="phase-marker"><span class="eyebrow">People Strategy</span><strong>${x[0]}</strong></div><div class="solution-phase-content"><h2>${copy(x[1],x[2])}</h2><p>${copy(x[3],x[4])}</p><dl class="solution-service-details">${x[5].map((service, index) => `<div><dt>${esc(service)}</dt><dd>${copy(...serviceDetails[i][index])}</dd></div>`).join('')}</dl><div class="inquiry-topics" data-inquiry-phase="${i}"></div></div></div></section>`).join('')}<section class="section-pad section-warm solution-enablers"><div class="shell enablers-layout"><div class="enablers-intro"><div class="eyebrow eyebrow-red">${copy('Enablers','Enablers')}</div><h2>${copy('Perubahan butuh fondasi yang mendukung.','Change needs the right foundations.')}</h2><p>${copy('Solusi people terhubung dengan struktur, workforce, budaya, dan sistem yang membuat perubahan bisa dijalankan.','People solutions connect with the structures, workforce, culture, and systems that make change actionable.')}</p></div><dl class="solution-foundations">${foundations.map(([title, ...descriptions]) => `<div><dt>${esc(title)}</dt><dd>${copy(...descriptions)}</dd></div>`).join('')}</dl></div></section><div data-client-proof="impact"></div>${renderCallout(copy('Tantangan mana yang ingin Anda selesaikan lebih dulu?','Which challenge would you like to address first?'), `<a class="cta cta-primary" data-inquiry-cta href="${route.inquiry}">${copy('Diskusikan kebutuhan Anda','Discuss your needs')}</a>`)}</main>`;
  const alliancePartners = [
    {
      id: 'makkimakki', name: 'MakkiMakki', discipline: copy('Transformasi Brand','Brand Transformation'),
      representative: 'Sakti Makki', photo: 'assets/alliance/sakti-makki.webp',
      logo: 'assets/alliance/makkimakki-brand-card.png',
      website: 'https://www.makkimakki.com/',
      summary: copy('MakkiMakki membantu organisasi memperjelas arah brand agar identitas, posisi di pasar, dan reputasinya mendukung tujuan bisnis.','MakkiMakki helps organizations clarify their brand direction so that identity, market positioning, and reputation support business goals.'),
      contribution: copy('Keahlian ini berguna ketika perusahaan memasuki pasar baru, menata portofolio merek, atau mengubah persepsi pelanggan. Dalam proyek bersama, MakkiMakki membantu menetapkan posisi brand yang bisa diterjemahkan ke keputusan bisnis dan pengalaman pelanggan.','This expertise is useful when entering a new market, reviewing a brand portfolio, or changing how customers perceive a company. In joint projects, MakkiMakki helps define a position that can guide commercial decisions and the customer experience.'),
      focus: copy(['Strategi dan positioning brand','Arsitektur brand','Reputasi perusahaan'], ['Brand strategy and positioning','Brand architecture','Corporate reputation'])
    },
    {
      id: 'skha', name: 'Skha', discipline: copy('Transformasi Bisnis','Business Transformation'),
      representative: 'Herianto Pribadi', photo: 'assets/alliance/herianto-pribadi.webp',
      logo: 'assets/alliance/skha-logo.png', website: copy('https://skha.co.id/id/beranda/','https://skha.co.id/'),
      summary: copy('Skha adalah konsultan manajemen yang membantu organisasi merancang strategi bisnis dan menerjemahkannya ke dalam rencana pelaksanaan. Keahliannya mencakup perencanaan perusahaan, implementasi strategi, dan kajian kebijakan.','Skha is a management consultancy that helps organizations design business strategy and turn it into a plan they can execute. Its work spans corporate planning, strategy implementation, and policy analysis.'),
      contribution: copy('Skha dapat membantu tim manajemen memilih prioritas dan menentukan tahapan implementasi. Dalam transformasi Sarinah, Skha menangani aspek bisnis dalam kerja lintas konsultan yang juga mencakup brand, digital, dan pengalaman ritel.','Skha can help management teams choose priorities and sequence implementation. In Sarinah’s transformation, Skha covered the business discipline in a multi-consultancy effort that also included brand, digital, and retail experience.'),
      focus: copy(['Perencanaan bisnis','Implementasi strategi','Kajian kebijakan'], ['Business planning','Strategy implementation','Policy analysis'])
    },
    {
      id: 'aroai', name: 'Aroai', discipline: copy('Transformasi Keuangan','Financial Transformation'),
      representative: 'Juzuar Nazief', photo: 'assets/alliance/juzuar-nazief.webp',
      profile: 'https://www.makkimakki.com/#Champions-id:~:text=Juzuar%20Nazief',
      summary: copy('Aroai membantu organisasi menilai kelayakan investasi dan menata struktur modal untuk mendukung rencana pertumbuhan. Keahlian ini relevan ketika ekspansi atau perubahan bisnis membutuhkan pertimbangan pendanaan dan tata kelola.','Aroai helps organizations assess investment feasibility and structure their capital to support growth plans. This expertise is relevant when expansion or business transformation requires funding and governance decisions.'),
      contribution: copy('Dalam agenda bersama, Aroai membantu menelaah asumsi keuangan, pilihan pendanaan, dan konsekuensinya terhadap penggunaan modal. Klien dapat menggunakan penilaian tersebut untuk menentukan inisiatif mana yang layak dilanjutkan dan apa yang perlu disiapkan sebelum berinvestasi.','In joint work, Aroai helps examine financial assumptions, funding options, and their implications for capital allocation. Clients can use that assessment to decide which initiatives are viable and what needs to be in place before investing.'),
      focus: copy(['Struktur modal','Kelayakan investasi','Restrukturisasi keuangan'], ['Capital structure','Investment feasibility','Financial restructuring'])
    },
    {
      id: 'dayalima', name: 'Dayalima', discipline: copy('Transformasi Human Capital','Human Capital Transformation'),
      representative: 'Yuri Yogaswara', photo: 'assets/client-logos/yuri-makkimakki.jpeg',
      logo: 'assets/brand/Logo-Dayalima.png', website: copy('https://www.dayalima.com/id/','https://www.dayalima.com/en/'),
      summary: copy('Dayalima membantu organisasi menerjemahkan strategi bisnis menjadi kebutuhan talenta dan kemampuan tim. Perannya mencakup menemukan orang yang tepat, mengembangkan pemimpin, dan menyiapkan penerus untuk peran penting.','Dayalima helps organizations translate business strategy into talent and team capability needs. Its role spans hiring the right people, developing leaders, and preparing successors for critical roles.'),
      contribution: copy('Dalam aliansi ini, Dayalima membantu memastikan tim punya kemampuan untuk menjalankan arah bisnis yang disepakati. Dalam program bersama MakkiMakki untuk FWD Insurance, fokusnya adalah menghubungkan ambisi brand dengan pola pikir dan kemampuan kepemimpinan yang dibutuhkan untuk mewujudkannya.','Within the alliance, Dayalima helps teams build the skills to carry out the agreed business direction. In a programme with MakkiMakki for FWD Insurance, the focus was on connecting brand ambition with the leadership mindset and capabilities needed to deliver it.'),
      focus: copy(['Rekrutmen dan asesmen talenta','Pengembangan pemimpin dan tim','Perencanaan suksesi'], ['Recruitment and talent assessment','Leadership and team development','Succession planning'])
    },
    {
      id: 'aquila-labs', name: 'Aquila Labs', discipline: copy('Transformasi Digital','Digital Transformation'),
      representative: 'Ariadi Anaya', photo: 'assets/alliance/ariadi-anaya.webp',
      profile: 'https://www.makkimakki.com/#Champions-id:~:text=Ariadi%20Anaya',
      summary: copy('Aquila Labs membantu organisasi mengembangkan peluang bisnis berbasis teknologi. Pendekatannya menggabungkan data, analitik, dan pengembangan produk digital untuk mendukung keputusan bisnis dan memahami kebutuhan pelanggan.','Aquila Labs helps organizations develop technology-enabled business opportunities. It brings together data, analytics, and digital product development to inform business decisions and better understand customer needs.'),
      contribution: copy('Aquila Labs dapat membantu ketika strategi bisnis membutuhkan kanal digital baru atau cara yang lebih baik untuk memahami perilaku pelanggan. Perannya bisa mencakup pemilihan solusi teknologi, pengembangan produk digital, dan pemanfaatan data untuk memperbaiki pengalaman pelanggan.','Aquila Labs can help when a business strategy calls for a new digital channel or better insight into customer behaviour. Its role can include selecting technology, developing digital products, and using customer data to improve the experience.'),
      focus: copy(['Strategi dan produk digital','Data dan analitik','Pengembangan bisnis digital'], ['Digital strategy and products','Data and analytics','Digital venture building'])
    }
  ];
  const allianceMark = ({id, name, logo}) => logo
    ? `<img src="${logo}" alt="${esc(name)}" loading="lazy">`
    : `<span class="alliance-name alliance-name-${id}">${esc(name)}</span>`;
  const alliancePage=()=>`<main>${hero}
    <nav class="shell alliance-index" id="alliance-partners" aria-label="${copy('Jelajahi profil brand','Explore brand profiles')}">
      <ul>${alliancePartners.map(partner=>`<li><a class="alliance-index-mark alliance-index-mark-${partner.id}" href="#partner-${partner.id}">${allianceMark(partner)}</a></li>`).join('')}</ul>
    </nav>
    ${alliancePartners.map(({id,name,discipline,summary,contribution,focus,representative,photo,logo,website,profile},index)=>`
      <section class="section-pad alliance-profile${index % 2 ? ' section-warm' : ''}" id="partner-${id}" aria-labelledby="partner-${id}-title">
        <div class="shell alliance-profile-layout">
          <div class="alliance-profile-heading">
            <p class="eyebrow eyebrow-red">${discipline}</p>
            <h2 id="partner-${id}-title">${logo ? `<span class="alliance-profile-logo${id === 'skha' ? ' alliance-profile-logo-dark' : id === 'makkimakki' ? ' alliance-profile-logo-makkimakki' : ''}"><img src="${logo}" alt="${name}" loading="lazy"></span>` : name}</h2>
          </div>
          <figure class="alliance-profile-figure">
            <img src="${photo}" alt="" loading="lazy" decoding="async">
            <figcaption>${representative}</figcaption>
          </figure>
          <div class="alliance-profile-copy">
            <p>${summary}</p>
            <p>${contribution}</p>
            <ul aria-label="${copy('Bidang keahlian','Areas of expertise')}">${focus.map(item=>`<li>${item}</li>`).join('')}</ul>
            <a class="cta cta-primary" href="${website || profile}" target="_blank" rel="noopener">${website ? copy(`Kunjungi situs ${name}`, `Visit ${name}`) : copy(`Lihat profil ${name}`, `View ${name} profile`)}</a>
          </div>
        </div>
      </section>`).join('')}
    <section class="section-pad alliance-process"><div class="shell split-heading"><div><div class="eyebrow eyebrow-red">${copy('Cara berkolaborasi','How collaboration works')}</div><h2>${copy('Dari tantangan bisnis ke rencana bersama.','From a business challenge to a shared plan.')}</h2></div><p>${copy('Kami mulai dari tujuan bisnis klien, menentukan keahlian yang dibutuhkan, lalu menyepakati langkah penerapannya bersama.','We start with the client’s business goals, identify the expertise required, and agree on how to put the strategy into action.')}</p></div><ol class="shell collaboration-steps"><li><svg class="collaboration-step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4M8 11h6m-3-3v6"/></svg><h3>${copy('Pahami tantangan','Understand the challenge')}</h3><p>${copy('Samakan konteks dan tujuan yang ingin dicapai.','Align on context and the outcome to pursue.')}</p></li><li><svg class="collaboration-step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v6a3 3 0 0 0 3 3h6m3-3V9a3 3 0 0 0-3-3H9"/></svg><h3>${copy('Tentukan partner','Bring the right partners')}</h3><p>${copy('Pilih partner dengan keahlian yang dibutuhkan untuk mencapai tujuan klien.','Choose partners whose expertise fits the client’s goals.')}</p></li><li><svg class="collaboration-step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4M7 3h10m-8 0v3H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3V3"/></svg><h3>${copy('Jalankan bersama','Work together')}</h3><p>${copy('Gabungkan perspektif menjadi langkah yang jelas untuk bisnis.','Turn different perspectives into clear steps for the business.')}</p></li></ol></section>${renderCallout(copy('Punya agenda pertumbuhan yang membutuhkan perspektif lintas disiplin?','Have a growth agenda that needs several disciplines?'), `${link('contact',copy('Bahas peluang kolaborasi','Discuss a potential partnership'),'cta cta-primary')}`)}</main>`;
  const impactData = [
    ["community-teaching","Community Teaching","Pendidikan anak muda","Youth education","Membuka kesempatan belajar bagi anak dan remaja melalui kegiatan bersama komunitas.","Opening learning opportunities for children and young people through community activities."],
    ["klobility","Klobility","Inklusi disabilitas","Disability inclusion","Mendukung akses yang lebih setara terhadap peluang kerja bagi penyandang disabilitas.","Supporting more equitable access to employment opportunities for people with disabilities."],
    ["nenilai","Nenilai","Nilai bersama","Shared values","Mengajak orang mendiskusikan nilai dan menerapkannya dalam kontribusi sosial.","Helping people explore their values and put them into practice through social contribution."],
  ];
  const impactPrograms = `<ul class="home-program-list" aria-label="${copy('Program Social Impact', 'Social impact programs')}">
    ${impactData.map(([id, name, idCategory, enCategory, idSummary, enSummary]) => `<li id="${id}">
      <div><p class="home-program-label">${copy(idCategory, enCategory)}</p><h3>${name}</h3></div>
      <p>${copy(idSummary, enSummary)}</p>
      ${name === 'Klobility' ? '<img class="home-impact-logo" src="assets/home-programs/klobility-official.jpg" alt="" width="200" height="200" loading="lazy">' : ''}
    </li>`).join('')}
  </ul>`;
  const impactPage=()=>`<main>${hero}<section class="section-pad impact-opening impact-editorial"><div class="shell impact-statement"><div class="eyebrow eyebrow-red">${copy('Dampak sosial','Social impact')}</div><h2>${copy('Kesempatan berkembang perlu terasa dalam kehidupan sehari-hari.','Opportunity should make a difference in everyday life.')}</h2><p>${copy('Dayalima menghubungkan people strategy dengan kontribusi sosial lewat program dan kemitraan yang berfokus pada akses, pembelajaran, dan inklusi.','Dayalima connects people strategy with social contribution through programs and partnerships focused on access, learning, and inclusion.')}</p></div></section><section class="section-pad impact-program-section"><div class="shell"><h2>${copy('Program kami','Our programs')}</h2><div id="impact-programs">${impactPrograms}</div></div></section><section class="section-pad"><div class="shell split-heading"><div><div class="eyebrow eyebrow-red">${copy('Terlibat','Get involved')}</div><h2>${copy('Dampak dibangun lewat kerja bersama.','Impact is built through collaboration.')}</h2></div><p>${copy('Kami terbuka untuk percakapan dengan komunitas, organisasi, dan calon partner yang ingin memperluas akses belajar dan kesempatan.','We welcome conversations with communities, organizations, and potential partners working to widen access to learning and opportunity.')}</p></div><div class="shell">${link('contact',copy('Diskusikan kolaborasi','Discuss a partnership'),'cta cta-primary')}</div></section></main>`;
  const careerValues=[['Compassionate','Terbuka pada perbedaan, saling menghormati, dan peduli pada orang lain.','Open to differences, respectful, and considerate of others.'],['Courage to Innovate','Berani bersuara, mencoba hal baru, dan mencari feedback. Kami menjaga ruang yang aman untuk belajar dan berinovasi.','We speak up, try new things, and seek feedback. We build a safe environment for learning and innovation.'],['Good Citizenship','Menepati janji, menuntaskan pekerjaan, dan memberi kontribusi lewat pengaruh pribadi.','We keep commitments, finish what we start, and use personal influence to contribute.']];
  const careerPage=()=>`<main>${hero}${previews.jobCards()}<section class="section-pad career-intro"><div class="shell split-heading"><div><div class="eyebrow eyebrow-red">${copy('Bekerja di Dayalima','Work at Dayalima')}</div><h2>${copy('Mengembangkan pemimpin. Mendorong pertumbuhan bisnis.','Develop leaders. Move business forward.')}</h2></div><p>${copy('Dayalima bekerja di ranah leadership, talent, recruitment, transformation, learning, dan social impact. Bagi orang yang tertarik pada people dan perubahan, ada banyak cara untuk memberi kontribusi.','Dayalima works across leadership, talent, recruitment, transformation, learning, and social impact. For people interested in people and change, there are many ways to contribute.')}</p></div></section><section class="section-pad section-warm career-culture"><div class="shell"><div class="split-heading"><div><div class="eyebrow eyebrow-red">${copy('Values','Values')}</div><h2>${copy('Cara kita bekerja sama.','How we work together.')}</h2></div><p>${copy('Nilai ini menjadi dasar untuk menciptakan kerja yang saling menghormati, aman untuk belajar, dan bertanggung jawab.','These values guide respectful work, room to learn, and personal responsibility.')}</p></div><div class="career-values"><figure class="career-culture-photo"><img src="assets/revamp-content/perayaan-25-tahun-dayalima-thumbnail.jpg" alt="" loading="lazy"><figcaption>${copy('Perayaan 25 tahun Dayalima','Dayalima’s 25th anniversary')}</figcaption></figure><div class="career-culture-values">${careerValues.map(v=>`<article><h3>${v[0]}</h3><p>${copy(v[1],v[2])}</p></article>`).join('')}</div></div></div></section><section class="conversion-callout cta-banner section-dark"><div class="shell conversion-callout-inner"><div><div class="eyebrow">${copy('Work opportunities','Work opportunities')}</div><h2>${copy('Siap membuat perubahan yang berkelanjutan?','Ready to make a lasting difference?')}</h2><p>${copy('Dayalima mencari people yang bersemangat menciptakan dampak berkelanjutan di Indonesia. Tanyakan kesempatan yang sedang terbuka kepada tim kami.','Dayalima looks for people who are passionate about creating lasting impact in Indonesia. Ask our team about current opportunities.')}</p></div><div class="conversion-callout-action"><a class="cta cta-primary" href="https://www.klob.id/home/klob-and-co/company/dayalima-abisatya/crp000007" target="_blank" rel="noopener">${copy('Cek lowongan resmi di Klob','View official openings on Klob')}</a></div></div></section></main>`;
  const storiesPage=()=>previews.articleCards();
  const contactPage = () => `<main>
    ${hero}
    <section class="section-pad contact-main">
      <div class="shell contact-layout">
        <div>
          <div class="eyebrow eyebrow-red">${copy('Kontak Dayalima','Contact Dayalima')}</div>
          <h2>${copy('Apa yang ingin Anda capai?','What are you working toward?')}</h2>
          <p>${copy('Hubungi kami jika Anda sedang memperluas tim, mengembangkan kemampuan pemimpin, atau menyiapkan penerus untuk posisi penting.','Talk to us about scaling a team, building leadership capability, or preparing successors for critical roles.')}</p>
          <a class="cta cta-primary" data-inquiry-cta href="${route.inquiry}">${copy('Diskusikan kebutuhan Anda','Discuss your needs')}</a>
          <div class="contact-directory"><h3>${copy('Kontak langsung','Direct contacts')}</h3>
          <ul class="contact-options" aria-label="${copy('Saluran kontak langsung','Direct contact options')}">
            <li>
              <a class="contact-channel contact-channel-whatsapp" href="https://wa.me/6281289525949" target="_blank" rel="noopener">
                <span class="contact-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor">
                    <path d="M13.6 2.3A7.9 7.9 0 0 0 1.1 11.9L0 16l4.2-1.1a7.9 7.9 0 0 0 9.4-12.6ZM8 14.5a6.5 6.5 0 0 1-3.3-.9l-.3-.2-2.5.7.7-2.5-.2-.3A6.5 6.5 0 1 1 8 14.5Z"/>
                    <path d="M11.6 9.6c-.2-.1-1.1-.6-1.3-.6-.2-.1-.3-.1-.4.1-.2.2-.5.6-.6.7-.1.2-.2.2-.4.1a5.2 5.2 0 0 1-2.6-2.3c-.2-.3.2-.3.5-.9v-.3l-.6-1.4c-.1-.3-.3-.3-.5-.3h-.3c-.2 0-.4.1-.5.2-.2.2-.7.7-.7 1.6s.7 1.8.8 2c.1.1 1.4 2.1 3.3 2.9.5.2.8.3 1 .4.4.1.8.1 1.1 0 .3 0 1.1-.4 1.3-.9.1-.5.1-.9.1-1-.1-.1-.2-.2-.4-.3Z"/>
                  </svg>
                </span>
                <span class="contact-channel-copy"><span>WhatsApp · Manda</span><strong>+62 812 8952 5949</strong></span>
              </a>
            </li>
            <li>
              <a class="contact-channel" href="tel:+622129661919">
                <span class="contact-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 16.6v3a2 2 0 0 1-2.2 2 18.6 18.6 0 0 1-8-2.8 18.2 18.2 0 0 1-5.6-5.6 18.6 18.6 0 0 1-2.8-8A2 2 0 0 1 4.4 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.5 2.1l-1.3 1.3a14.6 14.6 0 0 0 5.6 5.6l1.3-1.3a2 2 0 0 1 2.1-.5l2.3.1a2 2 0 0 1 1.6 1.8Z"/>
                  </svg>
                </span>
                <span class="contact-channel-copy"><span>${copy('Telepon kantor','Office phone')}</span><strong>+62 21 2966 1919</strong></span>
              </a>
            </li>
            <li>
              <a class="contact-channel" href="mailto:info@dayalima.com">
                <span class="contact-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path d="m4 7 8 6 8-6"/>
                  </svg>
                </span>
                <span class="contact-channel-copy"><span>Email</span><strong>info@dayalima.com</strong></span>
              </a>
            </li>
          </ul></div>
        </div>
        ${previews.contactForm()}
      </div>
    </section>
    <section class="section-pad section-warm"><div class="shell"><h2>${copy('Lokasi kantor','Office locations')}</h2><div class="review-grid office-layout"><article class="office-primary"><h3>Mega Kuningan, Jakarta</h3><address>Kantor Taman E3.3, Unit B3-3A<br>Kawasan Mega Kuningan, Jakarta 12950</address>${previews.officeMap()} </article><article><h3>Surabaya</h3><address>Pakuwon Center Office Tower, 17F, Unit 05 A-B<br>Jl. Embong Malang 1, 3, 5, Surabaya 60261</address> <a class="cta cta-primary" href="https://www.google.com/maps/search/?api=1&amp;query=Pakuwon+Center+Office+Tower+Surabaya">${copy('Lihat peta','View map')}</a></article><article><h3>Cilandak, Jakarta</h3><address>Alamanda Tower, ${copy('Lantai 23','23rd floor')}<br>Jl. TB Simatupang No. 22–26, Cilandak Barat, Jakarta 12430</address><a class="cta cta-primary" href="https://www.google.com/maps/search/?api=1&amp;query=Alamanda+Tower+Cilandak+Jakarta">${copy('Lihat peta','View map')}</a></article></div></div></section></main>`;
  const renderPage = {about:aboutPage,solutions:solutionsPage,business:businessPage,alliance:alliancePage,impact:impactPage,career:careerPage,stories:storiesPage,contact:contactPage,job:previews?.jobPage,article:previews?.articlePage}[key] || aboutPage;
  document.title = `${key === 'job' ? copy('Detail lowongan','Job details') : key === 'article' ? previews.articleTitle() : c[lang].k} | Dayalima`;
  document.getElementById('app').innerHTML = renderPage();
  if (key === 'impact' && location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest('#impact-programs')) {
      window.addEventListener('load', () => target.scrollIntoView({ behavior: 'instant' }), { once: true });
    }
  }
  previews?.bindForms();
  if (key === 'stories') previews?.bindVideoLibrary();
  if(key==='about'){const dialog=document.getElementById('leader-dialog');const openProfile=card=>{const person=leadershipProfiles[Number(card.dataset.profile)];document.getElementById('leader-dialog-image').src=person.photo;document.getElementById('leader-dialog-image').alt=person.name;document.getElementById('leader-dialog-role').textContent=person.role;document.getElementById('leader-dialog-name').textContent=person.name;document.getElementById('leader-dialog-bio').textContent=person[lang];const profileLink=document.getElementById('leader-dialog-link');profileLink.href=person.linkedin;profileLink.textContent=person.linkedin.includes('/search/')?copy('Cari di LinkedIn','Search LinkedIn'):'LinkedIn';dialog.showModal()};document.querySelectorAll('.leader-card').forEach(card=>{card.addEventListener('click',()=>openProfile(card))});dialog.querySelector('.leader-dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()})}
})();
