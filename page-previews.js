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
      bio: copy('Dariel menulis tentang cara manajer menggunakan hasil asesmen untuk menentukan prioritas pengembangan tim.', 'Dariel writes about how managers use assessment results to set team development priorities.')
    },
    arif: {
      name: 'Muhammad Dariel Fadli', role: copy('Penulis contoh', 'Sample author'),
      photo: 'assets/leader-insights/cover-umpan-balik.webp', coverPosition: 41,
      bio: copy('Dariel menulis tentang pengembangan manajer, dengan fokus pada umpan balik dan kebiasaan belajar di tempat kerja.', 'Dariel writes about manager development, with a focus on feedback and learning habits at work.')
    },
    maya: {
      name: 'Muhammad Dariel Fadli', role: copy('Penulis contoh', 'Sample author'),
      photo: 'assets/leader-insights/cover-hasil-belajar.webp', coverPosition: 19,
      bio: copy('Dariel menulis tentang cara manajer mendampingi tim menerapkan keterampilan baru dalam pekerjaan sehari-hari.', 'Dariel writes about how managers help teams apply new skills in their day-to-day work.')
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

  const publicationDate = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'id-ID', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
  const dateLabel = date => publicationDate.format(new Date(date));
  const maharani = {
    name: 'Dr. Maharani Syahratu Kertapati',
    role: 'Future of Work Group Head, Daya Dimensi Indonesia',
    photo: 'assets/leader-insights/maharani-syahratu.webp',
    coverPosition: 24,
    isInterviewee: true,
    bio: copy('Maharani meneliti pengaruh impresi awal asesor terhadap akurasi penilaian dalam assessment center. Publikasi Daya Dimensi Indonesia membahas hasil riset doktoralnya di Fakultas Psikologi Universitas Indonesia.', 'Maharani studied how assessors’ first impressions affect the accuracy of assessment center evaluations. Daya Dimensi Indonesia’s publication discusses her doctoral research at the Faculty of Psychology, Universitas Indonesia.')
  };
  const officialPosts = (window.dayalimaOfficialPublications || []).map(item => {
    if (item.slug === 'first-assessment-center-research-indonesia') return {
      ...item,
      author: maharani,
      publisher: 'Daya Dimensi Indonesia Team',
      lang: 'id',
      title: 'Enam Tahun Meneliti “Firasat”: Bagaimana Satu Disertasi Mengubah Cara Indonesia Memilih Pemimpin',
      coverTitle: copy('Riset Assessment Center', 'Assessment Center Research'),
      source: 'https://dayadimensi.id/articles/bagaimana-satu-disertasi-mengubah-cara-indonesia-memilih-pemimpin/',
      summary: copy(...item.summary),
      published: '2026-01-21',
      date: dateLabel('2026-01-21'),
      cat: 'Leader Insights',
      official: true,
      sections: [],
    };
    const published = copy(...item.published);
    const source = copy(...item.source);
    return {
      ...item,
      title: copy(...item.title),
      summary: copy(...item.summary),
      source, published,
      date: dateLabel(published),
      official: true,
      isEventRecap: Boolean(item.eventDate),
      cat: item.eventDate ? copy('Liputan acara', 'Event recap') : copy('Artikel Dayalima', 'Dayalima Articles'),
      sections: [],
    };
  });
  const eventNews = (window.dayalimaEventRecaps || []).filter(item => item.description).map(item => ({
    slug: item.slug, type: 'news', isEventRecap: !item.agendaOnly, agendaOnly: item.agendaOnly,
    published: item.date, title: item.title, date: dateLabel(item.date),
    cat: item.agendaOnly ? copy('Arsip agenda', 'Event listing') : copy('Liputan acara', 'Event recap'),
    photo: item.poster, illustration: item.illustration, source: item.url, imageFocus: item.imageFocus,
    summary: copy(...item.description),
    sections: [],
  }));
  const sampleNews = [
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
  const komalJawad = {
    name: 'Komal Jawad',
    profile: 'https://www.linkedin.com/in/komal-jawad/',
    photo: 'assets/leader-insights/komal-jawad.jpg',
    coverPosition: 25,
    role: copy('Direktur Unit Bisnis, Dayainara', 'Business Unit Director, Dayainara'),
    bio: copy('Komal mendampingi organisasi dalam merancang struktur, mengembangkan talenta, dan memperkuat pengelolaan kinerja. Ia juga mendirikan Komal’s HR Clinic.', 'Komal advises organizations on organizational design, talent development, and performance management. She also founded Komal’s HR Clinic.')
  };
  const komalInsights = [
    {
      slug: 'karakter-dan-kinerja',
      author: komalJawad,
      cat: 'Leader Insights',
      published: '2026-04-25', date: copy('25 April 2026', '25 April 2026'),
      source: 'https://www.linkedin.com/pulse/character-shifts-accelerate-performance-just-careers-komal-jawad-goj5c/',
      title: "Character shifts that accelerate performance (not just careers)",
      coverTitle: copy('Karakter dan kinerja', 'Character and performance'),
      summary: copy('Komal Jawad mengajak pemimpin memperhatikan kebiasaan kerja yang membuat kinerja tim bertahan dari waktu ke waktu.', 'Komal Jawad asks leaders to pay attention to the everyday habits that help teams sustain performance.'),
      manuscript: [
        ["p","Performance management isn’t just about goals, KPIs, or ratings."],
        ["p","At its core, it’s about who we are while we pursue results. Competence may get you noticed… but character is what sustains performance."],
        ["h2","The truth we don’t say enough","character"],
        ["p","In many organizations, performance is treated as:"],
        ["ul",["A process","A system","A cycle"]],
        ["p","But the real driver of performance sits beneath all of that:"],
        ["p","Character: Your ability to take ownership, stay curious, step up, and grow. These are not technical skills. They are character choices."],
        ["p","And over time, they define your trajectory more than any KPI ever will."],
        ["h2","Four-character shifts that transform performance","four-shifts"],
        ["h3","1. From “How can I?” → “What can I do?”","take-action"],
        ["p","High performers don’t get stuck in uncertainty. They move into action."],
        ["p","They don’t avoid:"],
        ["ul",["the longer route","the harder path","the extra effort"]],
        ["p","They understand something simple: Growth lives in effort, not convenience."],
        ["p","In performance management, this is the difference between:"],
        ["p","waiting for clarity"],
        ["p","vs"],
        ["p","creating progress"],
        ["h3","2. From “I know enough” → “I don’t know.”","keep-learning"],
        ["p","Strong performers are not the ones with all the answers. They are the ones willing to question themselves."],
        ["p","They:"],
        ["ul",["ask for help","stay open","remain learners, even at senior levels"]],
        ["p","Confidence isn’t about knowing everything. It’s about being secure enough to keep learning."],
        ["p","This is what builds adaptive performance in today’s world."],
        ["h3","3. From “This isn’t my job” → “How can I be of service?”","be-of-service"],
        ["p","This is where performance shifts from individual contribution → organizational impact."],
        ["p","People with strong character:"],
        ["ul",["think beyond their title","step into gaps","contribute where it matters"]],
        ["p","And this is exactly what leaders notice. Not just what you deliver, but how you show up beyond your role."],
        ["p","In high-performing cultures, this mindset fuels:"],
        ["ul",["collaboration","ownership","trust"]],
        ["h3","4. From “This isn’t my mistake” → “This is my mistake.”","take-ownership"],
        ["p","Ownership is the foundation of credibility. When things go wrong, strong performers:"],
        ["ul",["acknowledge","apologize","fix"]],
        ["p","No deflection. No blame because they understand: Accountability builds trust. And trust drives performance."],
        ["h2","Why this matters for performance management","performance-management"],
        ["p","We often design performance systems around:"],
        ["ul",["goals","metrics","reviews"]],
        ["p","But systems alone don’t create performance."],
        ["p","People do and people perform at their best when:"],
        ["ul",["they take ownership","they stay curious","they step up","they act with integrity"]],
        ["p","This is where character meets performance."],
        ["h2","The shift organizations need to make","organizational-shift"],
        ["p","If we want better performance outcomes, we must go beyond:"],
        ["p","❌ measuring results"],
        ["p","and start"],
        ["p","✅ shaping behaviors and character"],
        ["p","That means:"],
        ["ul",["rewarding ownership, not just outcomes","recognizing effort, not just achievement","building cultures where it’s safe to say “I don’t know”","encouraging contribution beyond job descriptions"]],
        ["p","Because in the long run:"],
        ["p","Character shapes consistency | Character builds trust | Character sustains performance."],
        ["h2","Final thought","final-thought"],
        ["p","Your character shapes your future."],
        ["p","Competence will take you far, but character determines how far you stay there."],
        ["p","And in performance management, that’s where true growth happens."],
        ["p","As leaders and professionals, it’s worth reflecting:"],
        ["p","Are we only managing performance or are we shaping character?"],
        ["p","Take a moment to consider:"],
        ["ul",["Which of these shifts are visible in your teams today?","Which ones need to be intentionally built into your culture?"]],
        ["p","Sustainable performance is not driven by systems alone; it is driven by the character of the people within them."],
        ["p","If this perspective resonates, I’d welcome your thoughts on how you are embedding character into performance within your organization."],
        ["p","#PerformanceManagement #Leadership #OrganizationalDevelopment #HRStrategy #TalentManagement #LeadershipDevelopment #FutureOfWork #PeopleAndCulture #CareerGrowth"]
      ]
    },
    {
      slug: 'gaji-dan-tunjangan',
      author: komalJawad,
      cat: 'Leader Insights',
      published: '2025-10-03', date: copy('3 Oktober 2025', '3 October 2025'),
      source: 'https://www.linkedin.com/pulse/high-salary-comprehensive-benefits-what-truly-matters-komal-jawad-8kgqc/',
      title: "High Salary or Comprehensive Benefits: What Truly Matters in Total Remuneration?",
      coverTitle: copy('Gaji dan tunjangan', 'Pay and benefits'),
      summary: copy('Komal Jawad membahas cara menilai tawaran kerja dengan melihat keseluruhan paket kompensasi dan kecocokannya dengan kebutuhan Anda.', 'Komal Jawad looks at how to assess a job offer by weighing the full compensation package against your needs.'),
      manuscript: [
        ["p","When evaluating a job offer, the base salary is always the number that first draws the eye, but ignoring the hidden value of comprehensive benefits can be a huge mistake when considering your options. Is the higher paycheck always the smarter financial move, or does superior health coverage, retirement matching, and paid time off offer greater total remuneration? Let's break down the true cost and reward of your next career decision."],
        ["h2","1. What Is Total Remuneration?","total-remuneration"],
        ["p","Total Remuneration refers to the entire pay package an employee receives in exchange for their services. This includes both Fixed & Variable Pay, and other benefits tied to overall contributions."],
        ["p","While Fixed Pay is described as the monthly base salary & the allowances, Variable Pay describes the monthly/quarterly/semi-annual or annual bonuses and/or incentives paid depending on the policy of the company. All money and/or cash paid by the company to the employee is then known as Direct Compensation."],
        ["p","Benefits in cash or kind (e.g., car, housing, insurance) also form part of total remuneration. This along with any other non-cash benefit is known as Indirect Compensation."],
        ["p","In short, total Remuneration includes all Direct and Indirect Compensation."],
        ["h3","Breaking Down Direct Compensation","direct-compensation"],
        ["p","All money paid directly to an employee for their labor is referred to as Direct Compensation. This includes:"],
        ["h3","1. Base Salary","base-salary"],
        ["p","A well-structured base salary forms the foundation of a remuneration package. It should be fair, competitive, and aligned with industry standards based on both internal & external factors"],
        ["p","Internal Factors: Organizational strategy, business life cycle, people strategy, culture & leadership, experience, skills, industry standards, job complexity, and location."],
        ["p","External Factors: Economy, society, labor market, AI & tech and compliance, industry benchmarking and salary surveys."],
        ["p","2. Performance Based Incentive and Bonuses: Performance-based incentives and bonuses can be both individual as well as team-based and can be both short-term vs. long-term incentives. Short-term incentives include annual performance bonuses and sales commissions, whereas Long-term incentives include profit-sharing and executive bonuses."],
        ["p","3. Equity and Stock Options: Equity and stock-options are typically used in startups and growth-stage companies to attract and retain talent."],
        ["h3","Breaking Down Indirect Compensation","indirect-compensation"],
        ["p","Indirect Compensation refers to all the non-cash parts of compensation that supports the employee’s overall well-being. This includes:"],
        ["p","Benefits and Perks that enhance job satisfaction: Benefits such as health insurance, retirement plans, wellness programs, flexible work arrangements, paid leave, and childcare support."],
        ["h3","Non-Monetary Rewards and Recognition","non-monetary-rewards"],
        ["p","Benefits such as career development opportunities: Training programs, mentorship, leadership development, and tuition reimbursement."],
        ["p","When you add up the costs, indirect benefits can equal 20–40% of your salary, a huge part of your total rewards."],
        ["h2","2. Why Salary vs. Benefits Isn’t a Simple Choice","salary-and-benefits"],
        ["p","Overall, it is about you and your circumstances."],
        ["p","What may be more important for one person in total remuneration may not be as important to another."],
        ["p","Someone may prefer standard salary and comprehensive insurance over no or limited insurance. Others may prefer limited or no insurance but higher cash/salary upfront so they can purchase their own insurance based on their needs."],
        ["p","What truly matters in a total remuneration package is a combination of both high salary and comprehensive benefits as they are equally important for attracting, engaging, and retaining talent. Ultimately, the most effective total compensation packages address all the employee's needs, ensuring both current needs and future aspirations are covered."],
        ["h3","Generational Preferences in Total Remuneration","generational-preferences"],
        ["p","Different generations weigh salary and benefits differently. While base salary remains critical, comprehensive benefits are increasingly valued across all generations, with preferences shifting by age."],
        ["p","Gen Z seeks competitive salaries but also values development opportunities, mentoring, and a well-rounded total rewards package."],
        ["p","Millennials often trade higher pay for better health, wellness, and work-life balance benefits."],
        ["p","Gen X emphasizes work-life balance and family-focused benefits like health insurance with family coverage, mental health services, and comprehensive healthcare plans that address preventive care."],
        ["p","Baby Boomers often value comprehensive health and retirement plans most highly along with benefits that offer long-term stability and security."],
        ["p","Modern total compensation strategies now focus on holistic packages including health, wellness, professional development, and flexible work arrangements to attract and retain talent across the multigenerational workforce."],
        ["h2","3. How to Decide What’s Right for You","how-to-decide"],
        ["p","Consider what aspects of a package are most important for your family's financial stability, health, and overall well-being."],
        ["p","Understand that some companies may not offer a huge salary but compensate with other valuable benefits, like strong health coverage or more flexible work options. Think about long-term goals, such as saving for retirement or providing for children, and how the compensation package supports these aims."],
        ["p","Here are three steps to evaluate your options:"],
        ["p","Calculate Total Compensation: Look beyond the base salary and determine the monetary value of the employer-provided insurance and other benefits. Look at the total rewards package. This includes calculating the cost of both direct and indirect compensation. A “lower salary” job may actually be worth more once benefits are factored in."],
        ["p","Assess your current and future needs: Ask yourself: What matters for your current lifestyle? Health? Flexibility? Long-term savings? For example, parents may prioritize family health coverage, while younger employees may value cash and development opportunities."],
        ["p","Compare Offers Holistically: Evaluate packages by considering the entire compensation package, not just the base pay. Compare full packages side by side. Sometimes the offer with a slightly lower salary provides greater financial stability, growth, and peace of mind."],
        ["h2","4. The Bottom Line","bottom-line"],
        ["p","When it comes to total remuneration, the choice isn’t salary vs. benefits. The best packages combine both, striking a good balance ensuring immediate financial rewards while also securing your wellbeing, growth, and future."],
        ["p","The key is to understand your priorities and calculate the full picture before making a decision."],
        ["h2","5. Over to you:","over-to-you"],
        ["p","If you had to choose, would you take a higher salary with minimal benefits or a standard salary with comprehensive coverage and perks?"],
        ["p","Share your thoughts: I’d love to hear how you evaluate compensation packages."]
      ]
    }
  ];
  const officialArticles = officialPosts.filter(post => post.type === 'article' && !post.author);
  const newsPosts = [...eventNews, ...officialPosts.filter(post => post.type === 'news')]
    .sort((a, b) => b.published.localeCompare(a.published));
  const allPosts = [...officialArticles, ...newsPosts, ...komalInsights, ...officialPosts.filter(post => post.author), ...posts.filter(post => post.author)];
  const languageFile = (name) => name + (lang === 'en' ? '-en' : '') + '.html';
  const jobUrl = (slug) => languageFile('job') + '?role=' + encodeURIComponent(slug);
  const articleUrl = slug => route.article + '?post=' + encodeURIComponent(slug);
  const articleImage = post => post.author?.photo || post.photo || 'assets/revamp-content/' + post.image;
  const articleCover = (post, eager = false) => {
    if (post.isEventRecap && !post.photo) return `<div class="event-news-cover"><div class="eyebrow">Dayalima News</div><strong>${esc(post.title)}</strong></div>`;
    const portrait = post.imageFocus === 'portrait';
    const image = `<img${portrait ? ' class="publication-portrait"' : ''} src="${articleImage(post)}" alt="${portrait ? 'Prikanti Isswandhani' : ''}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
    if (post.illustration || (post.type === 'news' && !post.photo)) return `<div class="news-preview-image">${image}<span>${copy('Ilustrasi editorial', 'Editorial illustration')}</span></div>`;
    return post.author ? `<div class="leader-post-cover" style="--leader-cover-position: ${post.author.coverPosition}%">${image}<div class="leader-post-cover-copy" aria-hidden="true">
      <span>Leader Insights</span><strong>${esc(post.coverTitle || post.title)}</strong><span>${esc(post.author.name)}</span>
    </div></div>` : image;
  };
  const selectedPost = () => {
    const slug = new URLSearchParams(location.search).get('post');
    return [...allPosts, ...posts, ...sampleNews].find(post => post.slug === slug) || officialArticles[0] || posts[0];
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
    const pageLink = (number, direction, label) => {
      const attrs = `class="pagination-arrow" data-direction="${direction}"`;
      if (number < 1 || number > pageCount) return `<span ${attrs} aria-hidden="true" aria-disabled="true"></span>`;
      const query = new URLSearchParams();
      for (const key of ['page', 'news-page', 'insights-page']) {
        const value = Number(params.get(key));
        if (key !== pageParam && Number.isSafeInteger(value) && value > 1) query.set(key, value);
      }
      if (number > 1) query.set(pageParam, number);
      const search = query.size ? '?' + query : '';
      return `<a href="${route.stories}${search}#${id}" ${attrs} aria-label="${label}"></a>`;
    };
    const pagination = pageCount > 1 ? `<nav class="article-pagination pagination-control" aria-label="${copy('Halaman','Pages')} · ${title}">
      ${pageLink(page - 1, 'previous', copy('Halaman sebelumnya','Previous page'))}
      <span class="pagination-status" aria-current="page">${page} / ${pageCount}</span>
      ${pageLink(page + 1, 'next', copy('Halaman berikutnya','Next page'))}
    </nav>` : '';
    return `<section class="section-pad perspectives-section ${surface}" id="${id}" aria-labelledby="${id}-title"><div class="shell">
      <h2 class="perspectives-heading" id="${id}-title">${title}</h2>
      ${intro ? `<p class="perspectives-section-intro">${esc(intro)}</p>` : ''}
      <div class="preview-card-grid article-card-grid">${cards.slice((page - 1) * pageSize, page * pageSize).map(article => `<article class="preview-card">
        <div class="preview-cover">${articleCover(article)}</div>
        <div class="preview-card-content"><p class="preview-meta">${article.author ? esc(article.author.name) : esc(article.cat)} · ${article.date}</p><h3${article.lang || article.manuscript ? ` lang="${article.lang || 'en'}"` : ''}>${esc(article.title)}</h3><p>${esc(article.summary)}</p>
        <a class="cta cta-primary" href="${esc(article.url)}">${readLabel}<span class="preview-sr"> — ${esc(article.title)}</span></a></div>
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
      intro: copy('Tulisan para pemimpin tentang pekerjaan, kinerja, dan karier.', 'Perspectives from leaders on work, performance, and careers.'),
      pageParam: 'insights-page', readLabel: copy('Baca tulisan', 'Read insight')
    });
    const newsletterTitle = copy('Ikuti kabar Dayalima', 'Keep up with Dayalima');
    const newsletter = `<section id="newsletter" class="section-pad article-newsletter" aria-labelledby="newsletter-title"><div class="shell">
      <div><p class="eyebrow">Newsletter</p><h2 id="newsletter-title">${newsletterTitle}</h2><p>${copy('Ikuti tulisan terbaru tentang strategi SDM, pengembangan pemimpin, dan agenda Dayalima.', 'Get updates on people strategy, leadership development, and Dayalima events.')}</p></div>
      <form class="article-newsletter-action" data-newsletter-preview>
        <label for="newsletter-email">${copy('Alamat email', 'Email address')}</label>
        <div class="article-newsletter-fields">
          <input id="newsletter-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="nama@example.com" aria-describedby="newsletter-note" required>
          <button class="cta cta-primary" type="submit">${copy('Langganan', 'Subscribe')}</button>
        </div>
        <small id="newsletter-note">${copy('Kirim permintaan melalui aplikasi email Anda.', 'Send your request through your email app.')}</small>
      </form>
    </div></section>`;
    return `<main>${hero}${articleSection}${newsletter}${newsSection}${leaderSection}${videoLibrary()}</main>`;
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

  const workshopDiscussion = (workshop) => `
    <section aria-label="${copy('Pembahasan workshop', 'Workshop discussion')}">
      <p class="single-post-intro">${esc(copy(...workshop.intro))}</p>
      ${workshop.sections.map(([idTitle, enTitle, idBody, enBody]) => `
        <h2>${esc(copy(idTitle, enTitle))}</h2><p>${esc(copy(idBody, enBody))}</p>
      `).join('')}
    </section>`;

  const workshopFaq = (workshop) => `
    <section aria-labelledby="workshop-faq-title">
      <h2 id="workshop-faq-title">FAQ</h2>
      ${workshop.faq.map(([idQuestion, enQuestion, idAnswer, enAnswer]) => `
        <h3>${esc(copy(idQuestion, enQuestion))}</h3><p>${esc(copy(idAnswer, enAnswer))}</p>
      `).join('')}
    </section>`;

  const articlePage = () => {
    const post = selectedPost();
    const author = post.author;
    const isNews = post.type === 'news';
    const manuscript = post.manuscript;
    const workshop = window.dayalimaWorkshopDiscussions?.[post.slug];
    const originals = window.dayalimaPublicationManuscripts?.[post.slug];
    const original = originals && (originals[lang] || originals.id || originals.en);
    const sourceLanguage = original?.language;
    const originalNotice = sourceLanguage === lang ? '' : sourceLanguage === 'en'
      ? copy('Naskah asli tersedia dalam bahasa Inggris.', 'Original text in English.')
      : copy('Naskah asli tersedia dalam Bahasa Indonesia.', 'Original text in Indonesian.');
    const articleBody = original
      ? `<div class="original-publication" lang="${sourceLanguage}">${original.html}</div>`
      : manuscript
      ? `<div class="article-manuscript" lang="en">${manuscript.map(([tag, content, id], index) => {
        if (tag === 'ul') return `<ul>${content.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
        if (tag === 'h2' || tag === 'h3') return `<${tag} id="${esc(id)}">${esc(content)}</${tag}>`;
        return `<p${index === 0 ? ' class="single-post-intro"' : ''}>${esc(content)}</p>`;
      }).join('')}</div>`
      : `<p class="single-post-intro">${esc(post.summary)}</p>
        ${post.sections.map(([id, title, body]) => `<h2 id="${id}">${esc(title)}</h2><p>${esc(body)}</p>`).join('')}`;
    const related = (author ? allPosts.filter(item => item.author) : isNews ? newsPosts : officialArticles)
      .filter(item => item !== post).slice(0, 3);
    return `<main class="single-post">
      <section class="inner-hero preview-detail-hero single-post-hero">
        <div class="shell hero-inner">
          ${articleBreadcrumb(post)}
          <p class="eyebrow single-post-label">${author ? 'Leader Insights' : post.official || post.isEventRecap || post.agendaOnly ? esc(post.cat) : isNews ? copy('Berita contoh','Sample news') : copy('Artikel contoh','Sample article')}</p>
          <h1${post.lang || manuscript ? ` lang="${post.lang || 'en'}"` : ''}>${esc(post.title)}</h1>
          <ul class="single-post-meta" aria-label="${copy('Informasi artikel','Article information')}">
            <li>${esc(post.publisher || author?.name || copy('Tim Dayalima','Dayalima Team'))}</li>
            <li><time datetime="${post.published}">${post.date}</time></li>
            <li>${esc(post.cat)}</li>
          </ul>
        </div>
      </section>
      <section class="section-pad">
        <div class="shell">
          <figure class="single-post-cover${post.imageFocus === 'portrait' ? ' is-portrait-cover' : ''}">${articleCover(post, true)}${post.imageFocus === 'portrait' ? `<figcaption>${copy('Prikanti Isswandhani, pembicara Dayalima Speedcamp. Foto dari halaman resmi acara.', 'Prikanti Isswandhani, Dayalima Speedcamp speaker. Photo from the official event page.')}</figcaption>` : ''}</figure>
          <div class="single-post-reading">
            ${!workshop && original && originalNotice ? `<p class="publication-language">${originalNotice}</p>` : ''}
            <article class="preview-prose" aria-label="${esc(post.title)}">
              ${workshop ? workshopDiscussion(workshop) : ''}
              ${workshop && original ? `<h2>${copy('Agenda resmi', 'Original programme')}</h2>${originalNotice ? `<p class="publication-language">${originalNotice}</p>` : ''}` : ''}
              ${articleBody}
              ${workshop ? workshopFaq(workshop) : ''}
            </article>
            <div class="single-post-notes">
              ${manuscript && lang === 'id' ? '<p>Artikel ini tersedia dalam bahasa Inggris.</p>' : ''}
              ${post.eventDate ? `<p>${copy('Tanggal acara', 'Event date')}: <time datetime="${post.eventDate}">${dateLabel(post.eventDate)}</time></p>` : ''}
              ${post.isEventRecap ? `<p><a class="cta cta-primary" href="${languageFile('events')}#upcoming-events">${copy('Lihat agenda berikutnya','Explore upcoming events')}</a></p>` : ''}
              ${post.source ? `<p><a href="${esc(post.source)}">${manuscript ? copy('Sumber publikasi di LinkedIn', 'Original publication on LinkedIn') : post.agendaOnly ? copy('Lihat pengumuman resmi', 'View the original announcement') : copy('Baca publikasi asli', 'Read the original publication')}${lang === 'id' && post.source.includes('/en/articles/') ? ' (English)' : ''}</a></p>` : ''}
              ${author ? `<section class="leader-author-card" aria-labelledby="leader-author-title">
                <img src="${author.photo}" alt="" width="96" height="96" loading="lazy">
                <div><h2 id="leader-author-title">${author.isInterviewee ? copy('Tentang narasumber', 'About the interviewee') : copy('Tentang penulis', 'About the author')}</h2>
                  <p class="leader-author-name"><strong>${esc(author.name)}</strong><span>${esc(author.role)}</span></p>
                  <p class="leader-author-bio">${esc(author.bio)}</p>
                  ${author.profile ? `<p><a href="${esc(author.profile)}">${copy('Lihat profil di LinkedIn', 'View LinkedIn profile')}</a></p>` :
                    author.isInterviewee ? '' : `<small>${copy('Artikel dan potret contoh.', 'Sample article and illustrative portrait.')}</small>`}
                </div>
              </section>` : ''}
            </div>
          </div>
          ${shareArticle(post)}
        </div>
      </section>
      <section class="section-pad section-warm" aria-labelledby="related-posts"><div class="shell">
        <h2 class="perspectives-heading" id="related-posts">${copy('Artikel terkait','Related articles')}</h2>
        <div class="preview-card-grid related-post-grid">
          ${related.map(item => `<article class="preview-card"><div class="preview-cover">${articleCover(item)}</div>
            <div class="preview-card-content"><p class="preview-meta">${esc(item.cat)}</p><h3${item.lang ? ` lang="${item.lang}"` : ''}>${esc(item.title)}</h3>
              <p>${esc(item.summary)}</p><a class="cta cta-primary" href="${articleUrl(item.slug)}">${copy('Baca artikel','Read article')}<span class="preview-sr"> — ${esc(item.title)}</span></a>
            </div></article>`).join('')}
        </div>
      </div></section>
      ${renderCallout(copy('Ingin membahas kebutuhan tim Anda?', 'Want to discuss what your team needs?'),
        `<a class="cta cta-primary" data-inquiry-topic="leadership" href="${route.inquiry}?topic=leadership#inquiry-form">${copy('Diskusikan kebutuhan Anda','Discuss your needs')}</a>`)}
    </main>`;
  };

  const bindForms = () => {
    document.querySelector('[data-newsletter-preview]')?.addEventListener('submit', event => {
      event.preventDefault();
      const email = event.currentTarget.elements.email.value.trim();
      const subject = copy('Permintaan berlangganan newsletter Dayalima', 'Dayalima newsletter subscription request');
      const body = copy('Mohon daftarkan alamat email ini ke newsletter Dayalima.', 'Please subscribe this email address to the Dayalima newsletter.');
      location.href = 'mailto:info@dayalima.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body + '\n\n' + email);
    });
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
