// Portfolio Logic & Micro-Animations

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initStatsCounter();
    initTerminalForm();
    initCard3DTilt();
    initNavigationTracker();
    initThemeToggle();
    initResumeDropdown();
    initGitHubFetch();
    initProjectNavigation();
});

/* 1. Typing Subtitle Animation */
function initTypingEffect() {
    const targetElement = document.getElementById('typing-text');
    if (!targetElement) return;

    const phrases = [
        "predictive ML models.",
        "secure Spring Boot APIs.",
        "robust PostgreSQL database schemas.",
        "data-driven engineering solutions."
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 75;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            targetElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 35;
        } else {
            targetElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 75;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    setTimeout(type, 500);
}

/* 2. Stats Number Count-Up Animation */
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    if (stats.length === 0) return;

    const animateCount = (element) => {
        const target = parseFloat(element.getAttribute('data-target'), 10);
        let current = 0;
        const duration = 1200; // ms
        const increment = target / (duration / 16); // ~60fps

        const updateCount = () => {
            current += increment;
            if (current < target) {
                if (target % 1 !== 0) {
                    element.textContent = current.toFixed(1);
                } else {
                    element.textContent = Math.floor(current);
                }
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = target + (target === 8.7 ? '' : '+');
            }
        };

        requestAnimationFrame(updateCount);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

/* 3. Clean Contact Form Submission Handler (Integrated with Formspree) */
function initTerminalForm() {
    const form = document.getElementById('contact-form');
    const output = document.getElementById('form-output');
    if (!form || !output) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        output.style.display = 'block';
        output.className = 'form-status-msg';
        output.textContent = 'Transmitting message...';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                output.className = 'form-status-msg success';
                output.textContent = '✓ Message transmitted successfully! I will reach out to you soon.';
                form.reset();
            } else {
                const data = await response.json();
                output.className = 'form-status-msg error';
                output.textContent = '✗ Transmission failed: ' + (data.errors ? data.errors.map(err => err.message).join(', ') : 'Server Error');
            }
        } catch (error) {
            output.className = 'form-status-msg error';
            output.textContent = '✗ Connection error. Please check your network and try again.';
        }
    });
}

/* 4. Interactive 3D Card Hover Perspective Tilt */
function initCard3DTilt() {
    const cards = document.querySelectorAll('.bento-card');
    
    if (window.matchMedia('(hover: hover)').matches) {
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const maxRotateX = 3;
                const maxRotateY = -3;
                
                const rotateX = ((y - centerY) / centerY) * maxRotateX;
                const rotateY = ((x - centerX) / centerX) * maxRotateY;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            });
        });
    }
}

/* 5. Sidebar Navigation Tracker */
function initNavigationTracker() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

/* 6. Theme Toggle Logic (Light / Dark Mode) */
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    // Check saved theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        document.body.classList.add('light-mode');
        toggleBtn.innerHTML = '<span class="toggle-icon">☾</span> Dark Mode';
    }

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        let theme = 'dark';
        if (document.body.classList.contains('light-mode')) {
            theme = 'light';
            toggleBtn.innerHTML = '<span class="toggle-icon">☾</span> Dark Mode';
        } else {
            toggleBtn.innerHTML = '<span class="toggle-icon">☀</span> Light Mode';
        }
        localStorage.setItem('theme', theme);
    });
}

/* 7. Sidebar Resume Dropdown Toggle */
function initResumeDropdown() {
    const container = document.getElementById('resume-dropdown-container');
    const trigger = document.getElementById('resume-dropdown-btn');
    if (!container || !trigger) return;

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        container.classList.toggle('open');
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
        if (!container.contains(e.target)) {
            container.classList.remove('open');
        }
    });

    // Close dropdown when mouse leaves the container (prevents sticking on desktop after clicks)
    container.addEventListener('mouseleave', () => {
        container.classList.remove('open');
    });
}

/* 8. Live GitHub API Profile Fetching & UI Integration */
async function initGitHubFetch() {
    const username = 'PrinceSharma1608';
    const cacheKey = 'github_profile_data';
    const cacheTimeKey = 'github_profile_timestamp';
    const cacheDuration = 3600000; // 1 hour cache lifetime (in ms)

    // Try cache first
    try {
        const cachedData = localStorage.getItem(cacheKey);
        const cachedTime = localStorage.getItem(cacheTimeKey);

        if (cachedData && cachedTime && (Date.now() - parseInt(cachedTime, 10) < cacheDuration)) {
            const data = JSON.parse(cachedData);
            updateGitHubDOM(data);
            return;
        }
    } catch (e) {
        console.warn('Failed to read GitHub profile cache:', e);
    }

    // Fetch live data from GitHub API
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (response.ok) {
            const data = await response.json();
            
            // Cache data for future loads
            try {
                localStorage.setItem(cacheKey, JSON.stringify(data));
                localStorage.setItem(cacheTimeKey, Date.now().toString());
            } catch (e) {
                console.warn('Failed to write GitHub profile cache:', e);
            }
            
            updateGitHubDOM(data);
        } else {
            console.warn(`GitHub API returned status ${response.status}. Falling back to cached or default data.`);
            fallbackToCache(cacheKey);
        }
    } catch (error) {
        console.error('Network error fetching GitHub profile:', error);
        fallbackToCache(cacheKey);
    }
}

function fallbackToCache(cacheKey) {
    try {
        const cachedData = localStorage.getItem(cacheKey);
        if (cachedData) {
            const data = JSON.parse(cachedData);
            updateGitHubDOM(data);
        }
    } catch (e) {
        console.error('Failed to parse cached GitHub fallback data:', e);
    }
}

function updateGitHubDOM(data) {
    if (!data) return;

    // 1. Update Main Hero Avatar with high fidelity styling (replaces SVG placeholder)
    const avatarRing = document.querySelector('.hero-avatar-sec .avatar-ring');
    if (avatarRing && data.avatar_url) {
        avatarRing.innerHTML = `<img src="${data.avatar_url}" alt="${data.name || data.login}" style="border: 2px solid var(--glow-teal); padding: 4px; border-radius: 16px; width: 100%; height: 100%; object-fit: cover; box-shadow: 0 0 15px rgba(16, 185, 129, 0.35);">`;
    }

    // 2. Update GitHub Hover Peek Avatar
    const githubAvatar = document.querySelector('.github-peek-card .peek-avatar');
    if (githubAvatar && data.avatar_url) {
        githubAvatar.innerHTML = `<img src="${data.avatar_url}" alt="${data.name || data.login}">`;
    }

    // 3. Update LinkedIn Hover Peek Avatar (using same live picture)
    const linkedinAvatar = document.querySelector('.linkedin-peek-card .peek-avatar');
    if (linkedinAvatar && data.avatar_url) {
        linkedinAvatar.innerHTML = `<img src="${data.avatar_url}" alt="${data.name || data.login}">`;
    }

    // 4. Update GitHub Hover Peek Name
    const githubName = document.querySelector('.github-peek-card .peek-user-info h5');
    if (githubName && data.name) {
        githubName.textContent = data.name;
    }

    // 5. Update GitHub Hover Peek Username
    const githubLogin = document.querySelector('.github-peek-card .peek-user-info span');
    if (githubLogin && data.login) {
        githubLogin.textContent = `@${data.login}`;
    }

    // 6. Update GitHub Hover Peek Bio
    const githubBio = document.querySelector('.github-peek-card .peek-bio');
    if (githubBio && data.bio) {
        githubBio.textContent = data.bio;
    }

    // 7. Update GitHub Stats
    const githubStatCounts = document.querySelectorAll('.github-peek-card .stat-count');
    const githubStatNames = document.querySelectorAll('.github-peek-card .stat-name');
    
    if (githubStatCounts.length >= 2) {
        githubStatCounts[0].textContent = data.public_repos !== undefined ? data.public_repos : githubStatCounts[0].textContent;
        githubStatCounts[1].textContent = data.followers !== undefined ? data.followers : githubStatCounts[1].textContent;
    }
    
    if (githubStatNames.length >= 2) {
        githubStatNames[1].textContent = 'followers';
    }
}

/* 9. Interactive Task Manager Project Navigation & Redirect */
function initProjectNavigation() {
    const taskManagerProject = document.getElementById('task-manager-project');
    if (!taskManagerProject) return;

    taskManagerProject.addEventListener('click', (e) => {
        e.preventDefault();
        
        // 1. Change URL path to /projects
        history.pushState(null, '', '/projects');
        
        // 2. After a brief delay (600ms), change URL path to /projects/task-manager
        setTimeout(() => {
            history.pushState(null, '', '/projects/task-manager');
            
            // 3. After another brief delay (600ms), redirect to the GitHub Pages site
            setTimeout(() => {
                window.location.href = 'https://princesharma1608.github.io/task-manager/';
            }, 600);
        }, 600);
    });
}
