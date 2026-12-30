(() => {
  const english = document.documentElement.lang === 'en';
  const page = document.body.dataset.page || 'home';
  const copy = (id, en) => english ? en : id;
  const file = (name, useEnglish = english) => name + (useEnglish ? '-en' : '') + '.html';
  const home = copy('index.html', 'en.html');
  const richard = 'richard-barrett.html?lang=' + copy('ina', 'en');
  const contact = file('contact');
  const alternateLanguage = copy('en', 'id');
  const alternateLabel = copy('EN', 'ID');
  const currentLanguage = copy('id', 'en');
  const filename = location.pathname.split('/').pop();
  let alternate = copy('en.html', 'index.html');
  if (page === 'richard') {
    alternate = 'richard-barrett.html?lang=' + copy('en', 'ina');
  } else if (page !== 'home' && filename?.endsWith('.html')) {
    const base = filename.replace(/(?:-en)?\.html$/, '');
    alternate = file(base, !english) + location.search;
  }
  alternate += location.hash;

  const label = {
    about: copy('Tentang Dayalima', 'About Dayalima'),
    solutions: copy('Solusi kami', 'Solutions'),
    ecosystem: copy('Ekosistem', 'Ecosystem'),
    business: copy('Bisnis Dayalima', 'Dayalima businesses'),
    career: copy('Karier', 'Careers'),
    events: copy('Agenda', 'Events'),
    contact: copy('Hubungi Dayalima', 'Contact Dayalima'),
  };
  const ecosystem = [
    [file('business'), label.business],
    [file('aliansi5'), 'Strategic Alliance'],
    [file('social-impact'), 'Social Impact'],
  ];
  const businesses = [
    ['daya-dimensi-indonesia', 'Daya Dimensi Indonesia'],
    ['dayainara', 'Dayainara'],
    ['dayalima-recruitment', 'Dayalima Recruitment'],
    ['daya-mahir-insani', 'Daya Mahir Insani'],
    ['daya-talenta-global', 'Daya Talenta Global'],
    ['klob', 'Klob'],
  ];
  const explore = [
    [file('about'), label.about],
    [file('solutions'), copy('Solusi', 'Solutions')],
    [file('business'), label.ecosystem],
    ...ecosystem.slice(1),
    [richard, 'Global Collaboration'],
    [file('articles'), copy('Artikel &amp; Berita', 'Articles &amp; News')],
    [file('events'), label.events],
    [file('career'), label.career],
    [contact, label.contact],
    [file('whistleblowing'), 'Whistleblowing'],
  ];
  const escape = (value) => value.replace(/[&"<>]/g, char => ({
    '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;'
  })[char]);
  const list = (items) => items.map(([url, name]) => `<li><a href="${url}">${name}</a></li>`).join('');
  const brand = (eager = false) => `<a class="brand" href="${home}" aria-label="${copy('Beranda Dayalima', 'Dayalima home')}">
    ${eager ? '<img class="dayalima-logo dayalima-logo-color" src="assets/brand/Logo-Dayalima.png" alt="" decoding="async">' : ''}
    <img class="dayalima-logo dayalima-logo-white" src="assets/brand/Logo-Dayalima-White.png" alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
  </a>`;
  const dropdown = (name, items, id) => `<div class="nav-dropdown">
    <button class="dropdown-toggle" type="button" aria-expanded="false" aria-controls="${id}">${name}<span class="dropdown-caret" aria-hidden="true"></span></button>
    <div class="dropdown-menu" id="${id}">${items.map(([url, text]) => `<a href="${url}">${text}</a>`).join('')}</div>
  </div>`;
  const flag = lang => `<img class="language-flag" src="assets/flag-${lang === 'id' ? 'indonesia' : 'united-kingdom'}.svg" alt="" width="24" height="16">`;
  const languageName = lang => lang === 'id' ? 'Bahasa Indonesia' : 'English';
  const languageSwitch = `<div class="nav-dropdown language-switch">
    <button class="dropdown-toggle language-trigger" type="button" aria-expanded="false" aria-controls="site-nav-language" aria-label="${copy('Pilih bahasa. Bahasa saat ini', 'Choose language. Current language')}: ${languageName(currentLanguage)}">
      ${flag(currentLanguage)}<span class="language-trigger-label" aria-hidden="true">${languageName(currentLanguage)}</span><span class="dropdown-caret" aria-hidden="true"></span>
    </button>
    <div class="dropdown-menu language-options" id="site-nav-language">
      ${['id', 'en'].map(lang => lang === currentLanguage
        ? `<span class="language-choice is-current" lang="${lang}" aria-current="true">${flag(lang)}${languageName(lang)}</span>`
        : `<a class="language-choice" href="${escape(alternate)}" lang="${alternateLanguage}">${flag(lang)}${languageName(lang)}</a>`).join('')}
    </div>
  </div>`;
  const header = `<header class="topbar site-header">
    ${brand(true)}
    <nav id="home-nav" aria-label="${copy('Navigasi utama', 'Main navigation')}">
      <a href="${file('solutions')}">${label.solutions}</a>
      ${dropdown(label.ecosystem, ecosystem, 'site-nav-ecosystem')}
      ${dropdown(label.about, [
        [file('about'), copy('Cerita kami', 'Our story')],
        [file('career'), label.career],
      ], 'site-nav-about')}
      <a href="${file('articles')}"${page === 'stories' ? ' aria-current="page"' : page === 'article' ? ' aria-current="location"' : ''}>${copy('Artikel', 'Articles')}</a>
      <a href="${file('events')}"${page === 'events' ? ' aria-current="page"' : ''}>${label.events}</a>
      <a class="nav-feature" href="${richard}"${page === 'richard' ? ' aria-current="page"' : ''}>Global Collaboration</a>
      <a class="cta cta-primary" href="${contact}">${label.contact}</a>
      ${languageSwitch}
    </nav>
    <button class="mobile-menu" type="button" aria-label="${copy('Menu navigasi', 'Navigation menu')}" aria-expanded="false" aria-controls="home-nav">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
  </header>`;

  const footer = `<footer class="footer site-footer" id="contact"><div class="site-footer-inner">
    <div class="footer-top">
      <div class="footer-about">${brand()}<p>${copy('Dayalima mendampingi organisasi di Indonesia untuk merekrut talenta, mengembangkan pemimpin, dan memperkuat kinerja tim.', 'Dayalima works with organizations in Indonesia to hire talent, develop leaders, and strengthen team performance.')}</p></div>
      <div><h4>${copy('Jelajahi', 'Explore')}</h4><ul>${list(explore)}</ul></div>
      <div><h4>${label.business}</h4><ul>${list(businesses.map(([id, name]) => [file('business') + '#' + id, name]))}</ul></div>
      <div><h4>${copy('Hubungi kami', 'Contact us')}</h4>
        <div class="footer-contact">
          <a class="footer-contact-link" href="tel:+6281289525949"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 3h4l2 5-2.4 2a14 14 0 0 0 5.4 5.4l2-2.4 5 2v4c0 1-1 2-2 2A16 16 0 0 1 3 5c0-1 1-2 2-2Z" stroke-linejoin="round"/></svg><span>+62 812 8952 5949</span></a>
          <a class="footer-contact-link" href="mailto:info@dayalima.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6" stroke-linejoin="round"/></svg><span>info@dayalima.com</span></a>
          <a class="cta cta-primary" data-inquiry-cta href="${file('inquiry')}">${copy('Konsultasi bisnis', 'Business inquiry')}</a>
        </div>
        <div class="footer-social"><h4>${copy('Ikuti Dayalima', 'Follow Dayalima')}</h4><div class="social-links">
          <a href="https://www.instagram.com/dayalima.id/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="assets/revamp-content/instagram.svg" alt="" width="19" height="19"></a>
          <a href="https://www.linkedin.com/company/dayalimagroup/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="assets/revamp-content/linkedin.svg" alt="" width="19" height="19"></a>
        </div></div>
      </div>
    </div>
    <div class="footer-bottom"><span>© 2026 Dayalima. All rights reserved.</span><div class="footer-bottom-links">
      <a href="${copy('https://www.dayalima.com/id/syarat-dan-ketentuan-umum/', 'https://www.dayalima.com/en/terms-conditions/')}">${copy('Syarat dan Ketentuan', 'Terms &amp; Conditions')}</a>
      <a href="${escape(alternate)}" lang="${alternateLanguage}">${alternateLabel}</a>
    </div></div>
  </div></footer>
  <a class="site-whatsapp" href="https://wa.me/6281289525949" target="_blank" rel="noopener noreferrer" aria-label="${copy('Hubungi Dayalima melalui WhatsApp', 'Contact Dayalima on WhatsApp')}"><img src="assets/brand/dayalima-whatsapp.svg" width="56" height="56" alt=""></a>`;

  document.getElementById('site-header').innerHTML = header;
  document.getElementById('site-footer').innerHTML = footer;

  const bar = document.querySelector('.site-header');
  const menu = bar.querySelector('.mobile-menu');
  const nav = bar.querySelector('#home-nav');
  const dropdowns = [...nav.querySelectorAll('.dropdown-toggle')];
  const closeDropdowns = () => dropdowns.forEach(button => button.setAttribute('aria-expanded', 'false'));
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open) closeDropdowns();
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  dropdowns.forEach(button => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    closeDropdowns();
    button.setAttribute('aria-expanded', String(!open));
  }));
  document.addEventListener('click', event => {
    if (!bar.contains(event.target)) setMenu(false);
    else if (event.target.closest('a')) setMenu(false);
    else if (!event.target.closest('.nav-dropdown')) closeDropdowns();
  });
  bar.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = dropdowns.find(button => button.getAttribute('aria-expanded') === 'true');
    if (open) {
      closeDropdowns();
      open.focus();
    } else if (menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  const syncScroll = () => bar.classList.toggle('is-scrolled', page === 'richard' || page === 'impact' || window.scrollY > 24);
  window.addEventListener('scroll', syncScroll, { passive: true });
  syncScroll();

  // Animate headings once as they enter view. Content stays visible if motion is disabled.
  document.addEventListener('DOMContentLoaded', () => {
    if (!('IntersectionObserver' in window) || !window.matchMedia || !Element.prototype.animate) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;

    const headings = document.querySelectorAll('main h1, main .section-head h2, main .split-heading h2');
    const running = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < .25) continue;
        observer.unobserve(entry.target);

        const animation = entry.target.animate([
          { opacity: .76, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: 300, easing: 'cubic-bezier(.22, .61, .36, 1)' });

        running.add(animation);
        const clear = () => running.delete(animation);
        animation.addEventListener('finish', clear, { once: true });
        animation.addEventListener('cancel', clear, { once: true });
      }
    }, { threshold: .25 });

    for (const heading of headings) {
      // Respect a restored scroll position or a direct link to a section.
      if (location.hash && heading.getBoundingClientRect().top < innerHeight) continue;
      observer.observe(heading);
    }

    preference.addEventListener('change', ({ matches }) => {
      if (!matches) return;
      observer.disconnect();
      for (const animation of running) animation.cancel();
      running.clear();
    });
  }, { once: true });

})();
