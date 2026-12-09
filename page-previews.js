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

  const leaders = {
    nadia: {
      name: 'Muhammad Dariel Fadli', role: copy('Penulis contoh', 'Sample author'),
      photo: 'assets/leader-insights/cover-asesmen.webp', coverPosition: 17,
      bio: copy('Tulisan ini membahas cara organisasi menerjemahkan hasil asesmen menjadi prioritas pengembangan yang bisa ditindaklanjuti oleh manajer.', 'This article explores how organizations turn assessment results into development priorities that managers can act on.')
    },
    arif: {
      name: 'Muhammad Dariel Fadli', role: copy('Penulis contoh', 'Sample author'),
      photo: 'assets/leader-insights/cover-umpan-balik.webp', coverPosition: 41,
      bio: copy('Tulisan ini membahas pengembangan manajer, termasuk cara memberi umpan balik dan membangun kebiasaan belajar di tempat kerja.', 'This article explores manager development, including how to give feedback and build learning habits at work.')
    },
    maya: {
      name: 'Muhammad Dariel Fadli', role: copy('Penulis contoh', 'Sample author'),
      photo: 'assets/leader-insights/cover-hasil-belajar.webp', coverPosition: 19,
      bio: copy('Tulisan ini membahas cara manajer mendampingi tim menerapkan keterampilan baru dan mengamati perubahan dalam pekerjaan sehari-hari.', 'This article explores how managers help teams apply new skills and observe changes in day-to-day work.')
    }
  };
  const posts = [
    {
      slug: '360-degree-feedback', image: 'editorial-feedback-scene.webp', published: '2026-09-17', date: '17 September 2026',
      cat: copy('Asesmen dan Diagnostik', 'Assessment and Diagnostics'),
      title: copy('360 Degree Feedback untuk Pengembangan Kepemimpinan', '360 Degree Feedback for Leadership Development'),
      summary: copy('Cara mengubah masukan dari atasan, rekan, dan anggota tim menjadi rencana pengembangan yang bisa dijalankan.', 'How to turn feedback from managers, peers, and team members into a practical development plan.'),
      sections: [
        ['desain', copy('Sepakati tujuan sejak awal', 'Agree on the purpose first'), copy('Tentukan perilaku yang ingin dikembangkan, siapa yang boleh membaca laporan, dan bagaimana masukan akan digunakan. Pilih pemberi masukan yang pernah melihat perilaku tersebut dalam situasi kerja yang relevan.', 'Define the behaviors to develop, who can read the report, and how feedback will be used. Choose reviewers who have seen those behaviors in relevant work settings.')],
        ['pola', copy('Cari pola dalam respons', 'Look for patterns in the responses'), copy('Seorang manajer mungkin dinilai jelas oleh atasannya, tetapi timnya masih sering bingung soal prioritas. Gunakan perbedaan ini untuk mencari tahu kapan arahan diberikan, lewat kanal apa, dan apakah semua anggota tim mendapat informasi yang sama.', 'A manager may seem clear to their supervisor while team members still struggle to identify priorities. Use that difference to understand when instructions are given, through which channels, and whether everyone receives the same information.')],
        ['tindak-lanjut', copy('Uji satu perubahan', 'Try one change'), copy('Misalnya, manajer bisa menutup rapat mingguan dengan menyebutkan prioritas, penanggung jawab, dan tenggat. Setelah empat minggu, tanyakan kepada tim apakah keputusan lebih mudah dipahami dan ditindaklanjuti.', 'For example, a manager could end each weekly meeting by naming priorities, owners, and deadlines. After four weeks, ask the team whether decisions are easier to understand and act on.')]
      ]
    },
    {
      slug: 'employee-experience', image: 'editorial-experience-scene.webp', published: '2026-08-20', date: copy('20 Agustus 2026', '20 August 2026'),
      cat: 'People strategy',
      title: copy('Employee Experience: Menghubungkan Strategi SDM dengan Realitas Kerja', 'Employee Experience: Connecting People Strategy with the Reality of Work'),
      summary: copy('Cara meninjau pengalaman kerja sehari-hari untuk menemukan hambatan yang bisa diperbaiki.', 'How to review everyday work to find obstacles the organization can address.'),
      sections: [
        ['petakan', copy('Mulai dari satu momen kerja', 'Start with one moment at work'), copy('Petakan minggu pertama karyawan baru, mulai dari menerima jadwal hingga menyelesaikan tugas pertama. Tandai kapan mereka perlu menunggu akses, meminta bantuan, atau mencari informasi sendiri.', 'Map a new hire’s first week, from receiving the schedule to completing the first task. Note when they have to wait for access, ask for help, or find information on their own.')],
        ['periksa', copy('Periksa penyebabnya bersama tim', 'Check the cause with the team'), copy('Bandingkan pengalaman beberapa karyawan dengan proses yang dirancang HR dan manajer. Jika akses selalu terlambat, periksa kapan permintaan dibuat dan siapa yang bertanggung jawab pada tiap tahap.', 'Compare what several employees experienced with the process designed by HR and managers. If access is consistently late, check when requests are submitted and who owns each step.')],
        ['tinjau', copy('Tinjau hasil perbaikan', 'Review the improvement'), copy('Uji satu perbaikan pada kelompok berikutnya. Pantau apakah akses sudah siap pada hari pertama dan apakah karyawan bisa menyelesaikan tugas awal tanpa berulang kali meminta bantuan.', 'Test one improvement with the next group. Check whether access is ready on day one and whether new hires can complete their first task without repeated requests for help.')]
      ]
    },
    {
      slug: 'employee-engagement', image: 'editorial-engagement-scene.webp', published: '2026-08-13', date: copy('13 Agustus 2026', '13 August 2026'),
      cat: 'People strategy',
      title: copy('Employee Engagement: Peran Pemimpin dalam Mendukung Kontribusi Tim', 'Employee Engagement: The Work and Leadership Conditions That Enable Contribution'),
      summary: copy('Cara membaca hasil survei engagement dan memilih perubahan yang bisa dilakukan di tingkat tim.', 'How to interpret engagement survey results and choose changes a team can make.'),
      sections: [
        ['sinyal', copy('Mulai dari sinyal yang konkret', 'Start with a specific signal'), copy('Jika tim menilai prioritas sering berubah, tanyakan situasi yang paling mengganggu pekerjaan. Gunakan contoh dari beberapa orang sebelum menyimpulkan penyebabnya.', 'If a team reports that priorities keep changing, ask which situations disrupt their work most. Gather examples from several people before deciding what is behind the pattern.')],
        ['tindakan', copy('Pilih tindakan bersama tim', 'Choose an action with the team'), copy('Sepakati cara sederhana untuk mencatat perubahan prioritas serta pekerjaan yang perlu ditunda. Tentukan siapa yang mengomunikasikan keputusan dan kapan tim akan meninjaunya.', 'Agree on a simple way to record changes in priorities and identify work that needs to wait. Decide who communicates the decision and when the team will review the arrangement.')],
        ['laporkan', copy('Sampaikan perkembangan kepada tim', 'Report back to the team'), copy('Setelah uji coba, bagikan apa yang berubah dan apa yang masih menghambat. Gunakan masukan tim dan contoh pekerjaan yang tertunda untuk memilih langkah berikutnya.', 'After the trial, share what changed and what still stands in the way. Use team feedback and examples of delayed work to decide what to do next.')]
      ]
    },
    {
      slug: 'coaching-tim', image: 'editorial-coaching-scene.webp', published: '2026-08-06', date: copy('6 Agustus 2026', '6 August 2026'),
      cat: copy('Pengembangan Kepemimpinan', 'Leadership Development'),
      title: copy('Coaching Tim: Dari Percakapan ke Tindakan', 'Team Coaching: From Conversation to Action'),
      summary: copy('Cara menutup sesi coaching dengan satu tindakan yang bisa dicoba dan ditinjau bersama.', 'How to end a coaching session with one action the team can try and review together.'),
      sections: [
        ['tujuan', copy('Tentukan tujuan percakapan', 'Define the purpose'), copy('Mulai dengan satu situasi kerja yang ingin diperbaiki. Minta anggota tim menjelaskan kapan masalah muncul dan bagaimana dampaknya pada pekerjaan.', 'Choose one work situation to improve. Ask team members when the problem occurs and how it affects their work.')],
        ['praktik', copy('Sepakati langkah kecil', 'Agree on a small next step'), copy('Pilih satu tindakan yang bisa dicoba sebelum pertemuan berikutnya. Misalnya, konfirmasi keputusan dan pemilik tugas melalui catatan singkat setelah rapat.', 'Choose one action to try before the next meeting. For example, confirm decisions and task owners in a brief note after each meeting.')],
        ['evaluasi', copy('Tinjau apa yang berubah', 'Review what changed'), copy('Pada pertemuan berikutnya, bahas satu contoh ketika langkah itu membantu dan satu hal yang masih perlu disesuaikan.', 'At the next meeting, discuss one example of where the action helped and one thing that still needs adjustment.')]
      ]
    },
    {
      slug: 'prioritas-pengembangan-tim', author: leaders.nadia, published: '2026-12-03', date: copy('3 Desember 2026', '3 December 2026'),
      cat: 'Leader Insights',
      title: copy('Memilih Prioritas Pengembangan Tim Setelah Asesmen', 'Choosing Team Development Priorities After Assessment'),
      coverTitle: copy('Prioritas Setelah Asesmen', 'Priorities After Assessment'),
      summary: copy('Mulai dari kemampuan yang berpengaruh pada pekerjaan tim, lalu tentukan satu perilaku yang bisa dilatih dan diamati.', 'Start with a capability that affects the team’s work, then choose one behavior to practice and observe.'),
      sections: [
        ['sasaran', copy('Mulai dari sasaran tim', 'Start with the team’s objective'), copy('Tentukan pekerjaan yang perlu membaik, misalnya mempercepat keputusan antarunit. Gunakan hasil asesmen untuk melihat kemampuan mana yang paling berpengaruh terhadap sasaran itu.', 'Identify the work that needs to improve, such as speeding up cross-team decisions. Use assessment results to identify which capabilities matter most to that objective.')],
        ['praktik', copy('Pilih perilaku yang bisa dipraktikkan', 'Choose a behavior people can practice'), copy('Jika keputusan sering tertunda, pilih satu kebiasaan yang bisa diuji. Contohnya, tutup rapat dengan mencatat keputusan, siapa yang menindaklanjuti, dan kapan hasilnya akan ditinjau.', 'If decisions often stall, choose one habit to test. For instance, close meetings by recording the decision, who will follow up, and when the result will be reviewed.')],
        ['evaluasi', copy('Tinjau perubahan di tempat kerja', 'Review changes on the job'), copy('Setelah beberapa minggu, lihat apakah keputusan lebih mudah ditindaklanjuti. Gunakan contoh dari pekerjaan sehari-hari untuk menentukan apa yang perlu diteruskan atau diperbaiki.', 'After a few weeks, check whether decisions are easier to act on. Use examples from day-to-day work to decide what to keep or adjust.')]
      ]
    },
    {
      slug: 'umpan-balik-manajer', author: leaders.arif, published: '2026-12-03', date: copy('3 Desember 2026', '3 December 2026'),
      cat: 'Leader Insights',
      title: copy('Cara Manajer Memberi Umpan Balik yang Bisa Dijalankan', 'How Managers Can Make Feedback Easier to Act On'),
      coverTitle: copy('Umpan Balik yang Bisa Dijalankan', 'Feedback People Can Act On'),
      summary: copy('Percakapan yang spesifik membantu anggota tim memahami apa yang terjadi dan apa yang bisa mereka coba berikutnya.', 'A specific conversation helps team members understand what happened and what they can try next.'),
      sections: [
        ['pengamatan', copy('Sebutkan apa yang Anda amati', 'Describe what you observed'), copy('Gunakan contoh yang bisa dibahas bersama. Jika status proyek terlambat diperbarui, jelaskan kapan itu terjadi dan pekerjaan mana yang terdampak.', 'Use an example both people can discuss. If a project update was late, explain when it happened and which work it affected.')],
        ['konteks', copy('Tanyakan konteksnya', 'Ask for context'), copy('Beri kesempatan anggota tim menjelaskan kendalanya. Anda mungkin menemukan bahwa tanggung jawabnya belum jelas atau informasi yang dibutuhkan belum tersedia.', 'Give the team member a chance to explain what got in the way. Ownership may have been unclear, or the information they needed may have been missing.')],
        ['tindak-lanjut', copy('Sepakati tindakan dan waktunya', 'Agree on an action and timing'), copy('Tentukan perubahan yang akan dicoba, siapa yang membantu, dan kapan Anda akan membahas hasilnya. Gunakan percakapan berikutnya untuk melihat apa yang membantu.', 'Decide what to try, who will help, and when you will review the result. Use the next conversation to see what helped.')]
      ]
    },
    {
      slug: 'hasil-belajar-ke-pekerjaan', author: leaders.maya, published: '2026-12-04', date: copy('4 Desember 2026', '4 December 2026'),
      cat: 'Leader Insights',
      title: copy('Membawa Hasil Belajar ke Pekerjaan Sehari-hari', 'Bringing Learning Into Everyday Work'),
      coverTitle: copy('Menerapkan Hasil Belajar', 'Bringing Learning Into Work'),
      summary: copy('Gunakan tugas nyata, umpan balik, dan percakapan singkat untuk membantu tim menerapkan keterampilan baru.', 'Use real assignments, feedback, and brief check-ins to help teams apply new skills.'),
      sections: [
        ['praktik', copy('Pilih tugas nyata', 'Choose a real assignment'), copy('Tentukan tugas yang memberi ruang untuk mencoba keterampilan baru dalam minggu pertama setelah pelatihan.', 'Choose a task that gives people room to use the new skill in the first week after training.')],
        ['dukungan', copy('Siapkan dukungan atasan', 'Plan manager support'), copy('Sepakati kapan manajer dapat mengamati dan memberi masukan singkat tentang penerapannya.', 'Agree when managers can observe the skill in use and offer brief feedback.')],
        ['tinjau', copy('Bahas perubahan yang terlihat', 'Discuss what changed'), copy('Tinjau satu contoh pekerjaan dan putuskan bagian mana yang perlu dilatih lagi.', 'Review one example from the job and decide which part needs more practice.')]
      ]
    }
  ];

  const newsPosts = [
    {
      slug: 'rebana-ceo-club', type: 'news', image: 'editorial-rebana-scene.webp', published: '2026-06-23', date: copy('23 Juni 2026', '23 June 2026'), cat: copy('Liputan acara', 'Event recap'),
      title: copy('Dayalima Bahas Workforce Planning di Rebana CEO Club', 'Dayalima Discusses Workforce Planning at Rebana CEO Club'),
      summary: copy('Contoh liputan tentang hubungan antara kebutuhan industri, pendidikan, dan kesiapan tenaga kerja.', 'A sample recap about how industry demand, education, and workforce readiness connect.'),
      source: 'https://www.dayalima.com/id/articles/rebana-ceo-club-workforce-supply-industry-needs/',
      sections: [
        ['topik', copy('Topik pembahasan', 'Discussion topics'), copy('Contoh liputan ini menyoroti perencanaan kebutuhan tenaga kerja dan keterampilan yang perlu disiapkan bersama mitra pendidikan.', 'This sample recap highlights workforce planning and the skills that employers and education partners can help develop together.')],
        ['lanjutan', copy('Bahan diskusi lanjutan', 'Points for follow-up'), copy('Salah satu pertanyaan untuk diskusi selanjutnya adalah bagaimana perusahaan menyampaikan kebutuhan keterampilan kepada penyelenggara pelatihan.', 'One question for further discussion is how employers can communicate their skills needs to training providers.')]
      ]
    },
    {
      slug: 'simulasi-workshop-manajer', type: 'news', image: 'editorial-workshop-scene.webp', published: '2026-12-04', date: copy('4 Desember 2026', '4 December 2026'), cat: copy('Contoh liputan workshop', 'Sample workshop recap'),
      title: copy('Simulasi Workshop: Percakapan Kinerja untuk Manajer', 'Sample Workshop: Performance Conversations for Managers'),
      summary: copy('Contoh liputan sesi latihan memberi umpan balik dan menyepakati tindak lanjut dengan anggota tim.', 'A sample recap of a session on giving feedback and agreeing on follow-up actions with team members.'),
      sections: [
        ['sesi', copy('Agenda sesi', 'Session agenda'), copy('Skenario workshop dimulai dengan latihan membedakan pengamatan dari penilaian, lalu dilanjutkan dengan simulasi percakapan berpasangan.', 'The workshop scenario starts with an exercise in separating observation from judgment, followed by a paired conversation role-play.')],
        ['praktik', copy('Latihan setelah sesi', 'Practice after the session'), copy('Setiap peserta dalam skenario ini memilih satu percakapan kerja untuk mencoba teknik yang sudah dipelajari.', 'In this scenario, each participant chooses one workplace conversation in which to try the technique.')]
      ]
    },
    {
      slug: 'simulasi-forum-people-strategy', type: 'news', image: 'editorial-forum-scene.webp', published: '2026-12-03', date: copy('3 Desember 2026', '3 December 2026'), cat: copy('Contoh kabar Dayalima', 'Sample Dayalima news'),
      title: copy('Simulasi Forum People Strategy: Menyiapkan Talenta Internal', 'Sample People Strategy Forum: Preparing Internal Talent'),
      summary: copy('Contoh berita tentang forum untuk membahas kesiapan talenta internal dan kebutuhan peran kritis.', 'A sample news story about a forum on internal talent readiness and critical roles.'),
      sections: [
        ['agenda', copy('Fokus forum', 'Forum focus'), copy('Dalam contoh agenda ini, peserta memetakan peran yang paling penting bagi kelangsungan bisnis dan meninjau cara menyiapkan kandidat dari dalam organisasi.', 'In this sample agenda, participants map roles critical to the business and consider how to prepare internal candidates.')],
        ['ringkasan', copy('Pokok pembahasan', 'Main discussion points'), copy('Pembahasan meliputi pengalaman kerja yang perlu diberikan kepada calon penerus dan dukungan yang dapat diberikan oleh atasan.', 'Discussion covers the work experience potential successors need and the support their managers can provide.')]
      ]
    }
  ];
  const allPosts = [...posts, ...newsPosts];
  const languageFile = (name) => name + (lang === 'en' ? '-en' : '') + '.html';
  const jobUrl = (slug) => languageFile('job') + '?role=' + encodeURIComponent(slug);
  const articleUrl = slug => route.article + '?post=' + encodeURIComponent(slug);
  const articleImage = post => post.author?.photo || 'assets/revamp-content/' + post.image;
  const articleCover = (post, eager = false) => {
    const image = `<img src="${articleImage(post)}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
    if (post.type === 'news') return `<div class="news-preview-image">${image}<span>${copy('Ilustrasi preview', 'Preview illustration')}</span></div>`;
    return post.author ? `<div class="leader-post-cover" style="--leader-cover-position: ${post.author.coverPosition}%">${image}<div class="leader-post-cover-copy" aria-hidden="true">
      <span>Leader Insights</span><strong>${esc(post.coverTitle || post.title)}</strong><span>${esc(post.author.name)}</span>
    </div></div>` : image;
  };
  const selectedPost = () => {
    const slug = new URLSearchParams(location.search).get('post');
    return allPosts.find(post => post.slug === slug) || posts[0];
  };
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
    <p>${copy('Tombol ini membuka draf ke info@dayalima.com di aplikasi email Anda.', 'This opens a draft to info@dayalima.com in your email app.')}</p>
    <button class="cta cta-primary" type="submit">${copy('Buka draf email', 'Open email draft')}</button>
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

  const storySection = (cards, { id, title, intro, surface = '', pageParam, readLabel }) => {
    const params = new URLSearchParams(location.search);
    const pageSize = 9;
    const pageCount = Math.ceil(cards.length / pageSize);
    const requested = Number(params.get(pageParam));
    const page = Number.isInteger(requested) ? Math.max(1, Math.min(pageCount, requested)) : 1;
    const pageLink = (number, text, label = text) => {
      const query = new URLSearchParams();
      for (const key of ['page', 'news-page', 'insights-page']) {
        const value = Number(params.get(key));
        if (key !== pageParam && Number.isSafeInteger(value) && value > 1) query.set(key, value);
      }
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
      ${intro ? `<p class="perspectives-section-intro">${esc(intro)}</p>` : ''}
      <div class="preview-card-grid article-card-grid">${cards.slice((page - 1) * pageSize, page * pageSize).map(article => `<article class="preview-card">
        <div class="preview-cover">${articleCover(article)}</div>
        <div class="preview-card-content"><p class="preview-meta">${article.author ? esc(article.author.name) : esc(article.cat)} · ${article.date}</p><h3>${esc(article.title)}</h3><p>${esc(article.summary)}</p>
        <a class="cta cta-primary" href="${article.url}">${readLabel}<span class="preview-sr"> — ${esc(article.title)}</span></a></div>
      </article>`).join('')}</div>
      ${pagination}
    </div></section>`;
  };

  const articleCards = () => {
    const cards = allPosts.map(post => ({ ...post, url: articleUrl(post.slug) }));
    const articleSection = storySection(cards.filter(post => !post.author && post.type !== 'news'), {
      id: 'article-list', title: copy('Artikel', 'Articles'), surface: 'section-warm',
      pageParam: 'page', readLabel: copy('Baca artikel', 'Read article')
    });
    const newsSection = storySection(cards.filter(post => post.type === 'news'), {
      id: 'news-list', title: copy('Berita', 'News'),
      pageParam: 'news-page', readLabel: copy('Baca berita', 'Read news')
    });
    const leaderSection = storySection(cards.filter(post => post.author), {
      id: 'leader-insights', title: 'Leader Insights', surface: 'section-warm',
      intro: copy('Ruang untuk tulisan para pemimpin Dayalima. Artikel dan potret pada preview ini merupakan materi contoh.', 'Essays by Dayalima leaders. This preview uses sample articles and illustrative portraits.'),
      pageParam: 'insights-page', readLabel: copy('Baca tulisan', 'Read insight')
    });
    return `<main>${hero}${articleSection}${newsSection}${leaderSection}${videoLibrary()}</main>`;
  };

  const articleBreadcrumb = post => `<nav class="article-breadcrumb" aria-label="${copy('Jejak navigasi','Breadcrumb')}"><ol>
    <li><a href="${route.home}">${copy('Beranda','Home')}</a></li>
    <li><a href="${route.stories}#${post.author ? 'leader-insights' : post.type === 'news' ? 'news-list' : 'article-list'}">${post.author ? 'Leader Insights' : post.type === 'news' ? copy('Berita','News') : copy('Artikel','Articles')}</a></li>
    <li><span aria-current="page">${esc(post.title)}</span></li>
  </ol></nav>`;

  // Add the official YouTube ID to an episode as youtubeId when it is available.
  const videos = [
      {
        file: 'capability',
        media: 'capability-motion',
        title: copy('Memetakan kemampuan tim', 'Mapping team capabilities'),
        summary: copy('Cara menentukan keterampilan yang paling dibutuhkan tim sebelum merancang program pengembangan.', 'How to identify the skills a team needs most before designing a development program.'),
        speaker: leaders.nadia,
        thumbnail: 'assets/leader-insights/thumbnail-asesmen.webp'
      },
      {
        file: 'learning',
        title: copy('Merancang pembelajaran yang relevan', 'Designing relevant learning'),
        summary: copy('Cara memilih situasi kerja yang perlu dilatih dan melibatkan atasan dalam proses belajar.', 'How to choose which work situations to practice and involve managers in the learning process.'),
        speaker: leaders.arif,
        thumbnail: 'assets/leader-insights/thumbnail-pembelajaran.webp'
      },
      {
        file: 'performance',
        title: copy('Menerapkan hasil belajar di tempat kerja', 'Applying learning at work'),
        summary: copy('Cara mendampingi tim saat mencoba keterampilan baru dan melihat perubahan dalam pekerjaan sehari-hari.', 'How to support teams as they practice new skills and observe changes in their daily work.'),
        speaker: leaders.maya,
        thumbnail: 'assets/leader-insights/thumbnail-kinerja.webp'
      }
  ];
  const videoLibrary = () => {
    return `<section class="section-pad video-library" id="video-library" aria-labelledby="video-library-title"><div class="shell">
      <div class="split-heading"><h2 id="video-library-title">${copy('Video bersama para pemimpin','Videos with leaders')}</h2>
        <p>${copy('Pratinjau video dengan narasi sintetis berbahasa Inggris serta subtitle Indonesia dan Inggris.','Preview videos with synthetic English narration and Indonesian and English captions.')}</p></div>
      <div class="video-library-list">${videos.map(({file, media = file, title, summary, speaker, thumbnail, youtubeId}) => `<article class="video-story" id="episode-${file}">
        <div class="video-story-media">
          <template class="video-story-source" data-youtube-id="${esc(youtubeId || '')}"><video controls playsinline preload="none" poster="${thumbnail}" aria-labelledby="video-${file}-title">
            <source src="assets/leader-monologues/${media}.mp4" type="video/mp4">
            <track kind="captions" src="assets/leader-monologues/${media}.en.vtt" srclang="en" label="English"${lang === 'en' ? ' default' : ''}>
            <track kind="subtitles" src="assets/leader-monologues/${media}.id.vtt" srclang="id" label="Indonesia"${lang === 'id' ? ' default' : ''}>
            <a href="assets/leader-monologues/${media}.mp4">${copy('Buka video','Open video')}</a>
          </video></template>
          <button class="video-story-play" type="button" aria-haspopup="dialog" aria-label="${esc(copy('Putar video','Play video') + ': ' + title)}">
            <img src="${thumbnail}" alt="" loading="lazy" width="1672" height="941">
            <span aria-hidden="true"></span>
          </button>
        </div>
        <div class="video-story-copy">
          <h3 id="video-${file}-title">${esc(title)}</h3>
          <p>${esc(summary)}</p>
          <p class="video-story-speaker"><strong>${esc(speaker.name)}</strong><span>${copy('Video konsep', 'Concept video')}</span></p>
        </div>
      </article>`).join('')}</div>
      <dialog class="editorial-dialog leader-video-dialog" aria-labelledby="leader-video-dialog-title"><div class="editorial-dialog-head"><h2 id="leader-video-dialog-title"></h2><form method="dialog"><button type="submit" aria-label="${copy('Tutup video','Close video')}">×</button></form></div><div class="leader-video-screen"></div></dialog>
    </div></section>`;
  };

  const bindVideoLibrary = () => {
    const dialog = document.querySelector(".leader-video-dialog");
    const screen = dialog.querySelector(".leader-video-screen");
    const heading = dialog.querySelector("h2");
    document.querySelectorAll(".video-story-play").forEach(button => {
      button.addEventListener("click", () => {
        const story = button.closest(".video-story");
        const source = story.querySelector(".video-story-source");
        const id = source.dataset.youtubeId;
        heading.textContent = story.querySelector("h3").textContent;
        if (/^[A-Za-z0-9_-]{11}$/.test(id)) {
          const iframe = document.createElement("iframe");
          iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1";
          iframe.title = heading.textContent;
          iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
          iframe.allowFullscreen = true;
          screen.replaceChildren(iframe);
        } else {
          screen.replaceChildren(source.content.cloneNode(true));
        }
        dialog.showModal();
        screen.querySelector("video")?.play().catch(() => {});
      });
    });
    dialog.addEventListener("close", () => {
      if (!dialog.open) screen.replaceChildren();
    });
  };

  const shareArticle = post => {
    const base = location.protocol === 'file:'
      ? 'https://dayalima-dariel.github.io/dayalima-website-preview/'
      : location.href;
    const url = encodeURIComponent(new URL(articleUrl(post.slug), base).href);
    const title = encodeURIComponent(post.title);
    const links = [
      ['WhatsApp', 'https://wa.me/?text=' + title + '%20' + url, 'M12 2a10 10 0 0 0-8.6 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.7 14.5l-.4-.2-2 .5.6-2-.3-.4A8 8 0 0 1 12 4ZM9.2 7.5c-.3 0-.7.2-.9.5-.5.5-.7 1.1-.5 1.9.5 2.8 3.9 6 6.6 6.2.8.1 1.8-.5 2-1.1l.2-.8c0-.2-.2-.4-.4-.5l-1.9-.9c-.3-.1-.5-.1-.7.2l-.6.8c-.2.2-.4.1-.6 0-1.1-.5-2.2-1.5-2.8-2.6-.1-.2-.1-.4.1-.5l.5-.6c.2-.2.2-.4.1-.6l-.7-1.7c-.1-.2-.2-.3-.4-.3Z'],
      ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + url, 'M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.6c0-2.4 1.4-3.8 3.7-3.8 1.1 0 2.1.2 2.1.2v2.4H15c-1.2 0-1.6.8-1.6 1.6v1.9h2.7l-.4 3h-2.3v7A10 10 0 0 0 22 12Z'],
      ['X', 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title, 'M3 3h5.2l5 6.7L19 3h2.1l-7 8.1L22 21h-5.2l-5.6-7.5L4.7 21H2.5l7.7-8.9L3 3Zm3.3 1.7L17.7 19.3h1.7L8 4.7H6.3Z'],
      ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + url, 'M3.5 2h17A1.5 1.5 0 0 1 22 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 20.5v-17A1.5 1.5 0 0 1 3.5 2ZM6 9v9h3V9H6Zm1.5-4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM11 9v9h3v-4.2c0-2.4 3-2.6 3-.1V18h3v-5.1c0-4.1-4.3-4.7-6-2.7V9h-3Z'],
      ['Email', 'mailto:?subject=' + title + '&body=' + url, 'M3.5 4h17A1.5 1.5 0 0 1 22 5.5v.7l-9.3 6.2a1.3 1.3 0 0 1-1.4 0L2 6.2v-.7A1.5 1.5 0 0 1 3.5 4ZM2 8.6l8.2 5.5a3.2 3.2 0 0 0 3.6 0L22 8.6v9.9a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5V8.6Z']
    ];
    return `<nav class="article-share" aria-labelledby="article-share-title">
      <h2 id="article-share-title">${copy('Bagikan', 'Share')}</h2>
      <ul>${links.map(([name, href, icon]) => {
        const label = copy('Bagikan via ', 'Share via ') + name;
        return `<li><a href="${esc(href)}" aria-label="${label}" title="${label}"${name === 'Email' ? '' : ' target="_blank" rel="noopener noreferrer"'}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${icon}"/></svg>
        </a></li>`;
      }).join('')}</ul>
    </nav>`;
  };

  const articlePage = () => {
    const post = selectedPost();
    const author = post.author;
    const isNews = post.type === 'news';
    const featuredVideo = videos.find(video => video.speaker === author) || videos[0];
    const related = (isNews ? [...newsPosts, ...posts] : posts).filter(item => item !== post).slice(0, 3);
    return `<main class="single-post">
      <section class="inner-hero preview-detail-hero single-post-hero">
        <div class="shell hero-inner">
          ${articleBreadcrumb(post)}
          <p class="eyebrow single-post-label">${isNews ? copy('Berita contoh','Sample news') : copy('Artikel contoh','Sample article')}</p>
          <h1>${esc(post.title)}</h1>
          <ul class="single-post-meta" aria-label="${copy('Informasi artikel','Article information')}">
            <li>${author ? esc(author.name) : copy('Tim Dayalima','Dayalima Team')}</li>
            <li><time datetime="${post.published}">${post.date}</time></li>
            <li>${esc(post.cat)}</li>
          </ul>
        </div>
      </section>
      <section class="section-pad">
        <div class="shell">
          <figure class="single-post-cover">${articleCover(post, true)}</figure>
          <div class="preview-detail-layout">
            <article class="preview-prose" aria-label="${esc(post.title)}">
              <p class="single-post-intro">${esc(post.summary)}</p>
              ${post.sections.map(([id, title, body]) => `<h2 id="${id}">${esc(title)}</h2><p>${esc(body)}</p>`).join('')}
              ${post.source ? `<p><a href="${post.source}">${copy('Lihat berita aslinya', 'Read the original news story')}</a></p>` : ''}
              ${author ? `<section class="leader-author-card" aria-labelledby="leader-author-title">
                <img src="${author.photo}" alt="" width="96" height="96" loading="lazy">
                <div><h2 id="leader-author-title">${copy('Tentang penulis', 'About the author')}</h2>
                  <p class="leader-author-name"><strong>${esc(author.name)}</strong><span>${esc(author.role)}</span></p>
                  <p>${esc(author.bio)}</p>
                  <small>${copy('Artikel dan potret contoh.', 'Sample article and illustrative portrait.')}</small>
                </div>
              </section>` : ''}
            </article>
            <aside class="article-sidebar">
              <nav class="article-sidebar-card" aria-labelledby="article-contents">
                <h2 id="article-contents">${copy('Dalam artikel ini','In this article')}</h2>
                <div class="article-sidebar-cover">${articleCover(post)}</div>
                <ul class="preview-link-list">${post.sections.map(([id,title]) => `<li><a href="#${id}">${esc(title)}</a></li>`).join('')}</ul>
              </nav>
              <section class="article-sidebar-card"><h2>${copy('Video pemimpin','Leader videos')}</h2>
                <a class="article-sidebar-video-preview" href="${route.stories}#episode-${featuredVideo.file}">
                  <span class="article-sidebar-video-thumbnail"><img src="${featuredVideo.thumbnail}" alt="" loading="lazy"><span aria-hidden="true">▶</span></span>
                  <strong>${esc(featuredVideo.title)}</strong>
                </a>
                <a class="article-sidebar-video" href="${route.stories}#video-library">${copy('Lihat kumpulan video','Explore the video library')}</a>
              </section>
            </aside>
          </div>
          ${shareArticle(post)}
        </div>
      </section>
      <section class="section-pad section-warm" aria-labelledby="related-posts"><div class="shell">
        <h2 class="perspectives-heading" id="related-posts">${copy('Artikel terkait','Related articles')}</h2>
        <div class="preview-card-grid related-post-grid">
          ${related.map(item => `<article class="preview-card"><div class="preview-cover">${articleCover(item)}</div>
            <div class="preview-card-content"><p class="preview-meta">${esc(item.cat)}</p><h3>${esc(item.title)}</h3>
              <p>${esc(item.summary)}</p><a class="cta cta-primary" href="${articleUrl(item.slug)}">${copy('Baca artikel','Read article')}<span class="preview-sr"> — ${esc(item.title)}</span></a>
            </div></article>`).join('')}
        </div>
      </div></section>
      ${renderCallout(copy('Ingin membahas kebutuhan tim Anda?', 'Want to discuss what your team needs?'),
        `<a class="cta cta-primary" data-inquiry-topic="leadership" href="${route.inquiry}?topic=leadership#inquiry-form">${copy('Diskusikan kebutuhan Anda','Discuss your needs')}</a>`)}
    </main>`;
  };

  const bindForms = () => {
    document.querySelector('[data-contact-preview]')?.addEventListener('submit', event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const text = [form.get('message'), '', [form.get('firstName'), form.get('lastName')].join(' '), form.get('email'), form.get('phone')].join('\n');
      location.href = 'mailto:info@dayalima.com?subject=' + encodeURIComponent(form.get('topic')) + '&body=' + encodeURIComponent(text);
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

  return { jobCards, jobPage, articlePage, articleTitle: () => selectedPost().title, articleCards, contactForm, officeMap, mapsLink, bindForms, bindVideoLibrary };
};
