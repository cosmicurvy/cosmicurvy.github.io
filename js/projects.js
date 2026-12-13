/**
 * Projects Renderer, Category Filter & Accessible Case Study Modal
 */
(() => {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data || !Array.isArray(data.projects)) return;

  const featuredEl = document.getElementById('featured-projects');
  const archiveEl = document.getElementById('archive-projects');
  const archiveBlock = document.getElementById('archive-block');
  const archiveCountEl = document.getElementById('archive-count');
  const emptyEl = document.getElementById('projects-empty');
  const filterButtons = Array.from(document.querySelectorAll('#project-filters .filter-chip'));

  // Modal elements
  const modal = document.getElementById('project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');
  const modalCloseBtn = document.getElementById('modal-close');

  let activeFilter = 'all';
  let lastFocusedEl = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getFallbackVisual(project) {
    if (project.id === 'demandiq') {
      return `
        <div class="project-fallback-svg" aria-hidden="true">
          <svg viewBox="0 0 360 200" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="200" rx="10" fill="currentColor" fill-opacity="0.03"/>
            <g stroke="currentColor" stroke-opacity="0.12" stroke-width="1">
              <line x1="28" y1="44" x2="332" y2="44"/>
              <line x1="28" y1="86" x2="332" y2="86"/>
              <line x1="28" y1="128" x2="332" y2="128"/>
              <line x1="28" y1="168" x2="332" y2="168"/>
            </g>
            <path d="M232 82 L272 64 L306 72 L332 52 L332 108 L306 116 L272 104 L232 110 Z" fill="var(--accent)" fill-opacity="0.14"/>
            <path d="M28 148 L66 134 L104 140 L142 114 L182 122 L232 94" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M232 94 L272 84 L306 94 L332 80" stroke="var(--signal)" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="232" y1="34" x2="232" y2="168" stroke="var(--signal)" stroke-opacity="0.45" stroke-dasharray="4 4"/>
            <circle cx="232" cy="94" r="4.5" fill="var(--signal)"/>
            <text x="34" y="32" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="10">HISTORICAL SERIES</text>
            <text x="240" y="32" fill="var(--signal)" font-family="JetBrains Mono, monospace" font-size="10">FORECAST HORIZON</text>
          </svg>
        </div>
      `;
    }

    return `
      <div class="project-fallback-svg" aria-hidden="true">
        <svg viewBox="0 0 360 200" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="currentColor" stroke-opacity="0.12" stroke-width="1">
            <line x1="28" y1="50" x2="332" y2="50"/>
            <line x1="28" y1="100" x2="332" y2="100"/>
            <line x1="28" y1="150" x2="332" y2="150"/>
          </g>
          <path d="M40 146 C96 136, 134 72, 192 92 C240 108, 276 58, 320 66" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="96" cy="122" r="4" fill="var(--accent)"/>
          <circle cx="192" cy="92" r="4" fill="var(--signal)"/>
          <circle cx="286" cy="68" r="4" fill="var(--accent)"/>
        </svg>
      </div>
    `;
  }

  function createProjectCard(project) {
    const isPlanned = project.status === 'planned';
    const isFeatured = project.tier === 'featured';

    const statusBadge = isPlanned
      ? '<span class="badge badge-status-planned">Planned / In Progress</span>'
      : project.demoUrl && project.demoLabel === 'Live Demo'
        ? '<span class="badge badge-status-live">Live Demo</span>'
        : '';

    const mediaContent = project.image
      ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" data-fallback-id="${escapeHtml(project.id)}">`
      : getFallbackVisual(project);

    const highlightsMarkup =
      isFeatured && Array.isArray(project.highlights)
        ? `<ul class="project-highlights">${project.highlights
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join('')}</ul>`
        : '';

    const githubLink = project.githubUrl
      ? `<a class="card-link" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : '<span class="card-link" aria-disabled="true" style="opacity:0.65;cursor:default;">Repo Coming Soon</span>';

    const demoLink = project.demoUrl
      ? `<a class="card-link card-link-accent" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.demoLabel || 'Demo')}</a>`
      : '';

    return `
      <article class="project-card ${isPlanned ? 'is-planned' : ''}" data-project-id="${escapeHtml(project.id)}">
        <div class="project-media">
          ${mediaContent}
          <div class="project-badges">
            <span class="badge badge-category">${escapeHtml(project.categoryLabel)}</span>
            ${statusBadge}
          </div>
        </div>

        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
          <p class="project-desc">${escapeHtml(project.summary)}</p>
          ${highlightsMarkup}

          <ul class="tech-tags" aria-label="Technologies used">
            ${project.stack.map((tech) => `<li class="tech-tag">${escapeHtml(tech)}</li>`).join('')}
          </ul>

          <div class="project-actions">
            ${githubLink}
            ${demoLink}
            <button class="card-link card-link-case" type="button" data-open-case="${escapeHtml(project.id)}">
              Case Study &rarr;
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function attachImageFallbacks(container) {
    const imgs = container.querySelectorAll('img[data-fallback-id]');
    imgs.forEach((img) => {
      img.addEventListener('error', () => {
        const proj = data.projects.find((p) => p.id === img.dataset.fallbackId);
        if (proj && img.parentElement) {
          img.insertAdjacentHTML('afterend', getFallbackVisual(proj));
          img.remove();
        }
      });
    });
  }

  function renderProjects() {
    const matches = (project) =>
      activeFilter === 'all' || project.categories.includes(activeFilter);

    const featured = data.projects.filter((p) => p.tier === 'featured' && matches(p));
    const archive = data.projects.filter((p) => p.tier !== 'featured' && matches(p));

    if (featuredEl) {
      featuredEl.innerHTML = featured.map(createProjectCard).join('');
      featuredEl.hidden = featured.length === 0;
      attachImageFallbacks(featuredEl);
    }

    if (archiveEl && archiveBlock) {
      archiveEl.innerHTML = archive.map(createProjectCard).join('');
      archiveBlock.hidden = archive.length === 0;
      if (archiveCountEl) {
        archiveCountEl.textContent = `${archive.length} ${archive.length === 1 ? 'project' : 'projects'}`;
      }
      attachImageFallbacks(archiveEl);
    }

    if (emptyEl) {
      emptyEl.hidden = featured.length + archive.length > 0;
    }
  }

  function openModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent =
      project.status === 'planned'
        ? `${project.categoryLabel} · Planned / In Progress`
        : project.categoryLabel;
    modalTitle.textContent = `${project.title} — ${project.subtitle}`;

    const cs = project.caseStudy || {};
    modalBody.innerHTML = `
      <div class="modal-section">
        <h4>Overview</h4>
        <p>${escapeHtml(project.summary)}</p>
      </div>
      ${
        cs.problem
          ? `<div class="modal-section"><h4>Problem Statement</h4><p>${escapeHtml(cs.problem)}</p></div>`
          : ''
      }
      ${
        cs.architecture
          ? `<div class="modal-section"><h4>Architecture &amp; Approach</h4><p>${escapeHtml(cs.architecture)}</p></div>`
          : ''
      }
      ${
        Array.isArray(project.highlights) && project.highlights.length
          ? `<div class="modal-section"><h4>Key Highlights</h4><ul class="modal-list">${project.highlights
              .map((h) => `<li>${escapeHtml(h)}</li>`)
              .join('')}</ul></div>`
          : ''
      }
      <div class="modal-section">
        <h4>Technology Stack</h4>
        <ul class="tech-tags">${project.stack
          .map((t) => `<li class="tech-tag">${escapeHtml(t)}</li>`)
          .join('')}</ul>
      </div>
      ${cs.note ? `<div class="modal-note">${escapeHtml(cs.note)}</div>` : ''}
    `;

    const footerActions = [];
    if (project.githubUrl) {
      footerActions.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">View GitHub Repository</a>`
      );
    }
    if (project.demoUrl) {
      footerActions.push(
        `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.demoLabel || 'Live Demo')}</a>`
      );
    }
    modalFooter.innerHTML =
      footerActions.join('') ||
      '<span style="font-size:0.85rem;color:var(--text-muted);">Repository and results will be published once implementation is complete.</span>';

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderProjects();
    });
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-case]');
    if (trigger) {
      openModal(trigger.dataset.openCase);
      return;
    }
    if (event.target === modal) {
      closeModal();
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  renderProjects();
})();
