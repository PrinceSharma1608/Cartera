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
  const instaBtn = document.getElementById('instaBtn');
  const leetcodeBtn = document.getElementById('leetcodeBtn');
  const footerLocation = document.getElementById('footerLocation');
  const toastEl = document.getElementById('toast');
  const projectsList = document.getElementById('projectsList');
  const projectNestedCard = document.getElementById('projectNestedCard');
  const stageBubblesLeft = document.getElementById('stageBubblesLeft');
  const stageBubblesRight = document.getElementById('stageBubblesRight');
  const nestedImage = document.getElementById('nestedImage');
  const nestedCategory = document.getElementById('nestedCategory');
  const nestedTitle = document.getElementById('nestedTitle');
  const nestedDesc = document.getElementById('nestedDesc');
  const nestedGithub = document.getElementById('nestedGithub');
  const nestedLive = document.getElementById('nestedLive');
  const nestedMeta = document.getElementById('nestedMeta');
  const projectsStatus = document.getElementById('projectsStatus');
  const filterChips = document.querySelectorAll('.filter-chip');

  let currentFilter = 'All';
  let allProjects = [];
  let activeProjectId = '';
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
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
  // GitHub Live Project Fetcher — 10 Unified Projects
  // Merges paired frontend + backend repositories into single projects
  // ============================================================
  const GITHUB_USER = 'PrinceSharma1608';

  const PROJECT_SPECS = [
    {
      id: 'muj-atlantic',
      repos: ['atlantic'],
      primaryRepo: 'atlantic',
      title: 'MUJ Atlantic',
      category: 'Full-Stack',
      slides: [
        ['muj-atlantic.webp', 'Student login'],
        ['muj-atlantic-signup.webp', 'Account setup'],
        ['muj-atlantic-reset.webp', 'Password reset'],
      ],
      summary:
        'Manipal University Jaipur’s all-in-one placement portal built in TypeScript with Python utilities and PostgreSQL storage for drive updates, preparation, and tracking.',
      stack: ['TypeScript', 'React', 'PostgreSQL', 'Python', 'CSS', 'Vercel'],
      live: 'https://atlantic-red.vercel.app',
    },
    {
      id: 'community-pulse',
      repos: ['naturaPulse'],
      primaryRepo: 'naturaPulse',
      title: 'CommunityPulse',
      category: 'AI & ML',
      slides: [
        ['community-pulse.webp', 'Emergency reporting'],
        ['community-pulse-track.webp', 'Report tracking'],
        ['community-pulse-safety.webp', 'Safety resources'],
      ],
      summary:
        'Multimodal crisis coordination and emergency response command center powered by Gemini 2.0 Flash with live Leaflet incident heatmaps and AI triage.',
      stack: ['Gemini 2.0', 'React', 'TypeScript', 'Node.js', 'Leaflet', 'CSS'],
      live: '',
    },
    {
      id: 'tradefox',
      repos: ['tradefoxF', 'tradeFoxBx'],
      primaryRepo: 'tradefoxF',
      title: 'TradeFox',
      category: 'Full-Stack',
      slides: [
        ['tradefox.webp', 'Trading account login'],
        ['tradefox-signup.webp', 'Create an account'],
        ['tradefox-dark.webp', 'Dark mode'],
      ],
      summary:
        'Full-stack paper trading terminal uniting a Spring Boot & PostgreSQL backend with a Groww-inspired web interface for simulated trading and persistent portfolios.',
      stack: ['Spring Boot', 'Java', 'PostgreSQL', 'JavaScript', 'HTML & CSS', 'Vercel'],
      live: 'https://tradefoxf.vercel.app',
      extraRepoLabel: 'Backend repo',
      extraRepoName: 'tradeFoxBx',
    },
    {
      id: 'jishu-hozen',
      repos: ['Jishu', 'Hozen'],
      primaryRepo: 'Jishu',
      title: 'Jishu Hozen',
      category: 'Full-Stack',
      slides: [
        ['jishu-hozen.webp', 'Assembly line'],
        ['jishu-hozen-plant2.webp', 'Production floor'],
        ['jishu-hozen-plant3.webp', 'Robotic assembly'],
        ['jishu-hozen-plant4.webp', 'Truck assembly'],
      ],
      summary:
        'Tata Motors Lucknow autonomous maintenance portal uniting the Java Spring Boot backend (Hozen) with a responsive React & Vite floor dashboard (Jishu).',
      stack: ['Spring Boot', 'Java', 'React', 'Vite', 'JavaScript', 'Vercel'],
      live: 'https://laung-five.vercel.app',
      extraRepoLabel: 'Backend repo',
      extraRepoName: 'Hozen',
    },
    {
      id: 'chess-arena',
      repos: ['aisc'],
      primaryRepo: 'aisc',
      title: 'Chess Arena',
      category: 'AI & ML',
      slides: [
        ['chess-arena.webp', 'Play with Stockfish'],
        ['chess-arena-compare.webp', 'Algorithm comparison'],
        ['chess-arena-difficulty.webp', 'Difficulty settings'],
        ['chess-arena-menu.webp', 'Main menu'],
      ],
      summary:
        'Desktop chess arena built with Pygame, python-chess, and bundled Stockfish featuring Easy, Medium, and Hard depth modes alongside a Minimax search visualizer.',
      stack: ['Python', 'Pygame', 'Stockfish', 'python-chess', 'Minimax', 'Search AI'],
      live: '',
    },
    {
      id: 'aurum',
      repos: ['aurum'],
      primaryRepo: 'aurum',
      title: 'Aurum',
      category: 'AI & ML',
      slides: [['aurum.svg', 'Project preview']],
      summary:
        'Predictive analytics Streamlit application estimating used smartphone prices from regression models trained and evaluated inside Jupyter notebooks.',
      stack: ['Python', 'Streamlit', 'Jupyter', 'Regression', 'Pandas', 'Scikit-Learn'],
      live: '',
    },
    {
      id: 'uapiss',
      repos: ['UAPISS'],
      primaryRepo: 'UAPISS',
      title: 'UAPISS',
      category: 'Backend',
      slides: [['uapiss.svg', 'Project preview']],
      summary:
        'Universal API Security System — a proxy-layer security gateway monitoring live API traffic with anomaly detection, request inspection, and access controls.',
      stack: ['Python', 'API Proxy', 'Security', 'Rate Limit', 'Telemetry', 'Auth'],
      live: '',
    },
    {
      id: 'prepmate',
      repos: ['PrepMate'],
      primaryRepo: 'PrepMate',
      title: 'PrepMate',
      category: 'Mobile',
      slides: [['prepmate.svg', 'Project preview']],
      summary:
        'Native Android companion app written in Kotlin for organizing study roadmaps, daily revision goals, and placement preparation workflows.',
      stack: ['Kotlin', 'Android', 'Material UI', 'XML', 'Study Tracker', 'Mobile'],
      live: '',
    },
    {
      id: 'sharetxt',
      repos: ['sharetxtF', 'sharetxtB'],
      primaryRepo: 'sharetxtF',
      title: 'ShareTXT',
      category: 'Full-Stack',
      slides: [
        ['sharetxt.webp', 'Transfer options'],
        ['sharetxt-send.webp', 'Send text'],
        ['sharetxt-receive.webp', 'Receive text'],
      ],
      summary:
        'Minimalist text-snippet sharing platform uniting a Java backend storage service with a clean, fast browser interface to create, view, and share notes.',
      stack: ['Java', 'REST API', 'JavaScript', 'HTML', 'CSS', 'Snippets'],
      live: '',
      extraRepoLabel: 'Backend repo',
      extraRepoName: 'sharetxtB',
    },
    {
      id: 'task-manager',
      repos: ['task-manager'],
      primaryRepo: 'task-manager',
      title: 'Smart Task Manager',
      category: 'Full-Stack',
      slides: [
        ['task-manager.webp', 'Active tasks'],
        ['task-manager-new.webp', 'New task'],
        ['task-manager-priority.webp', 'High priority'],
      ],
      summary:
        'Lightweight personal task manager designed to organize, filter, and prioritize daily assignments by deadlines and urgency.',
      stack: ['JavaScript', 'HTML', 'CSS', 'DOM State', 'LocalStorage', 'Productivity'],
      live: '',
    },
  ];

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function buildUnifiedProjects(rawRepos) {
    const byName = new Map();
    if (Array.isArray(rawRepos)) {
      rawRepos.forEach((r) => {
        if (r && !r.fork && !r.archived && r.name) {
          byName.set(r.name, r);
        }
      });
    }

    return PROJECT_SPECS.slice(0, 10).map((spec) => {
      const matched = spec.repos.map((n) => byName.get(n)).filter(Boolean);
      const primary = byName.get(spec.primaryRepo) || matched[0] || {};
      const liveFromApi = matched
        .map((r) => r.homepage)
        .find((u) => typeof u === 'string' && /^https?:\/\//i.test(u));
      const stars = matched.reduce((sum, r) => sum + Number(r.stargazers_count || 0), 0);

      return {
        id: spec.id,
        title: spec.title,
        category: spec.category,
        slides: spec.slides,
        summary: spec.summary,
        stack: spec.stack,
        githubUrl: primary.html_url || `https://github.com/${GITHUB_USER}/${spec.primaryRepo}`,
        liveUrl: liveFromApi || spec.live || '',
        extraRepoLabel: spec.extraRepoLabel || '',
        extraRepoUrl: spec.extraRepoName ? `https://github.com/${GITHUB_USER}/${spec.extraRepoName}` : '',
        stars,
        repoCount: spec.repos.length,
      };
    });
  }

  function renderBubbles(container, items) {
    if (!container) return;
    container.innerHTML = items
      .map((label) => `<span class="tech-bubble">${escapeHtml(label)}</span>`)
      .join('');
  }

  const gallery = document.querySelector('.gallery-controls');
  const toggle = gallery.querySelector('.gallery-toggle');
  let currentProject;
  let slideIndex = 0;
  let slideTimer;
  let swapTimer;
  let paused = prefersReducedMotion;
  let inView = false;

  function scheduleSlide() {
    clearTimeout(slideTimer);
    if (!paused && inView && !document.hidden && !gallery.hidden) {
      slideTimer = setTimeout(() => showSlide(slideIndex + 1), 5000);
    }
  }

  function showSlide(index) {
    const { slides, title } = currentProject;
    slideIndex = (index + slides.length) % slides.length;
    const [file, caption] = slides[slideIndex];
    nestedImage.src = 'assets/projects/' + file;
    nestedImage.alt = title + ' — ' + caption;
    gallery.hidden = slides.length < 2;
    gallery.querySelector('.gallery-caption').textContent = caption;
    gallery.querySelector('.gallery-count').textContent = (slideIndex + 1) + ' / ' + slides.length;
    scheduleSlide();
  }

  function setPaused(value) {
    paused = value;
    toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    toggle.querySelector('path').setAttribute('d', paused ? 'M4 2l10 6-10 6z' : 'M3 2h3v12H3zm7 0h3v12h-3z');
    scheduleSlide();
  }

  setPaused(paused);
  toggle.addEventListener('click', () => setPaused(!paused));
  gallery.querySelector('.gallery-prev').addEventListener('click', () => showSlide(slideIndex - 1));
  gallery.querySelector('.gallery-next').addEventListener('click', () => showSlide(slideIndex + 1));
  document.addEventListener('visibilitychange', scheduleSlide);
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.5;
    scheduleSlide();
  }, { threshold: 0.5 }).observe(nestedImage);

  let touchStart;
  nestedImage.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  nestedImage.addEventListener('touchend', (event) => {
    if (!touchStart || gallery.hidden) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) showSlide(slideIndex + (dx < 0 ? 1 : -1));
  });

  function selectProject(projectId, animate = true) {
    const project = allProjects.find((p) => p.id === projectId);
    if (!project) return;
    activeProjectId = project.id;
    clearTimeout(swapTimer);
    clearTimeout(slideTimer);

    document.querySelectorAll('.project-list-card').forEach((card) => {
      const isSelected = card.dataset.projectId === project.id;
      card.classList.toggle('is-active', isSelected);
      card.setAttribute('aria-selected', String(isSelected));
    });

    const applyContent = () => {
      currentProject = project;
      showSlide(0);
      projectNestedCard?.classList.remove('is-swapping');
      if (nestedCategory) nestedCategory.textContent = project.category;
      if (nestedTitle) nestedTitle.textContent = project.title;
      if (nestedDesc) nestedDesc.textContent = project.summary;
      if (nestedGithub) {
        nestedGithub.href = project.githubUrl;
        nestedGithub.setAttribute('aria-label', `Open ${project.title} on GitHub`);
      }

      if (nestedLive) {
        if (project.liveUrl) {
          nestedLive.classList.remove('is-disabled');
          nestedLive.setAttribute('href', project.liveUrl);
          nestedLive.setAttribute('target', '_blank');
          nestedLive.setAttribute('rel', 'noopener noreferrer');
          nestedLive.removeAttribute('aria-disabled');
          nestedLive.setAttribute('aria-label', `Open ${project.title} live demo`);
          nestedLive.innerHTML = '<span>Live</span><span class="arrow-glyph" aria-hidden="true">↗</span>';
        } else {
          nestedLive.classList.add('is-disabled');
          nestedLive.removeAttribute('href');
          nestedLive.removeAttribute('target');
          nestedLive.removeAttribute('rel');
          nestedLive.setAttribute('aria-disabled', 'true');
          nestedLive.setAttribute('aria-label', `${project.title} has no live deployment`);
          nestedLive.innerHTML = '<span>Local</span><span class="arrow-glyph" aria-hidden="true">↗</span>';
        }
      }

      if (nestedMeta) {
        const parts = [];
        if (project.repoCount > 1 && project.extraRepoUrl) {
          parts.push(`<span>Unified frontend &amp; backend</span>`);
          parts.push(
            `<a href="${escapeHtml(project.extraRepoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.extraRepoLabel)} ↗</a>`
          );
        }
        if (project.stars > 0) {
          parts.push(`<span>★ ${project.stars}</span>`);
        }
        nestedMeta.innerHTML = parts.join('');
      }

      const leftItems = project.stack.slice(0, 3);
      const rightItems = project.stack.slice(3, 6);
      renderBubbles(stageBubblesLeft, leftItems);
      renderBubbles(stageBubblesRight, rightItems);
    };

    if (!animate || prefersReducedMotion || !projectNestedCard) {
      applyContent();
      return;
    }

    projectNestedCard.classList.add('is-swapping');
    swapTimer = setTimeout(applyContent, 90);
  }

  function renderProjectList(projects, sourceLabel) {
    if (!projectsList) return;
    allProjects = projects;

    projectsList.innerHTML = allProjects
      .map(
        (p, idx) => `
        <button
          type="button"
          class="project-list-card${idx === 0 ? ' is-active' : ''}"
          role="tab"
          aria-selected="${idx === 0 ? 'true' : 'false'}"
          data-project-id="${escapeHtml(p.id)}"
          data-category="${escapeHtml(p.category)}"
        >
          <span class="plc-left">
            <span class="plc-index">${String(idx + 1).padStart(2, '0')}</span>
            <span class="plc-title">${escapeHtml(p.title)}</span>
          </span>
        </button>`
      )
      .join('');

    projectsList.querySelectorAll('.project-list-card').forEach((card) => {
      const id = card.dataset.projectId || '';
      card.addEventListener('mouseenter', () => {
        if (activeProjectId !== id) selectProject(id, true);
      });
      card.addEventListener('focus', () => {
        if (activeProjectId !== id) selectProject(id, true);
      });
      card.addEventListener('click', () => {
        selectProject(id, true);
      });
    });

    if (projectsStatus) {
      projectsStatus.textContent = `Showing ${allProjects.length} unified projects from @${GITHUB_USER}${sourceLabel} — paired frontend & backend repos merged.`;
    }

    applyFilter(currentFilter, false);
  }

  function applyFilter(category, animate = true) {
    const valid = ['All', 'Full-Stack', 'Backend', 'AI & ML', 'Mobile'];
    currentFilter = valid.includes(category) ? category : 'All';

    filterChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.projectFilter === currentFilter);
    });

    let firstVisibleId = '';
    let activeStillVisible = false;

    document.querySelectorAll('.project-list-card').forEach((card) => {
      const match = currentFilter === 'All' || card.dataset.category === currentFilter;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        if (!firstVisibleId) firstVisibleId = card.dataset.projectId || '';
        if (card.dataset.projectId === activeProjectId) activeStillVisible = true;
      }
    });

    if (!activeStillVisible && firstVisibleId) {
      selectProject(firstVisibleId, animate);
    } else if (activeProjectId) {
      selectProject(activeProjectId, false);
    }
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
      renderProjectList(buildUnifiedProjects(data), ' (synced live)');
    } catch {
      renderProjectList(buildUnifiedProjects([]), ' (cached snapshot)');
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

  // Instagram popup toggle on click (also shows on hover/focus via CSS)
  function setInstaOpen(open) {
    if (!instaBtn) return;
    instaBtn.classList.toggle('is-open', open);
    instaBtn.setAttribute('aria-expanded', String(open));
  }

  instaBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setInstaOpen(!instaBtn.classList.contains('is-open'));
  });

  document.addEventListener('click', (e) => {
    if (instaBtn && !instaBtn.contains(e.target)) {
      setInstaOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setInstaOpen(false);
  });

  // Temporary notice until LeetCode handle is supplied
  leetcodeBtn?.addEventListener('click', () => {
    showToast('LeetCode profile link coming soon.');
  });

  // Footer location popup toggle on click (also shows on hover/focus via CSS)
  function setLocationOpen(open) {
    if (!footerLocation) return;
    footerLocation.classList.toggle('is-open', open);
    footerLocation.setAttribute('aria-expanded', String(open));
  }

  footerLocation?.addEventListener('click', (e) => {
    e.stopPropagation();
    setLocationOpen(!footerLocation.classList.contains('is-open'));
  });

  document.addEventListener('click', (e) => {
    if (footerLocation && !footerLocation.contains(e.target)) {
      setLocationOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setLocationOpen(false);
  });
})();
