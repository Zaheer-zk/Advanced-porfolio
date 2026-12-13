(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA || {};

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---- Toast ------------------------------------------------------------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2200);
  }

  /* ---- Copy Helper ------------------------------------------------------- */
  function copyText(value, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        showToast(label || 'Copied to clipboard');
      }).catch(function () {
        fallbackCopy(value, label);
      });
    } else {
      fallbackCopy(value, label);
    }
  }

  function fallbackCopy(value, label) {
    var ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.className = 'sr-only';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    showToast(label || 'Copied to clipboard');
  }

  /* ---- Focus Management Helper ------------------------------------------ */
  var lastFocusedEl = null;

  function getFocusable(container) {
    if (!container) return [];
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    var items = getFocusable(container);
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---- Theme Switcher ---------------------------------------------------- */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('zk-theme', next); } catch (_) {}
  }

  document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTheme(btn.getAttribute('data-set-theme'));
    });
  });

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = getTheme() === 'dark' ? 'light' : 'dark';
      setTheme(next);
      showToast('Switched to ' + next + ' mode');
    });
  });

  /* ---- Live Abu Dhabi Time ---------------------------------------------- */
  function updateClock() {
    var nodes = document.querySelectorAll('[data-abu-time]');
    if (!nodes.length) return;
    try {
      var now = new Date();
      var formatted = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Dubai',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      nodes.forEach(function (n) {
        n.textContent = 'Abu Dhabi · ' + formatted + ' GST';
      });
    } catch (_) {
      nodes.forEach(function (n) {
        n.textContent = 'Abu Dhabi, UAE';
      });
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ---- Copy Email Triggers ----------------------------------------------- */
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyText('khanzaheersami@gmail.com', 'Copied khanzaheersami@gmail.com');
      var label = btn.querySelector('.btn-copy-label');
      if (label) {
        var prev = label.textContent;
        label.textContent = 'Copied ✓';
        setTimeout(function () { label.textContent = prev; }, 1600);
      }
    });
  });

  /* ---- Mobile Drawer ----------------------------------------------------- */
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mobileDrawer = document.getElementById('mobileDrawer');

  function toggleMobileDrawer(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    var shouldOpen = typeof open === 'boolean' ? open : mobileDrawer.hidden;
    if (shouldOpen && mobileDrawer.hidden) {
      lastFocusedEl = document.activeElement;
    }
    mobileDrawer.hidden = !shouldOpen;
    mobileMenuBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
    if (shouldOpen) {
      var firstLink = mobileDrawer.querySelector('.mobile-nav-link');
      if (firstLink) firstLink.focus();
    } else if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      toggleMobileDrawer();
    });
    mobileDrawer.addEventListener('click', function (e) {
      if (e.target === mobileDrawer) toggleMobileDrawer(false);
    });
    mobileDrawer.querySelectorAll('[data-close-drawer]').forEach(function (link) {
      link.addEventListener('click', function () {
        toggleMobileDrawer(false);
      });
    });
  }

  /* ---- Scroll-Spy for Left Rail ------------------------------------------ */
  var railLinks = Array.from(document.querySelectorAll('.rail-nav__link'));
  var observedSections = Array.from(document.querySelectorAll('[data-observe]'));
  var scrollTicking = false;

  function setActiveNav(sectionId) {
    railLinks.forEach(function (link) {
      var active = link.getAttribute('data-section') === sectionId;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateActiveSection() {
    scrollTicking = false;
    if (!observedSections.length) return;
    var scrollBottom = window.innerHeight + window.scrollY;
    var docHeight = document.documentElement.scrollHeight;
    if (scrollBottom >= docHeight - 40) {
      var last = observedSections[observedSections.length - 1];
      setActiveNav(last.getAttribute('data-observe'));
      return;
    }

    var anchorY = 160;
    var currentId = observedSections[0].getAttribute('data-observe');
    observedSections.forEach(function (sec) {
      var top = sec.getBoundingClientRect().top;
      if (top <= anchorY) {
        currentId = sec.getAttribute('data-observe');
      }
    });
    setActiveNav(currentId);
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateActiveSection);
    }
  }, { passive: true });
  updateActiveSection();

  /* ---- Segmented Indicator Physics --------------------------------------- */
  function positionSegmentedIndicator(container) {
    if (!container) return;
    var indicator = container.querySelector('.segmented__indicator');
    var active = container.querySelector('.segmented__btn.is-active');
    if (!indicator || !active) return;
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + (active.offsetLeft - 4) + 'px)';
  }

  /* ---- Render Experience ------------------------------------------------- */
  function renderExperience() {
    var list = document.getElementById('experienceList');
    if (!list || !DATA.experiences) return;

    list.innerHTML = DATA.experiences.map(function (exp) {
      return '<article class="role-item">'
        + '<div class="role-item__date">'
        + '<span>' + esc(exp.period) + '</span>'
        + '<span class="role-item__loc">' + esc(exp.location) + '</span>'
        + '</div>'
        + '<div>'
        + '<h3 class="role-item__title">' + esc(exp.role) + ' · <span class="role-item__org">' + esc(exp.org) + '</span></h3>'
        + '<ul class="role-item__bullets">'
        + exp.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('')
        + '</ul>'
        + '<div class="tag-row">'
        + exp.stack.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('')
        + '</div>'
        + '</div>'
        + '</article>';
    }).join('');
  }

  /* ---- Selected Work & Specimen Graphics --------------------------------- */
  function buildSpecimen(project) {
    switch (project.specimenType) {
      case 'rules':
        return '<div class="specimen-canvas">'
          + '<div class="spec-row"><span>EPF-104 · Aadhaar ↔ UAN Match</span><span class="spec-pill spec-pill--ok">PASS</span></div>'
          + '<div class="spec-row"><span>EPF-208 · Exit Date Marked</span><span class="spec-pill spec-pill--warn">FIX READY</span></div>'
          + '</div>';
      case 'pipeline':
        return '<div class="spec-nodes">'
          + '<div class="spec-node">Next.js UI<small>Workbench</small></div>'
          + '<div class="spec-node">NestJS API<small>LLM Router</small></div>'
          + '<div class="spec-node">AWS / QA<small>Production</small></div>'
          + '</div>';
      case 'clipboard':
        return '<div class="specimen-canvas">'
          + '<div class="spec-row"><span>⌘1 · swiftdata://local-vault</span><span class="spec-pill spec-pill--accent">PINNED</span></div>'
          + '<div class="spec-row"><span>⌘2 · Face ID Lock · 0 Cloud Calls</span><span class="spec-pill spec-pill--ok">ON-DEVICE</span></div>'
          + '</div>';
      case 'trace':
        return '<div class="specimen-canvas">'
          + '<div class="spec-row"><span>POST /icp/assistant/reply</span><span class="spec-pill spec-pill--ok">200 OK</span></div>'
          + '<div class="spec-row"><span>Showcase · GITEX Live</span><span class="spec-pill spec-pill--accent">TAMM</span></div>'
          + '</div>';
      case 'topology':
        return '<div class="spec-nodes">'
          + '<div class="spec-node">Customer<small>Expo App</small></div>'
          + '<div class="spec-node">Socket.IO<small>Dispatch</small></div>'
          + '<div class="spec-node">Store/Admin<small>Next.js 15</small></div>'
          + '</div>';
      case 'migration':
        return '<div class="specimen-canvas">'
          + '<div class="spec-row"><span>Legacy · Sitecore Models</span><span class="spec-pill spec-pill--warn">MIGRATED</span></div>'
          + '<div class="spec-row"><span>Target · Payload CMS + Next.js</span><span class="spec-pill spec-pill--ok">ACTIVE</span></div>'
          + '</div>';
      case 'lms':
        return '<div class="spec-nodes">'
          + '<div class="spec-node">Auth.js<small>RBAC</small></div>'
          + '<div class="spec-node">Razorpay<small>Checkout</small></div>'
          + '<div class="spec-node">QR Certs<small>React-PDF</small></div>'
          + '</div>';
      default:
        return '<div class="specimen-canvas">'
          + '<div class="spec-row"><span>GraphQL · G42 Service Layer</span><span class="spec-pill spec-pill--ok">UPGRADED</span></div>'
          + '<div class="spec-row"><span>Internal Low-Code Builder</span><span class="spec-pill spec-pill--accent">SHIPPED</span></div>'
          + '</div>';
    }
  }

  var currentWorkFilter = 'all';

  function renderWork(filter) {
    currentWorkFilter = filter || 'all';
    var grid = document.getElementById('workGrid');
    if (!grid || !DATA.projects) return;

    var items = DATA.projects.filter(function (p) {
      return currentWorkFilter === 'all' || p.category === currentWorkFilter;
    });

    grid.innerHTML = items.map(function (p, idx) {
      var links = '';
      if (p.liveUrl) {
        links += '<a href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-link">Live ↗</a>';
      }
      if (p.repoUrl) {
        links += '<a href="' + esc(p.repoUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-link">Source ↗</a>';
      }
      return '<article class="work-card">'
        + '<div class="work-card__specimen">'
        + '<div class="specimen-top"><span>' + esc(p.org) + '</span><span>0' + (idx + 1) + '</span></div>'
        + buildSpecimen(p)
        + '</div>'
        + '<div class="work-card__body">'
        + '<div class="work-card__meta"><span>' + esc(p.categoryLabel) + '</span><span>' + esc(p.year) + '</span></div>'
        + '<h3 class="work-card__title">' + esc(p.title) + '</h3>'
        + '<p class="work-card__desc">' + esc(p.summary) + '</p>'
        + '<div class="tag-row">' + p.stack.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>'
        + '<div class="work-card__actions">'
        + '<div class="work-card__links">' + (links || '<span class="eyebrow-muted">Enterprise System</span>') + '</div>'
        + '<button type="button" class="case-btn" data-open-case="' + esc(p.id) + '">Architecture →</button>'
        + '</div>'
        + '</div>'
        + '</article>';
    }).join('');
  }

  function enableTablistKeyboard(tablist) {
    if (!tablist) return;
    tablist.addEventListener('keydown', function (e) {
      var tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
      var idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      var nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        tabs[nextIdx].focus();
        tabs[nextIdx].click();
      }
    });
  }

  var workTabs = document.getElementById('workFilterTabs');
  if (workTabs) {
    enableTablistKeyboard(workTabs);
    workTabs.querySelectorAll('[data-work-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        workTabs.querySelectorAll('[data-work-filter]').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        positionSegmentedIndicator(workTabs);
        renderWork(btn.getAttribute('data-work-filter'));
      });
    });
  }

  /* ---- Case Study Drawer ------------------------------------------------- */
  var caseBackdrop = document.getElementById('caseDrawerBackdrop');
  var caseCategory = document.getElementById('caseDrawerCategory');
  var caseBody = document.getElementById('caseDrawerBody');
  var closeCaseBtn = document.getElementById('closeCaseDrawer');

  var caseDrawerEl = document.getElementById('caseDrawer');

  function openCaseDrawer(projectId) {
    var project = (DATA.projects || []).find(function (p) { return p.id === projectId; });
    if (!project || !caseBackdrop || !caseBody) return;
    lastFocusedEl = document.activeElement;

    caseCategory.textContent = project.categoryLabel + ' · ' + project.year;
    var actionLinks = '';
    if (project.liveUrl) {
      actionLinks += '<a href="' + esc(project.liveUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Live Site ↗</a>';
    }
    if (project.repoUrl) {
      actionLinks += '<a href="' + esc(project.repoUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">GitHub Repository ↗</a>';
    }

    caseBody.innerHTML = '<div>'
      + '<h3 class="case-drawer__title" id="caseDrawerTitle">' + esc(project.title) + '</h3>'
      + '<p class="case-drawer__subtitle">' + esc(project.org) + '</p>'
      + '</div>'
      + '<div class="case-block"><h4>Overview</h4><p>' + esc(project.summary) + '</p></div>'
      + '<div class="case-block"><h4>Problem Context</h4><p>' + esc(project.caseStudy.problem) + '</p></div>'
      + '<div class="case-block"><h4>Architecture &amp; Decisions</h4><ul>'
      + project.caseStudy.architecture.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('')
      + '</ul></div>'
      + '<div class="case-block"><h4>Stack</h4><div class="tag-row">'
      + project.stack.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('')
      + '</div></div>'
      + (actionLinks ? '<div class="hero-actions" style="margin-top:4px">' + actionLinks + '</div>' : '');

    caseBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeCaseBtn) closeCaseBtn.focus();
  }

  function closeCaseDrawer() {
    if (!caseBackdrop || caseBackdrop.hidden) return;
    caseBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-open-case]');
    if (btn) openCaseDrawer(btn.getAttribute('data-open-case'));
  });
  if (closeCaseBtn) closeCaseBtn.addEventListener('click', closeCaseDrawer);
  if (caseBackdrop) {
    caseBackdrop.addEventListener('click', function (e) {
      if (e.target === caseBackdrop) closeCaseDrawer();
    });
  }

  /* ---- GitHub Archive (Curated + Live API Progressive Sync) -------------- */
  var allRepos = (DATA.curatedRepos || []).slice();
  var repoFilter = 'all';
  var repoQuery = '';
  var showAllRepos = false;

  function langDotClass(lang) {
    if (!lang) return '';
    var l = lang.toLowerCase();
    if (l === 'typescript') return 'lang-dot--ts';
    if (l === 'javascript') return 'lang-dot--js';
    if (l === 'swift') return 'lang-dot--swift';
    return 'lang-dot--html';
  }

  function renderRepos() {
    var container = document.getElementById('repoArchive');
    var toggleBtn = document.getElementById('toggleAllReposBtn');
    if (!container) return;

    var filtered = allRepos.filter(function (r) {
      if (repoFilter === 'live' && !r.homepage) return false;
      if (repoFilter !== 'all' && repoFilter !== 'live' && (r.language || '').toLowerCase() !== repoFilter.toLowerCase()) {
        return false;
      }
      if (repoQuery) {
        var hay = (r.name + ' ' + (r.description || '') + ' ' + (r.language || '')).toLowerCase();
        if (hay.indexOf(repoQuery) === -1) return false;
      }
      return true;
    });

    var limit = (showAllRepos || repoQuery || repoFilter !== 'all') ? filtered.length : 10;
    var visible = filtered.slice(0, limit);

    if (!visible.length) {
      container.innerHTML = '<div class="archive-empty">No repositories match “' + esc(repoQuery) + '”.</div>';
    } else {
      container.innerHTML = visible.map(function (r) {
        var langHtml = r.language
          ? '<span class="repo-row__lang"><span class="lang-dot ' + langDotClass(r.language) + '"></span>' + esc(r.language) + '</span>'
          : '<span class="repo-row__lang"><span class="lang-dot"></span>Docs / Stack</span>';

        var liveHtml = r.homepage
          ? '<a href="' + esc(r.homepage) + '" target="_blank" rel="noopener noreferrer" class="repo-pill-link repo-pill-link--live">Live ↗</a>'
          : '';

        return '<div class="repo-row">'
          + '<span class="repo-row__year">' + esc(r.year) + '</span>'
          + '<div class="repo-row__main">'
          + '<div class="repo-row__name">' + esc(r.name) + '</div>'
          + '<p class="repo-row__desc">' + esc(r.description || 'Public source repository on GitHub') + '</p>'
          + '</div>'
          + langHtml
          + '<div class="repo-row__links">'
          + liveHtml
          + '<a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer" class="repo-pill-link">Code ↗</a>'
          + '</div>'
          + '</div>';
      }).join('');
    }

    if (toggleBtn) {
      if (filtered.length <= 10 || repoQuery || repoFilter !== 'all') {
        toggleBtn.style.display = 'none';
      } else {
        toggleBtn.style.display = 'inline-flex';
        toggleBtn.textContent = showAllRepos ? 'Collapse archive' : 'Show all ' + filtered.length + ' indexed repos';
      }
    }
  }

  var repoSearchInput = document.getElementById('repoSearch');
  if (repoSearchInput) {
    repoSearchInput.addEventListener('input', function () {
      repoQuery = repoSearchInput.value.trim().toLowerCase();
      renderRepos();
    });
  }

  var repoFilterGroup = document.getElementById('repoFilterChips');
  if (repoFilterGroup) {
    repoFilterGroup.querySelectorAll('[data-repo-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        repoFilterGroup.querySelectorAll('[data-repo-filter]').forEach(function (c) {
          c.classList.remove('is-active');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('is-active');
        chip.setAttribute('aria-pressed', 'true');
        repoFilter = chip.getAttribute('data-repo-filter');
        renderRepos();
      });
    });
  }

  var toggleAllBtn = document.getElementById('toggleAllReposBtn');
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', function () {
      showAllRepos = !showAllRepos;
      renderRepos();
    });
  }

  function applyApiRepos(apiRepos) {
    if (!Array.isArray(apiRepos) || !apiRepos.length) return;
    var syncText = document.getElementById('githubSyncText');
    var curatedMap = {};
    (DATA.curatedRepos || []).forEach(function (r) {
      curatedMap[r.name.toLowerCase()] = r;
    });

    var merged = (DATA.curatedRepos || []).slice();
    apiRepos.forEach(function (r) {
      if (r.fork || r.name === 'Zaheer-zk') return;
      var key = r.name.toLowerCase();
      if (curatedMap[key]) {
        if (!curatedMap[key].homepage && r.homepage && /^https?:\/\//i.test(r.homepage)) {
          curatedMap[key].homepage = r.homepage;
        }
        return;
      }
      merged.push({
        name: r.name,
        year: (r.pushed_at || r.created_at || '2025').slice(0, 4),
        language: r.language || '',
        description: r.description || '',
        url: r.html_url,
        homepage: (r.homepage && /^https?:\/\//i.test(r.homepage)) ? r.homepage : ''
      });
    });

    allRepos = merged;
    if (syncText) syncText.textContent = 'Synced live · ' + merged.length + ' original repos';
    renderRepos();
  }

  function syncGitHubRepos() {
    var CACHE_KEY = 'zk-gh-repos-v1';
    var CACHE_TTL = 10 * 60 * 1000;
    try {
      var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached && Array.isArray(cached.repos) && (Date.now() - cached.ts) < CACHE_TTL) {
        applyApiRepos(cached.repos);
        return;
      }
    } catch (_) {}

    fetch('https://api.github.com/users/Zaheer-zk/repos?per_page=100&sort=pushed')
      .then(function (res) {
        if (!res.ok) throw new Error('GitHub API status ' + res.status);
        return res.json();
      })
      .then(function (apiRepos) {
        if (!Array.isArray(apiRepos) || !apiRepos.length) return;
        try {
          var slim = apiRepos.map(function (r) {
            return {
              name: r.name,
              fork: r.fork,
              pushed_at: r.pushed_at,
              created_at: r.created_at,
              language: r.language,
              description: r.description,
              html_url: r.html_url,
              homepage: r.homepage
            };
          });
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: slim }));
        } catch (_) {}
        applyApiRepos(apiRepos);
      })
      .catch(function () {
        // Gracefully remain on curated verified repository archive
      });
  }

  /* ---- Craft Lab: Tab Switching & 3 Interactive Specimens -------------- */
  var labCaptions = {
    jaanch: 'Pre-flight claim rule engine · inspired by JAANCH-WE_MOVE_INDIA',
    clipboard: 'On-device Soft UI clipboard stack · inspired by ios_clipboard',
    console: 'Expressive CLI output styling · inspired by console-beauty'
  };

  var labTabs = document.getElementById('labTabs');
  var labCaption = document.getElementById('labCaption');

  if (labTabs) {
    enableTablistKeyboard(labTabs);
    labTabs.querySelectorAll('[data-lab-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-lab-tab');
        labTabs.querySelectorAll('[data-lab-tab]').forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        positionSegmentedIndicator(labTabs);

        document.querySelectorAll('[data-lab-panel]').forEach(function (panel) {
          var active = panel.getAttribute('data-lab-panel') === target;
          panel.hidden = !active;
          panel.classList.toggle('is-active', active);
        });
        if (labCaption && labCaptions[target]) {
          labCaption.textContent = labCaptions[target];
        }
      });
    });
  }

  /* Specimen 1: Jaanch Rules */
  var jaanchState = { aadhaar_name: true, exit_date: false, bank_ifsc: true, service_tenure: true };
  var jaanchLang = 'en';

  function renderJaanch() {
    var togglesEl = document.getElementById('jaanchToggles');
    var verdictEl = document.getElementById('jaanchVerdict');
    if (!togglesEl || !verdictEl || !DATA.jaanchRules) return;

    togglesEl.innerHTML = DATA.jaanchRules.map(function (rule) {
      var pressed = !!jaanchState[rule.id];
      var label = jaanchLang === 'hi' ? rule.labelHi : rule.labelEn;
      return '<button type="button" class="check-toggle" aria-pressed="' + pressed + '" data-rule-id="' + esc(rule.id) + '">'
        + '<span><span class="check-toggle__label">' + esc(label) + '</span>'
        + '<span class="check-toggle__sub">' + esc(rule.sub) + '</span></span>'
        + '<span class="switch-pill" aria-hidden="true"></span>'
        + '</button>';
    }).join('');

    togglesEl.querySelectorAll('[data-rule-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-rule-id');
        jaanchState[id] = !jaanchState[id];
        renderJaanch();
      });
    });

    var failing = DATA.jaanchRules.filter(function (r) { return !jaanchState[r.id]; });
    var passedCount = DATA.jaanchRules.length - failing.length;
    var ready = failing.length === 0;

    var statusText = ready
      ? (jaanchLang === 'hi' ? 'फ़ाइल करने के लिए तैयार (4/4)' : 'READY TO FILE (4/4 PASS)')
      : (jaanchLang === 'hi' ? failing.length + ' सुधार आवश्यक' : failing.length + ' BLOCKER' + (failing.length > 1 ? 'S' : '') + ' CAUGHT PRE-FILING');

    verdictEl.innerHTML = '<div class="verdict-header">'
      + '<div><span class="eyebrow-muted">' + (jaanchLang === 'hi' ? 'प्री-फ्लाइट निर्णय' : 'Pre-Flight Verdict') + '</span>'
      + '<div style="font-weight:600;font-size:15px;margin-top:2px">' + passedCount + ' / ' + DATA.jaanchRules.length + ' checks passed</div></div>'
      + '<span class="verdict-badge ' + (ready ? 'verdict-badge--ok' : 'verdict-badge--fail') + '">' + esc(statusText) + '</span>'
      + '</div>'
      + '<div class="verdict-items">'
      + DATA.jaanchRules.map(function (r) {
        var ok = !!jaanchState[r.id];
        var label = jaanchLang === 'hi' ? r.labelHi : r.labelEn;
        var fix = jaanchLang === 'hi' ? r.fixHi : r.fixEn;
        return '<div class="verdict-row">'
          + '<div><strong>' + esc(label) + '</strong>'
          + (ok ? '' : '<span class="verdict-row__fix">→ ' + esc(fix) + '</span>')
          + '</div>'
          + '<span class="spec-pill ' + (ok ? 'spec-pill--ok' : 'spec-pill--warn') + '">' + (ok ? 'PASS' : 'FIX') + '</span>'
          + '</div>';
      }).join('')
      + '</div>';
  }

  document.querySelectorAll('[data-jaanch-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-jaanch-lang]').forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      jaanchLang = btn.getAttribute('data-jaanch-lang');
      renderJaanch();
    });
  });

  /* Specimen 2: Clipboard Soft UI */
  var clips = (DATA.sampleClips || []).map(function (c) { return Object.assign({}, c); });
  var clipFilter = 'all';

  function renderClips() {
    var listEl = document.getElementById('clipList');
    if (!listEl) return;

    var visible = clips.filter(function (c) {
      if (clipFilter === 'pinned') return c.pinned;
      if (clipFilter !== 'all') return c.type === clipFilter;
      return true;
    }).sort(function (a, b) {
      return Number(b.pinned) - Number(a.pinned);
    });

    listEl.innerHTML = visible.map(function (c) {
      return '<div class="clip-card">'
        + '<div class="clip-card__content">'
        + '<div class="clip-card__type">' + esc(c.label) + (c.pinned ? ' · Pinned' : '') + '</div>'
        + '<div class="clip-card__text">' + esc(c.text) + '</div>'
        + '</div>'
        + '<div class="clip-card__actions">'
        + '<button type="button" class="mini-copy-btn" data-pin-clip="' + esc(c.id) + '">' + (c.pinned ? 'Unpin' : 'Pin') + '</button>'
        + '<button type="button" class="mini-copy-btn" data-copy-clip="' + esc(c.id) + '">Copy</button>'
        + '</div>'
        + '</div>';
    }).join('');

    listEl.querySelectorAll('[data-pin-clip]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-pin-clip');
        clips = clips.map(function (c) {
          return c.id === id ? Object.assign({}, c, { pinned: !c.pinned }) : c;
        });
        renderClips();
      });
    });

    listEl.querySelectorAll('[data-copy-clip]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = clips.find(function (c) { return c.id === btn.getAttribute('data-copy-clip'); });
        if (item) copyText(item.text, 'Copied clip: ' + item.label);
      });
    });
  }

  document.querySelectorAll('[data-clip-filter]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('[data-clip-filter]').forEach(function (c) {
        c.classList.remove('is-active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-pressed', 'true');
      clipFilter = chip.getAttribute('data-clip-filter');
      renderClips();
    });
  });

  /* Specimen 3: Console Beauty */
  var consoleStyles = { bold: true, underline: false, italic: false };
  var consoleColor = 'accent';
  var consoleColorMap = {
    accent: { hex: '#EB6A44', chalk: 'color:#eb6a44' },
    emerald: { hex: '#4ADE80', chalk: 'color:green' },
    amber: { hex: '#FBBF24', chalk: 'color:yellow' }
  };

  function renderConsoleSpecimen() {
    var input = document.getElementById('consoleMsgInput');
    var outText = document.getElementById('consoleRenderedText');
    var codeOut = document.getElementById('consoleCodeOut');
    if (!input || !outText || !codeOut) return;

    var msg = input.value || 'Hello, World!';
    var colorSpec = consoleColorMap[consoleColor] || consoleColorMap.accent;
    outText.textContent = msg;
    outText.style.fontWeight = consoleStyles.bold ? '700' : '400';
    outText.style.textDecoration = consoleStyles.underline ? 'underline' : 'none';
    outText.style.fontStyle = consoleStyles.italic ? 'italic' : 'normal';
    outText.style.color = colorSpec.hex;

    var tokens = [];
    if (consoleStyles.bold) tokens.push('bold');
    if (consoleStyles.underline) tokens.push('underline');
    if (consoleStyles.italic) tokens.push('italic');
    tokens.push(colorSpec.chalk);

    var safeMsg = msg.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    codeOut.textContent = "import { beautifyConsoleOutput } from 'console-beauty';\n"
      + "console.log(beautifyConsoleOutput('" + safeMsg + "', ['" + tokens.join("', '") + "']));";
  }

  var consoleInputEl = document.getElementById('consoleMsgInput');
  if (consoleInputEl) consoleInputEl.addEventListener('input', renderConsoleSpecimen);

  document.querySelectorAll('[data-cstyle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-cstyle');
      consoleStyles[key] = !consoleStyles[key];
      btn.classList.toggle('is-active', consoleStyles[key]);
      btn.setAttribute('aria-pressed', consoleStyles[key] ? 'true' : 'false');
      renderConsoleSpecimen();
    });
  });

  document.querySelectorAll('[data-ccolor]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-ccolor]').forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      consoleColor = btn.getAttribute('data-ccolor');
      renderConsoleSpecimen();
    });
  });

  var copyConsoleBtn = document.getElementById('copyConsoleSnippet');
  if (copyConsoleBtn) {
    copyConsoleBtn.addEventListener('click', function () {
      var codeOut = document.getElementById('consoleCodeOut');
      if (codeOut) copyText(codeOut.textContent, 'Copied console-beauty snippet');
    });
  }

  /* ---- Contact Form (Formspree progressive AJAX) ------------------------- */
  var contactForm = document.getElementById('contactForm');
  var contactStatus = document.getElementById('contactFormStatus');
  var contactSubmitBtn = document.getElementById('contactSubmitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (contactSubmitBtn) contactSubmitBtn.disabled = true;
      if (contactStatus) contactStatus.textContent = 'Sending…';

      fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        contactForm.reset();
        if (contactStatus) contactStatus.textContent = 'Message sent. Thanks for reaching out.';
        showToast('Message delivered');
      }).catch(function () {
        if (contactStatus) {
          contactStatus.textContent = 'Could not submit via inline form — please email khanzaheersami@gmail.com.';
        }
      }).finally(function () {
        if (contactSubmitBtn) contactSubmitBtn.disabled = false;
      });
    });
  }

  /* ---- Command Palette (⌘K) ---------------------------------------------- */
  var cmdBackdrop = document.getElementById('cmdBackdrop');
  var cmdInput = document.getElementById('cmdInput');
  var cmdList = document.getElementById('cmdList');
  var cmdSelectedIdx = 0;

  var cmdItems = [
    { label: 'Jump to Overview', group: 'Section', run: function () { scrollToSection('#overview'); } },
    { label: 'Jump to Experience & Foundations', group: 'Section', run: function () { scrollToSection('#experience'); } },
    { label: 'Jump to Selected Work', group: 'Section', run: function () { scrollToSection('#work'); } },
    { label: 'Jump to GitHub Archive', group: 'Section', run: function () { scrollToSection('#github'); } },
    { label: 'Jump to Craft Lab & Stack', group: 'Section', run: function () { scrollToSection('#craft'); } },
    { label: 'Jump to Contact', group: 'Section', run: function () { scrollToSection('#contact'); } },
    { label: 'Toggle Light / Dark Theme', group: 'Action', run: function () {
      var next = getTheme() === 'dark' ? 'light' : 'dark';
      setTheme(next);
      showToast('Switched to ' + next + ' mode');
    }},
    { label: 'Copy Email (khanzaheersami@gmail.com)', group: 'Action', run: function () {
      copyText('khanzaheersami@gmail.com', 'Copied khanzaheersami@gmail.com');
    }},
    { label: 'Open Case Study: Jaanch (Civic Engine)', group: 'Project', run: function () { openCaseDrawer('jaanch'); } },
    { label: 'Open Case Study: Clipboard (SwiftUI)', group: 'Project', run: function () { openCaseDrawer('clipboard'); } },
    { label: 'Open Case Study: Quick Easy Mart', group: 'Project', run: function () { openCaseDrawer('quick-easy-mart'); } },
    { label: 'Open GitHub Profile (@Zaheer-zk)', group: 'External', run: function () { window.open('https://github.com/Zaheer-zk', '_blank', 'noopener'); } },
    { label: 'Open LinkedIn Profile', group: 'External', run: function () { window.open('https://www.linkedin.com/in/zaheerzk', '_blank', 'noopener'); } }
  ];

  function scrollToSection(hash) {
    var target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function filteredCmdItems() {
    var q = (cmdInput ? cmdInput.value : '').trim().toLowerCase();
    if (!q) return cmdItems;
    return cmdItems.filter(function (item) {
      return (item.label + ' ' + item.group).toLowerCase().indexOf(q) !== -1;
    });
  }

  var cmdDialog = document.getElementById('cmdDialog');

  function renderCmdList() {
    if (!cmdList) return;
    var items = filteredCmdItems();
    if (cmdSelectedIdx >= items.length) cmdSelectedIdx = Math.max(0, items.length - 1);

    if (!items.length) {
      cmdList.innerHTML = '<li class="cmd-item">No matching commands</li>';
      if (cmdInput) cmdInput.removeAttribute('aria-activedescendant');
      return;
    }

    cmdList.innerHTML = items.map(function (item, idx) {
      var selected = idx === cmdSelectedIdx;
      return '<li id="cmd-opt-' + idx + '" class="cmd-item' + (selected ? ' is-selected' : '') + '" role="option" aria-selected="' + selected + '" data-cmd-idx="' + idx + '">'
        + '<span>' + esc(item.label) + '</span>'
        + '<span class="cmd-item__group">' + esc(item.group) + '</span>'
        + '</li>';
    }).join('');

    if (cmdInput) {
      cmdInput.setAttribute('aria-activedescendant', 'cmd-opt-' + cmdSelectedIdx);
    }

    cmdList.querySelectorAll('[data-cmd-idx]').forEach(function (li) {
      li.addEventListener('click', function () {
        var idx = Number(li.getAttribute('data-cmd-idx'));
        executeCmd(idx);
      });
    });
  }

  function executeCmd(idx) {
    var items = filteredCmdItems();
    var item = items[idx];
    if (!item) return;
    closeCmd();
    item.run();
  }

  function openCmd() {
    if (!cmdBackdrop) return;
    lastFocusedEl = document.activeElement;
    cmdBackdrop.hidden = false;
    cmdSelectedIdx = 0;
    if (cmdInput) {
      cmdInput.value = '';
      renderCmdList();
      cmdInput.focus();
    }
  }

  function closeCmd() {
    if (!cmdBackdrop || cmdBackdrop.hidden) return;
    cmdBackdrop.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  document.querySelectorAll('[data-cmd-open]').forEach(function (btn) {
    btn.addEventListener('click', openCmd);
  });

  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', function (e) {
      if (e.target === cmdBackdrop) closeCmd();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      cmdSelectedIdx = 0;
      renderCmdList();
    });
    cmdInput.addEventListener('keydown', function (e) {
      var items = filteredCmdItems();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % Math.max(1, items.length);
        renderCmdList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + Math.max(1, items.length)) % Math.max(1, items.length);
        renderCmdList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCmd(cmdSelectedIdx);
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && !cmdBackdrop.hidden) closeCmd();
      else openCmd();
      return;
    }
    if (e.key === 'Escape') {
      closeCmd();
      closeCaseDrawer();
      toggleMobileDrawer(false);
      return;
    }
    if (cmdBackdrop && !cmdBackdrop.hidden) {
      trapFocus(cmdDialog, e);
    } else if (caseBackdrop && !caseBackdrop.hidden) {
      trapFocus(caseDrawerEl, e);
    } else if (mobileDrawer && !mobileDrawer.hidden) {
      trapFocus(mobileDrawer, e);
    }
  });

  /* ---- Init -------------------------------------------------------------- */
  renderExperience();
  renderWork('all');
  renderRepos();
  renderJaanch();
  renderClips();
  renderConsoleSpecimen();
  positionSegmentedIndicator(workTabs);
  positionSegmentedIndicator(labTabs);
  syncGitHubRepos();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      positionSegmentedIndicator(workTabs);
      positionSegmentedIndicator(labTabs);
    });
  }

  window.addEventListener('resize', function () {
    positionSegmentedIndicator(workTabs);
    positionSegmentedIndicator(labTabs);
  });
})();
