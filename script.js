(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('siteHeader');
  const hero = document.getElementById('hero');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const contactModal = document.getElementById('contactModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const contactForm = document.getElementById('contactForm');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const footerLocation = document.getElementById('footerLocation');
  const toastEl = document.getElementById('toast');
  const workGrid = document.getElementById('workGrid');
  const projectsStatus = document.getElementById('projectsStatus');
  const filterChips = document.querySelectorAll('.filter-chip');

  let currentFilter = 'All';
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.dataset.source = '';
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function showPersistentToast(message, source) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.dataset.source = source;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
  }

  function hidePersistentToast(source) {
    if (!toastEl || toastEl.dataset.source !== source) return;
    toastEl.classList.remove('is-visible');
    toastEl.dataset.source = '';
  }

  // Frosted header on scroll
  function updateHeader() {
    header?.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Mobile menu
  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle?.addEventListener('click', () => {
    setMobileMenu(!mobileMenu?.classList.contains('is-open'));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // Subtle damped hero mouse parallax
  if (hero && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function tick() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      document.documentElement.style.setProperty('--px', currentX.toFixed(4));
      document.documentElement.style.setProperty('--py', currentY.toFixed(4));
      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    const requestTick = () => {
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };

    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      requestTick();
    });

    hero.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      requestTick();
    });
  }

  // Pointer-reactive background shade: #e9eae9 at center, subtly darker toward edges
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const CENTER_RGB = [233, 234, 233]; // #e9eae9 (original template color)
    const EDGE_RGB = [215, 216, 215];   // #d7d8d7 (subtle shade darker outward)
    let targetDist = 0;
    let currentDist = 0;
    let bgRafId = null;

    function tickBg() {
      currentDist += (targetDist - currentDist) * 0.08;
      if (Math.abs(targetDist - currentDist) <= 0.002) {
        currentDist = targetDist;
      }
      const r = Math.round(CENTER_RGB[0] + (EDGE_RGB[0] - CENTER_RGB[0]) * currentDist);
      const g = Math.round(CENTER_RGB[1] + (EDGE_RGB[1] - CENTER_RGB[1]) * currentDist);
      const b = Math.round(CENTER_RGB[2] + (EDGE_RGB[2] - CENTER_RGB[2]) * currentDist);
      document.documentElement.style.setProperty('--bg-r', String(r));
      document.documentElement.style.setProperty('--bg-g', String(g));
      document.documentElement.style.setProperty('--bg-b', String(b));
      if (currentDist !== targetDist) {
        bgRafId = requestAnimationFrame(tickBg);
      } else {
        bgRafId = null;
      }
    }

    const requestBgTick = () => {
      if (bgRafId === null) bgRafId = requestAnimationFrame(tickBg);
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        targetDist = Math.min(1, Math.hypot(nx, ny));
        requestBgTick();
      },
      { passive: true }
    );

    document.documentElement.addEventListener('pointerleave', () => {
      targetDist = 0;
      requestBgTick();
    });
  }

  // ============================================================
  // GitHub Live Project Fetcher (all complete non-fork repos)
  // ============================================================
  const GITHUB_USER = 'PrinceSharma1608';

  const REPO_META = {
    atlantic: {
      title: 'MUJ Atlantic',
      category: 'Full-Stack',
      summary: 'Manipal University Jaipur’s all-in-one placement portal built in TypeScript.',
      live: 'https://atlantic-red.vercel.app',
      priority: 1,
    },
    naturaPulse: {
      title: 'CommunityPulse',
      category: 'AI & ML',
      summary: 'Multimodal crisis coordination & emergency response command center powered by Gemini 2.0 Flash and live Leaflet heatmaps.',
      priority: 2,
    },
    tradeFoxBx: {
      title: 'TradeFox Backend',
      category: 'Backend',
      summary: 'Java backend service powering the TradeFox trading platform APIs and core workflows.',
      live: 'https://tradefoxf.vercel.app',
      priority: 3,
    },
    tradefoxF: {
      title: 'TradeFox Frontend',
      category: 'Full-Stack',
      summary: 'Live JavaScript web interface for the TradeFox trading platform.',
      live: 'https://tradefoxf.vercel.app',
      priority: 4,
    },
    aisc: {
      title: 'Chess Arena',
      category: 'AI & ML',
      summary: 'Pygame desktop chess arena with Stockfish integration and a custom Minimax search visualizer.',
      priority: 5,
    },
    aurum: {
      title: 'Aurum',
      category: 'AI & ML',
      summary: 'Predictive analytics Streamlit app estimating used device prices from trained regression notebooks.',
      priority: 6,
    },
    UAPISS: {
      title: 'Universal API Security',
      category: 'Backend',
      summary: 'Proxy-layer security system monitoring API traffic in real time with anomaly detection and access controls.',
      priority: 7,
    },
    PrepMate: {
      title: 'PrepMate',
      category: 'Mobile',
      summary: 'Native Android study and placement preparation companion app written in Kotlin.',
      priority: 8,
    },
    sharetxtB: {
      title: 'ShareTXT Backend',
      category: 'Backend',
      summary: 'Java backend service handling storage and delivery for the ShareTXT web app.',
      priority: 9,
    },
    sharetxtF: {
      title: 'ShareTXT Frontend',
      category: 'Full-Stack',
      summary: 'Minimalist web frontend for fast text snippet sharing.',
      priority: 10,
    },
    Hozen: {
      title: 'Hozen (Jishu Hozen)',
      category: 'Backend',
      summary: 'Java backend application built for industrial Jishu Hozen maintenance workflows.',
      priority: 11,
    },
    Jishu: {
      title: 'Jishu Web App',
      category: 'Full-Stack',
      summary: 'Deployed JavaScript web companion for Jishu maintenance tracking.',
      live: 'https://laung-five.vercel.app',
      priority: 12,
    },
    'task-manager': {
      title: 'Smart Task Manager',
      category: 'Full-Stack',
      summary: 'Personal task manager to organize and prioritize daily tasks by deadlines and urgency.',
      priority: 13,
    },
    Cartera: {
      title: 'Cartera',
      category: 'Full-Stack',
      summary: 'Original personal portfolio site for princesharma.me with bento layout and interactive resume.',
      priority: 14,
    },
    aaluPoori: {
      title: 'aaluPoori',
      category: 'Backend',
      summary: 'Java application project with community star on GitHub.',
      priority: 15,
    },
    forgeTrack: {
      title: 'ForgeTrack',
      category: 'Full-Stack',
      summary: 'Web tracking interface built with HTML, CSS, and clean browser interactions.',
      priority: 16,
    },
    PBL: {
      title: 'PBL-2 Homepage',
      category: 'Full-Stack',
      summary: 'Academic project-based learning (PBL-2) web homepage.',
      priority: 17,
    },
  };

  // Fallback list in case GitHub API is offline or rate-limited
  const FALLBACK_REPOS = Object.entries(REPO_META).map(([name, meta]) => ({
    name,
    description: meta.summary,
    language:
      meta.category === 'AI & ML' ? 'Python'
        : meta.category === 'Mobile' ? 'Kotlin'
          : meta.category === 'Backend' ? 'Java'
            : 'TypeScript',
    stargazers_count: ['aisc', 'Cartera', 'aaluPoori'].includes(name) ? 1 : 0,
    fork: false,
    homepage: meta.live || null,
    html_url: `https://github.com/${GITHUB_USER}/${name}`,
  }));

  function inferCategory(repo) {
    const meta = REPO_META[repo.name];
    if (meta?.category) return meta.category;
    const lang = (repo.language || '').toLowerCase();
    const desc = (repo.description || '').toLowerCase();
    if (lang === 'kotlin' || desc.includes('android') || desc.includes('mobile')) return 'Mobile';
    if (lang === 'jupyter notebook' || desc.includes('ml') || desc.includes('ai') || desc.includes('predict')) return 'AI & ML';
    if (lang === 'java' || lang === 'python' || desc.includes('backend') || desc.includes('api')) return 'Backend';
    return 'Full-Stack';
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function renderRepos(repos, sourceLabel) {
    if (!workGrid) return;

    const complete = repos
      .filter((r) => !r.fork && !r.archived && r.name !== 'pblPulse')
      .map((r) => {
        const meta = REPO_META[r.name] || {};
        return {
          name: r.name,
          title: meta.title || r.name,
          summary: meta.summary || r.description || 'Completed repository published on GitHub.',
          language: r.language || 'Code',
          category: inferCategory(r),
          live: meta.live || (r.homepage && /^https?:\/\//i.test(r.homepage) ? r.homepage : ''),
          url: r.html_url || `https://github.com/${GITHUB_USER}/${r.name}`,
          stars: Number(r.stargazers_count || 0),
          priority: meta.priority ?? 50,
        };
      })
      .sort((a, b) => a.priority - b.priority || b.stars - a.stars);

    workGrid.innerHTML = complete
      .map(
        (repo) => `
        <article class="repo-card" data-category="${escapeHtml(repo.category)}">
          <div>
            <div class="repo-top">
              <span class="repo-lang">${escapeHtml(repo.language)}</span>
              ${repo.live ? '<span class="repo-badge-live">Live</span>' : `<span class="repo-lang">${escapeHtml(repo.category)}</span>`}
            </div>
            <h3>${escapeHtml(repo.title)}</h3>
            <p>${escapeHtml(repo.summary)}</p>
          </div>
          <div class="repo-bottom">
            <div class="work-links">
              ${repo.live ? `<a href="${escapeHtml(repo.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
              <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
            ${repo.stars > 0 ? `<span class="repo-stars">★ ${repo.stars}</span>` : ''}
          </div>
        </article>`
      )
      .join('');

    if (projectsStatus) {
      projectsStatus.textContent = `Showing ${complete.length} completed repositories from @${GITHUB_USER}${sourceLabel}.`;
    }

    applyFilter(currentFilter);
  }

  function applyFilter(category) {
    const valid = ['All', 'Full-Stack', 'Backend', 'AI & ML', 'Mobile'];
    currentFilter = valid.includes(category) ? category : 'All';

    filterChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.projectFilter === currentFilter);
    });

    document.querySelectorAll('.repo-card').forEach((card) => {
      const match = currentFilter === 'All' || card.dataset.category === currentFilter;
      card.classList.toggle('is-hidden', !match);
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      applyFilter(chip.dataset.projectFilter || 'All');
    });
  });

  document.querySelectorAll('.skill-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      applyFilter(pill.dataset.filter || 'All');
      document.getElementById('work')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  async function loadGitHubProjects() {
    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error('Empty repo list');
      renderRepos(data, ' (synced live)');
    } catch {
      renderRepos(FALLBACK_REPOS, ' (cached snapshot)');
    }
  }

  loadGitHubProjects();

  // Contact modal
  function openModal() {
    if (!contactModal) return;
    setMobileMenu(false);
    contactModal.classList.add('is-open');
    contactModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!contactModal) return;
    contactModal.classList.remove('is-open');
    contactModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-contact]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  closeModalBtn?.addEventListener('click', closeModal);
  contactModal?.addEventListener('click', (e) => {
    if (e.target === contactModal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setMobileMenu(false);
    }
  });

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('contactSubmitBtn');
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || 'there').trim();
    const originalLabel = submitBtn?.textContent || 'Send message';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        contactForm.reset();
        closeModal();
        showToast(`Thanks, ${name}! Your message has been sent.`);
      } else {
        showToast('Could not send message. Please email princesharma0816@gmail.com.');
      }
    } catch {
      showToast('Network error. Please email princesharma0816@gmail.com.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });

  // One-click Gmail copy
  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'princesharma0816@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(email);
    }
  });

  // Footer location hover/focus/tap toast
  const LOCATION_TOAST = 'Currently residing in Jaipur';
  footerLocation?.addEventListener('mouseenter', () => {
    showPersistentToast(LOCATION_TOAST, 'location');
  });
  footerLocation?.addEventListener('mouseleave', () => {
    hidePersistentToast('location');
  });
  footerLocation?.addEventListener('focus', () => {
    showPersistentToast(LOCATION_TOAST, 'location');
  });
  footerLocation?.addEventListener('blur', () => {
    hidePersistentToast('location');
  });
  footerLocation?.addEventListener('click', () => {
    if (!window.matchMedia('(hover: hover)').matches) {
      showToast(LOCATION_TOAST);
    }
  });
})();
