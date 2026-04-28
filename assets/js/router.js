/* MyDeenMate — router.js
 * Tiny role-gated guard. Each protected page calls MDM.router.guard('candidate' | 'wali' | 'admin').
 */
(function (root) {
  'use strict';

  function guard(requiredRole) {
    const user = MDM.store.getCurrentUser();
    const target = MDM.auth.locationToRoot('index.html');

    if (!user) {
      window.location.replace(target);
      return null;
    }

    if (requiredRole && user.role !== requiredRole) {
      // Wrong role — bounce them to their own role's home
      let home;
      switch (user.role) {
        case 'admin':     home = 'admin-dashboard.html'; break;
        case 'wali':      home = 'wali-dashboard.html'; break;
        case 'candidate': home = 'candidate-phase1.html'; break;
        default:          home = '../index.html';
      }
      window.location.replace(home);
      return null;
    }

    return user;
  }

  function bindLogout(selector = '[data-logout]') {
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        MDM.auth.logout();
      });
    });
  }

  function applyTheme() {
    const theme = MDM.store.getTheme();
    document.documentElement.setAttribute('data-theme', theme);
  }

  function bindThemeToggle(selector = '[data-theme-toggle]') {
    applyTheme();
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener('click', () => {
        const next = MDM.store.getTheme() === 'dark' ? 'light' : 'dark';
        MDM.store.setTheme(next);
      });
    });
  }

  root.MDM = root.MDM || {};
  root.MDM.router = { guard, bindLogout, bindThemeToggle, applyTheme };
})(window);
