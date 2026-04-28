/* MyDeenMate — auth.js
 * Hardcoded login. admin@gmail.com / admin123 -> admin.
 * Any other email + admin123 -> candidate or wali (selected on login form).
 */
(function (root) {
  'use strict';

  const ADMIN_EMAIL = 'admin@gmail.com';
  const PASSWORD = 'admin123';

  function login(email, password, role) {
    const trimmedEmail = String(email || '').trim().toLowerCase();
    const pw = String(password || '');

    if (!trimmedEmail || !pw) {
      return { error: 'Email and password are required.' };
    }

    if (pw !== PASSWORD) {
      return { error: 'Access Denied. Wrong password.' };
    }

    if (trimmedEmail === ADMIN_EMAIL) {
      const user = { role: 'admin', email: ADMIN_EMAIL, name: 'Administrator' };
      MDM.store.setCurrentUser(user);
      return { user, redirect: 'pages/admin-dashboard.html' };
    }

    const requestedRole = role === 'wali' ? 'wali' : 'candidate';

    if (requestedRole === 'wali') {
      let wali = MDM.store.getWaliByEmail(trimmedEmail);
      if (!wali) {
        // Auto-bind to first wali in seed for any non-seeded email — demo convenience
        wali = MDM.store.getWalis()[0];
      }
      const user = { role: 'wali', id: wali.id, email: trimmedEmail, name: wali.name, avatar: wali.avatar };
      MDM.store.setCurrentUser(user);
      return { user, redirect: 'pages/wali-dashboard.html' };
    }

    // Candidate path
    let candidate = MDM.store.getCandidateByEmail(trimmedEmail);
    if (!candidate) {
      candidate = MDM.store.getCandidates()[0];
    }
    const user = { role: 'candidate', id: candidate.id, email: trimmedEmail, name: candidate.name, avatar: candidate.avatar };
    MDM.store.setCurrentUser(user);

    // Resume into the right phase based on profile state
    const profile = MDM.store.getProfile(candidate.id);
    const p1Done = profile.phase1 && profile.phase1.ekyc && profile.phase1.selfie && profile.phase1.marital;
    const p2Done = (profile.psyAnswers || []).filter((v) => v !== undefined).length >= 20
      && (profile.spiAnswers || []).filter((v) => v !== undefined).length >= 20;
    const p3Done = (profile.deltaTiles || []).length + (profile.epsilonTiles || []).length >= 1;

    let next = 'pages/candidate-phase1.html';
    if (p1Done && !p2Done) next = 'pages/candidate-phase2.html';
    else if (p1Done && p2Done && !p3Done) next = 'pages/candidate-phase3.html';
    else if (p1Done && p2Done && p3Done) next = 'pages/candidate-match.html';

    return { user, redirect: next };
  }

  function logout() {
    MDM.store.setCurrentUser(null);
    window.location.href = locationToRoot('index.html');
  }

  // helper: resolve "index.html" relative to the project root from any depth
  function locationToRoot(target) {
    const path = window.location.pathname;
    // If already at root index.html
    if (/\/index\.html?$/i.test(path) || path.endsWith('/')) return target;
    // If inside pages/ go up one
    if (/\/pages\//i.test(path)) return '../' + target;
    return target;
  }

  root.MDM = root.MDM || {};
  root.MDM.auth = { login, logout, locationToRoot, ADMIN_EMAIL };
})(window);
