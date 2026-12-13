/**
 * Main UI Controller — Skills, 7-Step Workflow, Certifications,
 * Navigation Drawer, Scroll-Spy, Scroll-Reveal, Copy Email & Back-to-Top
 */
(() => {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- 1. Render Skills ---------- */
  const skillIcons = {
    data: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
    ml: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    nlp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="M8 9h8M8 13h5"></path></svg>',
    deploy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>'
  };

  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid && data && Array.isArray(data.skills)) {
    skillsGrid.innerHTML = data.skills
      .map(
        (group) => `
          <article class="skill-card reveal">
            <div class="skill-card-head">
              <span class="skill-icon" aria-hidden="true">${skillIcons[group.icon] || skillIcons.data}</span>
              <div>
                <h3>${escapeHtml(group.category)}</h3>
                <p>${escapeHtml(group.subtitle)}</p>
              </div>
            </div>
            <ul class="skill-pills">
              ${group.items.map((item) => `<li class="skill-pill">${escapeHtml(item)}</li>`).join('')}
            </ul>
          </article>
        `
      )
      .join('');
  }

  /* ---------- 2. Render Interactive 7-Step Workflow ---------- */
  const workflowTrack = document.getElementById('workflow-track');
  const workflowDetail = document.getElementById('workflow-detail');

  if (workflowTrack && workflowDetail && data && Array.isArray(data.workflow)) {
    let activeIndex = 0;

    function renderWorkflowDetail(index) {
      const item = data.workflow[index];
      if (!item) return;
      workflowDetail.innerHTML = `
        <div>
          <span class="workflow-detail-eyebrow">Stage ${escapeHtml(item.step)} of ${String(data.workflow.length).padStart(2, '0')}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </div>
        <div class="workflow-outputs">
          <span class="workflow-outputs-title">Key Artifacts</span>
          <ul>
            ${item.outputs.map((out) => `<li>&bull; ${escapeHtml(out)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    function selectStep(index) {
      activeIndex = index;
      const buttons = workflowTrack.querySelectorAll('.workflow-step');
      buttons.forEach((btn, i) => {
        const active = i === activeIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      renderWorkflowDetail(activeIndex);
    }

    workflowTrack.innerHTML = data.workflow
      .map(
        (item, index) => `
          <li>
            <button
              class="workflow-step ${index === 0 ? 'is-active' : ''}"
              type="button"
              role="tab"
              aria-selected="${index === 0 ? 'true' : 'false'}"
              data-step-index="${index}"
            >
              <span class="step-num">${escapeHtml(item.step)}</span>
              <span class="step-label">${escapeHtml(item.shortTitle)}</span>
            </button>
          </li>
        `
      )
      .join('');

    workflowTrack.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-step-index]');
      if (!btn) return;
      selectStep(Number(btn.dataset.stepIndex));
    });

    renderWorkflowDetail(0);
  }

  /* ---------- 3. Render Certifications ---------- */
  const certsList = document.getElementById('certs-list');
  if (certsList && data && Array.isArray(data.certifications)) {
    certsList.innerHTML = data.certifications
      .map(
        (cert) => `
          <article class="cert-card reveal">
            <div class="cert-meta">
              <span class="cert-year">${escapeHtml(cert.year)}</span>
              <div>
                <h3>${escapeHtml(cert.title)}</h3>
                <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
              </div>
            </div>
            <a class="btn btn-secondary btn-sm" href="${escapeHtml(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer">
              View Certificate &rarr;
            </a>
          </article>
        `
      )
      .join('');
  }

  /* ---------- 4. Mobile Navigation Drawer ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setDrawerOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) setDrawerOpen(false);
    });
  }

  /* ---------- 5. Active Navigation Highlight (Scroll-Spy) ---------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------- 6. Subtle Scroll Reveal ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- 7. Copy Email Functionality ---------- */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'sahup9002@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        showToast('Email copied: ' + email);
      } catch (_) {
        showToast('Email: ' + email);
      }
    });
  }

  /* ---------- 8. Resume Download Availability Guard ---------- */
  const resumeBtn = document.getElementById('resume-btn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', async (event) => {
      // Only perform a HEAD check on HTTP(S); allow native behavior on file://
      if (!window.location.protocol.startsWith('http')) return;
      event.preventDefault();
      const href = resumeBtn.getAttribute('href');
      try {
        const res = await fetch(href, { method: 'HEAD' });
        if (res.ok) {
          const link = document.createElement('a');
          link.href = href;
          link.download = resumeBtn.getAttribute('download') || 'Urvashi_Sahu_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          link.remove();
        } else {
          showToast('Resume PDF not uploaded yet — add assets/Urvashi_Sahu_Resume.pdf');
        }
      } catch (_) {
        window.open(href, '_blank', 'noopener,noreferrer');
      }
    });
  }

  /* ---------- 9. Back to Top Button ---------- */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const updateVisibility = () => {
      backToTop.hidden = window.scrollY < 480;
    };
    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 10. Dynamic Footer Year ---------- */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
