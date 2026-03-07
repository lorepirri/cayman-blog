/* ==========================================================================
   main.js — Theme toggle, scroll reveals, navbar, data loader
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Theme Toggle ---------- */
  var THEME_KEY = 'theme-preference';
  var html = document.documentElement;

  function getPreferred() {
    var stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  applyTheme(getPreferred());

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem(THEME_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  /* ---------- Helpers ---------- */
  function esc(str) {
    var d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  function initReveals() {
    var reveals = document.querySelectorAll('.reveal');
    if (reveals.length && 'IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var delay = entry.target.dataset.delay || 0;
            setTimeout(function () { entry.target.classList.add('visible'); }, delay);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      reveals.forEach(function (el) { observer.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  function initSkillBars() {
    var bars = document.querySelectorAll('.skill-bar-fill');
    if (bars.length && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width;
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      bars.forEach(function (b) { obs.observe(b); });
    } else {
      bars.forEach(function (b) { b.style.width = b.dataset.width; });
    }
  }

  /* ---------- Page Renderers ---------- */

  function renderIndex(d) {
    // Hero
    var hero = document.getElementById('hero');
    if (hero) {
      hero.querySelector('.hero-photo').src = d.photo;
      hero.querySelector('.hero-photo').alt = d.name;
      hero.querySelector('.hero-name').textContent = d.name;
      hero.querySelector('.hero-title').textContent = d.title;
      hero.querySelector('.hero-tagline').textContent = d.tagline;
    }

    // Highlights
    var hc = document.getElementById('highlights');
    if (hc) {
      hc.innerHTML = d.highlights.map(function (h, i) {
        return '<div class="stat-card reveal" data-delay="' + (i * 100) + '">' +
          '<div class="stat-value">' + esc(h.value) + '</div>' +
          '<div class="stat-label">' + esc(h.label) + '</div></div>';
      }).join('');
    }

    // Skills
    var sc = document.getElementById('skills');
    if (sc) {
      sc.innerHTML = d.skills.map(function (s, i) {
        return '<div class="skill-item reveal" data-delay="' + (i * 50) + '">' +
          '<div class="skill-info"><span>' + esc(s.name) + '</span><span>' + s.level + '%</span></div>' +
          '<div class="skill-bar"><div class="skill-bar-fill" data-width="' + s.level + '%"></div></div></div>';
      }).join('');
    }
  }

  function renderAbout(d) {
    // Text
    var at = document.getElementById('about-text');
    if (at) {
      at.querySelector('.about-name').textContent = d.name;
      var paras = at.querySelectorAll('.about-para');
      d.about.forEach(function (p, i) { if (paras[i]) paras[i].textContent = p; });
    }
    // Photo
    var ap = document.querySelector('.about-photo');
    if (ap) { ap.src = d.photo; ap.alt = d.name; }
    // Terminal
    var term = document.getElementById('about-terminal');
    if (term) {
      term.innerHTML = '<span class="comment">// quick facts</span><br>' +
        '<span class="prompt">const</span> engineer = {<br>' +
        '&nbsp;&nbsp;location: <span style="color:#f9e2af">"' + esc(d.location) + '"</span>,<br>' +
        '&nbsp;&nbsp;experience: <span style="color:#f9e2af">"' + esc(d.highlights[0].value) + ' years"</span>,<br>' +
        '&nbsp;&nbsp;focus: <span style="color:#f9e2af">"Mobile &amp; AI Infrastructure"</span>,<br>' +
        '&nbsp;&nbsp;languages: [<span style="color:#f9e2af">"Kotlin"</span>, <span style="color:#f9e2af">"Java"</span>, <span style="color:#f9e2af">"C/C++"</span>, <span style="color:#f9e2af">"JS"</span>],<br>' +
        '};';
    }

    // Education
    var ed = document.getElementById('education');
    if (ed) {
      ed.innerHTML = d.education.map(function (e, i) {
        return '<div class="card reveal" data-delay="' + (i * 100) + '">' +
          '<p class="card-meta">' + esc(e.date) + '</p>' +
          '<h4>' + esc(e.degree) + '</h4>' +
          '<p>' + esc(e.school + ', ' + e.location) + '</p></div>';
      }).join('');
    }

    // Awards
    var aw = document.getElementById('awards');
    if (aw) {
      aw.innerHTML = d.awards.map(function (a, i) {
        var link = a.link ? '<a class="card-link" href="' + esc(a.link) + '" target="_blank" rel="noopener">View Award &rarr;</a>' : '';
        return '<div class="card reveal" data-delay="' + (i * 100) + '">' +
          '<p class="card-meta">' + esc(a.org) + '</p>' +
          '<h4>' + esc(a.title) + '</h4>' +
          '<p>' + esc(a.description) + '</p>' + link + '</div>';
      }).join('');
    }

    // Research
    var rs = document.getElementById('research');
    if (rs) {
      rs.innerHTML = d.research.map(function (r, i) {
        return '<div class="card reveal" data-delay="' + (i * 100) + '">' +
          '<p class="card-meta">' + esc(r.venue) + '</p>' +
          '<h4>' + esc(r.title) + '</h4>' +
          '<p>' + esc(r.description) + '</p>' +
          '<a class="card-link" href="' + esc(r.link) + '" target="_blank" rel="noopener">Read Paper &rarr;</a></div>';
      }).join('');
    }

    // Teaching
    var tc = document.getElementById('teaching');
    if (tc) {
      tc.innerHTML = d.teaching.map(function (t, i) {
        return '<div class="card reveal" data-delay="' + (i * 100) + '">' +
          '<p class="card-meta">' + esc(t.school) + '</p>' +
          '<h4>' + esc(t.course) + '</h4>' +
          '<p>' + esc(t.role) + ' for ' + esc(t.code) + ', a ' + esc(t.level) + '.</p>' +
          '<a class="card-link" href="' + esc(t.link) + '" target="_blank" rel="noopener">Course Catalog &rarr;</a></div>';
      }).join('');
    }
  }

  function renderExperience(d) {
    var tl = document.getElementById('timeline');
    if (!tl) return;

    // Merge experience + education into a single timeline, sorted by start year descending
    function extractYear(dateStr) {
      var match = dateStr.match(/(\d{4})/);
      return match ? parseInt(match[1]) : 0;
    }
    var entries = [];
    d.experience.forEach(function (e) {
      entries.push({ type: 'work', data: e, sort: extractYear(e.date) });
    });
    d.education.forEach(function (e) {
      entries.push({ type: 'edu', data: e, sort: extractYear(e.date) });
    });
    entries.sort(function (a, b) { return b.sort - a.sort; });

    // Update grid columns count
    var colCount = entries.length;
    var items = entries.map(function (entry, i) {
      var col = i + 1;
      if (entry.type === 'edu') {
        var ed = entry.data;
        return '<div class="timeline-item reveal" data-delay="' + (i * 100) + '" style="grid-column:' + col + '">' +
          '<div class="timeline-dot"></div>' +
          '<p class="timeline-date">' + esc(ed.date) + '</p>' +
          '<div class="timeline-card edu-card">' +
          '<h3>' + esc(ed.degree) + '</h3>' +
          '<p class="company">' + esc(ed.school) + '</p>' +
          '<p class="card-summary">' + esc(ed.location) + '</p>' +
          '</div></div>';
      }
      var e = entry.data;
      var tags = e.tags.length ? '<div class="timeline-tags">' +
        e.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') +
        '</div>' : '';
      return '<div class="timeline-item reveal" data-delay="' + (i * 100) + '" style="grid-column:' + col + '">' +
        '<div class="timeline-dot"></div>' +
        '<p class="timeline-date">' + esc(e.date) + '</p>' +
        '<div class="timeline-card">' +
        '<h3>' + esc(e.role) + '</h3>' +
        '<p class="company">' + esc(e.company) + '</p>' +
        '<p class="card-summary">' + esc(e.description) + '</p>' +
        '<div class="card-details">' +
        '<p>' + esc(e.description) + '</p>' +
        '<ul>' + e.achievements.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        tags +
        '<p class="expand-hint">+ details</p>' +
        '</div></div>';
    }).join('');

    tl.innerHTML = '<div class="timeline-track" style="grid-template-columns:repeat(' + colCount + ',280px)">' + items + '</div>';

    // Click to expand/collapse work cards
    tl.querySelectorAll('.timeline-card:not(.edu-card)').forEach(function (card) {
      card.addEventListener('click', function () {
        card.classList.toggle('expanded');
      });
    });
  }

  function renderResume(d) {
    // Header
    var rn = document.getElementById('resume-name');
    if (rn) rn.textContent = d.name;
    var rc = document.getElementById('resume-contact');
    if (rc) {
      rc.innerHTML =
        '<span>' + esc(d.email) + '</span>' +
        '<a href="' + esc(d.social.linkedin.url) + '" target="_blank" rel="noopener">LinkedIn</a>' +
        '<a href="' + esc(d.social.github.url) + '" target="_blank" rel="noopener">GitHub</a>' +
        '<span>' + esc(d.website) + '</span>';
    }

    // Experience
    var re = document.getElementById('resume-experience');
    if (re) {
      re.innerHTML = d.experience.map(function (e) {
        return '<div class="resume-entry">' +
          '<h3>' + esc(e.role) + ' — ' + esc(e.company) + '</h3>' +
          '<p class="resume-meta">' + esc(e.date) + '</p>' +
          '<ul>' + e.resumeBullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>';
      }).join('');
    }

    // Publications
    var rp = document.getElementById('resume-publications');
    if (rp) {
      rp.innerHTML = d.research.map(function (r) {
        return '<div class="resume-entry"><h3>' + esc(r.title) + '</h3>' +
          '<p class="resume-meta">' + esc(r.venue) + '</p></div>';
      }).join('');
    }

    // Skills
    var rsk = document.getElementById('resume-skills');
    if (rsk) {
      rsk.innerHTML = '<div class="resume-skills-list">' +
        d.skills.map(function (s) { return '<span class="tag">' + esc(s.name) + '</span>'; }).join('') +
        '</div>';
    }

    // Education
    var red = document.getElementById('resume-education');
    if (red) {
      red.innerHTML = d.education.map(function (e) {
        return '<div class="resume-entry"><h3>' + esc(e.degree) + '</h3>' +
          '<p class="resume-meta">' + esc(e.school) + ', ' + esc(e.date) + '</p></div>';
      }).join('');
    }

    // Awards
    var raw = document.getElementById('resume-awards');
    if (raw) {
      raw.innerHTML = d.awards.map(function (a) {
        return '<div class="resume-entry"><h3>' + esc(a.title) + '</h3>' +
          '<p class="resume-meta">' + esc(a.org) + '</p></div>';
      }).join('');
    }

    // Teaching
    var rt = document.getElementById('resume-teaching');
    if (rt) {
      rt.innerHTML = d.teaching.map(function (t) {
        return '<div class="resume-entry"><h3>' + esc(t.role) + ' — ' + esc(t.course) + '</h3>' +
          '<p class="resume-meta">' + esc(t.code) + ', ' + esc(t.school) + '</p></div>';
      }).join('');
    }
  }

  function renderContact(d) {
    var cg = document.getElementById('contact-grid');
    if (!cg) return;

    var cards = [];
    // Email
    cards.push({ icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>', label: 'Email', value: d.email, href: 'mailto:' + d.email });
    // LinkedIn
    cards.push({ icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>', label: 'LinkedIn', value: d.social.linkedin.label, href: d.social.linkedin.url, external: true });
    // GitHub
    cards.push({ icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>', label: 'GitHub', value: d.social.github.label, href: d.social.github.url, external: true });
    // Medium
    cards.push({ icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>', label: 'Medium', value: d.social.medium.label, href: d.social.medium.url, external: true });
    // Website
    cards.push({ icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>', label: 'Website', value: d.website, href: 'https://' + d.website });

    cg.innerHTML = cards.map(function (c, i) {
      var ext = c.external ? ' target="_blank" rel="noopener"' : '';
      return '<div class="contact-card reveal" data-delay="' + (i * 50) + '">' +
        '<div class="contact-icon">' + c.icon + '</div>' +
        '<div class="contact-info"><h4>' + esc(c.label) + '</h4>' +
        '<a href="' + esc(c.href) + '"' + ext + '>' + esc(c.value) + '</a></div></div>';
    }).join('');
  }

  /* ---------- Data Loader ---------- */
  function loadProfile() {
    var d = window.PROFILE;
    if (!d) return;
    var page = (window.location.pathname.split('/').pop() || 'index.html').replace('.html', '');
    if (page === '' || page === 'index') renderIndex(d);
    else if (page === 'about') renderAbout(d);
    else if (page === 'experience') renderExperience(d);
    else if (page === 'resume') renderResume(d);
    else if (page === 'contact') renderContact(d);

    // Re-init observers after dynamic content
    initReveals();
    initSkillBars();
  }

  /* ---------- DOMContentLoaded ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    // Theme toggle buttons
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = html.getAttribute('data-theme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    });

    // Navbar scroll
    var navbar = document.querySelector('.navbar');
    if (navbar) {
      window.addEventListener('scroll', function () {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
      }, { passive: true });
    }

    // Mobile nav
    var hamburger = document.querySelector('.nav-hamburger');
    var mobileNav = document.querySelector('.nav-mobile');
    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('open');
        mobileNav.classList.toggle('open');
      });
      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          hamburger.classList.remove('open');
          mobileNav.classList.remove('open');
        });
      });
    }

    // Active nav link
    var pageName = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === pageName || (pageName === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });

    // Print handler
    var printBtn = document.getElementById('print-resume');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        var prevTheme = html.getAttribute('data-theme');
        applyTheme('light');
        setTimeout(function () {
          window.print();
          setTimeout(function () { applyTheme(prevTheme); }, 500);
        }, 100);
      });
    }

    // Timeline scroll hints
    var tlScroll = document.querySelector('.timeline');
    var tlLeft = document.getElementById('tl-left');
    var tlRight = document.getElementById('tl-right');
    if (tlScroll && tlLeft && tlRight) {
      function updateHints() {
        var sl = tlScroll.scrollLeft;
        var maxScroll = tlScroll.scrollWidth - tlScroll.clientWidth;
        tlLeft.classList.toggle('hidden', sl < 10);
        tlRight.classList.toggle('hidden', sl > maxScroll - 10);
      }
      tlScroll.addEventListener('scroll', updateHints, { passive: true });
      window.addEventListener('resize', updateHints);
      // Initial check after content loads
      setTimeout(updateHints, 300);

      tlLeft.addEventListener('click', function () {
        tlScroll.scrollBy({ left: -400, behavior: 'smooth' });
      });
      tlRight.addEventListener('click', function () {
        tlScroll.scrollBy({ left: 400, behavior: 'smooth' });
      });
    }

    // Load profile data
    loadProfile();
  });
})();
