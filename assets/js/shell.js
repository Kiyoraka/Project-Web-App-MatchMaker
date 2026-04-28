/* MyDeenMate — shell.js
 * Builds the sidebar shell, wires hash routing, hamburger toggle.
 * Used by admin-dashboard, wali-dashboard, candidate-match.
 */
(function (root) {
  'use strict';

  /**
   * Initialize the shell.
   * @param {Object} cfg
   * @param {string} cfg.brandName       Sidebar brand title (e.g. "MyDeenMate")
   * @param {string} [cfg.brandSub]      Sidebar small label (e.g. "Admin")
   * @param {string} [cfg.brandLogo]     Logo path (defaults to ../assets/img/logo.svg)
   * @param {Array}  cfg.nav             [{ label, items: [{ id, label, icon, count? }] }, ...]
   * @param {string} cfg.defaultHash     Default panel id when no hash present (e.g. "overview")
   * @param {Object} cfg.user            { name, role, avatar }
   * @param {Function} [cfg.onPanelChange]  Called with new hash when active panel changes
   * @returns {{ setCount: Function, refreshActive: Function }}
   */
  function init(cfg) {
    const shell = document.querySelector('.app-shell');
    if (!shell) {
      console.warn('[shell] .app-shell element not found');
      return null;
    }

    // Build sidebar markup
    const sidebar = document.createElement('aside');
    sidebar.className = 'app-sidebar';
    sidebar.innerHTML = renderSidebar(cfg);
    shell.prepend(sidebar);

    // Backdrop for mobile
    const backdrop = document.createElement('div');
    backdrop.className = 'sb-backdrop';
    shell.appendChild(backdrop);
    backdrop.addEventListener('click', closeDrawer);

    // Wire hamburger (page header may include one)
    document.querySelectorAll('[data-hamburger]').forEach((btn) => {
      btn.addEventListener('click', toggleDrawer);
    });

    // Wire nav clicks (use hash links so back/forward work)
    sidebar.querySelectorAll('.sb-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.panelId;
        if (!id) return;
        window.location.hash = id;
        if (window.matchMedia('(max-width: 900px)').matches) closeDrawer();
      });
    });

    // Wire logout + theme inside sidebar
    if (root.MDM && root.MDM.router) {
      root.MDM.router.bindLogout('[data-logout]');
      root.MDM.router.bindThemeToggle('[data-theme-toggle]');
    }

    // Hash routing
    function activate(hash) {
      const id = (hash || '').replace(/^#/, '') || cfg.defaultHash;
      // Update nav active state
      sidebar.querySelectorAll('.sb-item').forEach((el) => {
        el.classList.toggle('is-active', el.dataset.panelId === id);
      });
      // Update panels
      document.querySelectorAll('[data-panel]').forEach((p) => {
        p.classList.toggle('is-active', p.dataset.panel === id);
      });
      // Update page header title from active nav item
      const active = sidebar.querySelector('.sb-item.is-active');
      const titleEl = document.querySelector('[data-page-title]');
      if (active && titleEl) titleEl.textContent = active.dataset.label || active.textContent.trim();

      if (typeof cfg.onPanelChange === 'function') cfg.onPanelChange(id);
    }

    window.addEventListener('hashchange', () => activate(window.location.hash));
    activate(window.location.hash || '#' + cfg.defaultHash);

    function toggleDrawer() {
      shell.classList.toggle('is-drawer-open');
    }

    function closeDrawer() {
      shell.classList.remove('is-drawer-open');
    }

    /**
     * Update a counter on a nav item.
     * @param {string} id     Panel id
     * @param {number|string} count  New count (or null to hide)
     */
    function setCount(id, count) {
      const item = sidebar.querySelector(`.sb-item[data-panel-id="${id}"]`);
      if (!item) return;
      let badge = item.querySelector('.sb-count');
      if (count === null || count === undefined || count === '') {
        if (badge) badge.remove();
        return;
      }
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'sb-count';
        item.appendChild(badge);
      }
      badge.textContent = String(count);
    }

    function refreshActive() {
      activate(window.location.hash || '#' + cfg.defaultHash);
    }

    return { setCount, refreshActive };
  }

  function renderSidebar(cfg) {
    const logo = cfg.brandLogo || '../assets/img/logo.svg';
    const sub = cfg.brandSub ? `<span class="sb-brand-sub">${escapeHtml(cfg.brandSub)}</span>` : '';

    const navHtml = (cfg.nav || []).map((section) => `
      <div class="sb-section">
        <div class="sb-section-label">${escapeHtml(section.label)}</div>
        ${(section.items || []).map((item) => `
          <button class="sb-item" data-panel-id="${escapeAttr(item.id)}" data-label="${escapeAttr(item.label)}" type="button">
            ${item.icon ? `<span class="sb-icon">${item.icon}</span>` : ''}
            <span>${escapeHtml(item.label)}</span>
            ${item.count !== undefined && item.count !== null ? `<span class="sb-count">${item.count}</span>` : ''}
          </button>
        `).join('')}
      </div>
    `).join('');

    const u = cfg.user || {};
    const avatarSrc = u.avatar ? `../assets/img/avatars/${u.avatar}` : '';
    const userBlock = `
      <div class="sb-user">
        <div class="sb-user-row">
          ${avatarSrc ? `<img class="avatar" style="width:36px;height:36px;" src="${avatarSrc}" alt="">` : ''}
          <div class="sb-user-info">
            <div class="sb-user-name">${escapeHtml(u.name || 'User')}</div>
            <div class="sb-user-role">${escapeHtml(u.role || '')}</div>
          </div>
        </div>
        <div class="sb-user-actions">
          <button class="btn btn-ghost" data-theme-toggle aria-label="Toggle theme">Theme</button>
          <a href="#" class="btn btn-ghost" data-logout>Sign out</a>
        </div>
      </div>
    `;

    return `
      <div class="sb-brand">
        <img src="${logo}" alt="">
        <div>
          <div class="sb-brand-name">${escapeHtml(cfg.brandName)}</div>
          ${sub}
        </div>
      </div>
      <nav class="sb-nav">${navHtml}</nav>
      ${userBlock}
    `;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  root.MDM = root.MDM || {};
  root.MDM.shell = { init };
})(window);
