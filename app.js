/* ==========================================================================
   PARTH PATIL — PORTFOLIO INTERACTIONS & DATA
   Clean vanilla JS · Zero dependencies · Accessible
   ========================================================================== */

/**
 * Easy-to-update "Currently Working On" items.
 * Edit this array whenever your focus changes.
 */
const NOW_ITEMS = [
    {
        tag: 'Active Build',
        title: 'AI-Assisted Cloud Ops',
        description:
            'Refining Kubernetes deployment workflows and Llama 3.3 log analysis pipelines via Groq for faster root-cause diagnostics.'
    },
    {
        tag: 'Deepening',
        title: 'Full-Stack Architecture',
        description:
            'Strengthening system design skills across React frontends, FastAPI/Node.js microservices, and PostgreSQL data modeling.'
    },
    {
        tag: 'Leadership',
        title: 'SIESGST ACM Chapter',
        description:
            'Coordinating technical workshops, student initiatives, and collaborative engineering events as Joint Secretary.'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initNowSection();
    initThemeToggle();
    initLiveClock();
    initHeaderAndProgress();
    initMobileMenu();
    initRevealObserver();
    initActiveNavTracking();
    initCopyEmail();
    initResumeNotice();
    initBackToTop();
    initCustomCursor();
    initMagneticButtons();
});

/* Render "Currently Working On" cards from NOW_ITEMS */
function initNowSection() {
    const grid = document.getElementById('nowGrid');
    if (!grid || !Array.isArray(NOW_ITEMS) || NOW_ITEMS.length === 0) return;

    grid.innerHTML = NOW_ITEMS.map(
        (item) => `
        <article class="now-card reveal">
            <span class="mono now-tag">${escapeHtml(item.tag)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
        </article>`
    ).join('');
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/* Light / Dark Theme Toggle (persisted in localStorage) */
function initThemeToggle() {
    const html = document.documentElement;
    const btn = document.getElementById('themeToggle');
    const label = btn ? btn.querySelector('.theme-label') : null;

    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
        html.setAttribute('data-theme', savedTheme);
    }

    const syncLabel = () => {
        if (!label) return;
        const current = html.getAttribute('data-theme');
        label.textContent = current === 'dark' ? 'Light' : 'Dark';
    };

    syncLabel();

    if (btn) {
        btn.addEventListener('click', () => {
            const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            localStorage.setItem('portfolio-theme', next);
            syncLabel();
        });
    }
}

/* Live Mumbai (IST) Clock in Header */
function initLiveClock() {
    const clockEl = document.getElementById('liveClock');
    if (!clockEl) return;

    const update = () => {
        try {
            const formatted = new Intl.DateTimeFormat('en-IN', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).format(new Date());
            clockEl.textContent = `IST ${formatted}`;
        } catch {
            clockEl.textContent = 'IST';
        }
    };

    update();
    setInterval(update, 30000);
}

/* Header Backdrop + Scroll Progress Line */
function initHeaderAndProgress() {
    const header = document.getElementById('siteHeader');
    const progress = document.getElementById('scrollProgress');

    const onScroll = () => {
        const y = window.scrollY;
        if (header) {
            header.classList.toggle('scrolled', y > 24);
        }
        if (progress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
            progress.style.width = `${pct}%`;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* Responsive Mobile Menu Drawer */
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    const setOpen = (isOpen) => {
        toggle.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        menu.classList.toggle('open', isOpen);
        menu.setAttribute('aria-hidden', String(!isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => {
        setOpen(!menu.classList.contains('open'));
    });

    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
            setOpen(false);
        }
    });
}

/* Subtle Scroll Reveal via IntersectionObserver */
function initRevealObserver() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    // Guarantee hero elements show immediately on load
    document.querySelectorAll('#home .reveal').forEach((el, idx) => {
        setTimeout(() => el.classList.add('is-visible'), 70 * idx);
    });
}

/* Active Section Highlight in Navigation */
function initActiveNavTracking() {
    const navLinks = document.querySelectorAll('.nav-center .nav-link');
    const sections = ['work', 'projects', 'about', 'contact']
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    navLinks.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        },
        { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
}

/* Copy Email with Toast Feedback */
function initCopyEmail() {
    const btn = document.getElementById('copyEmailBtn');
    if (!btn) return;

    btn.addEventListener('click', async () => {
        const email = btn.getAttribute('data-email') || 'parthvp1603@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            showToast('Email copied to clipboard');
        } catch {
            showToast(email);
        }
    });
}

/* Resume PDF placeholder toast (until user drops PDF into folder) */
function initResumeNotice() {
    const btn = document.getElementById('resumeBtn');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
        if (btn.getAttribute('href') === '#resume-todo') {
            e.preventDefault();
            showToast('TODO: Add Parth_Patil_Resume.pdf to enable download');
        }
    });
}

/* Back to Top */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* Minimal Toast Notification */
let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* Subtle Desktop Custom Cursor */
function initCustomCursor() {
    if (
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        return;
    }

    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
        document.body.classList.add('cursor-active');
    });

    document.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-active');
    });

    const hoverTargets = 'a, button, .case-card, .ledger-row, .now-card';
    document.querySelectorAll(hoverTargets).forEach((el) => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    const animateRing = () => {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);
}

/* Subtle Magnetic Hover on Primary CTA Buttons */
function initMagneticButtons() {
    if (
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        return;
    }

    document.querySelectorAll('[data-magnetic]').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0px, 0px)';
        });
    });
}
