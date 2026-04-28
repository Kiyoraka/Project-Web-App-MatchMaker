/* MyDeenMate — store.js
 * localStorage wrapper with seed initialization. Exposes window.MDM.store.
 */
(function (root) {
  'use strict';

  const NS = 'mdm:';
  const SEED_VERSION = 2;            // bump when seed data changes (e.g. email domain swap)
  const KEY_INIT = NS + 'seed-version';
  const KEY_USER = NS + 'currentUser';
  const KEY_CANDIDATES = NS + 'candidates';
  const KEY_WALIS = NS + 'walis';
  const KEY_MATCHES = NS + 'matches';
  const KEY_PROFILES = NS + 'profiles';   // candidateId -> { phase1, psyAnswers[20], spiAnswers[20], deltaTiles[], epsilonTiles[] }
  const KEY_THEME = NS + 'theme';

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('[store] read failed for', key, e);
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('[store] write failed for', key, e);
    }
  }

  function initSeed(force = false) {
    const storedVersion = Number(localStorage.getItem(KEY_INIT) || 0);
    if (!force && storedVersion >= SEED_VERSION) return;
    const seed = root.MDM && root.MDM.MOCK;
    if (!seed) {
      console.error('[store] mock-data.js must load before store.js');
      return;
    }
    // Wipe stale seed-derived collections so the new emails / data take effect.
    // Profiles + currentUser are preserved on minor bumps; cleared on force or first init.
    write(KEY_CANDIDATES, seed.candidates);
    write(KEY_WALIS, seed.walis);
    write(KEY_MATCHES, seed.matches);
    if (storedVersion === 0 || force) write(KEY_PROFILES, {});
    localStorage.setItem(KEY_INIT, String(SEED_VERSION));
  }

  function clearAll() {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(NS))
      .forEach((k) => localStorage.removeItem(k));
  }

  // ============ USER ============
  function getCurrentUser() {
    return read(KEY_USER, null);
  }

  function setCurrentUser(user) {
    if (user) write(KEY_USER, user);
    else localStorage.removeItem(KEY_USER);
  }

  // ============ THEME ============
  function getTheme() {
    return localStorage.getItem(KEY_THEME) || 'light';
  }

  function setTheme(theme) {
    localStorage.setItem(KEY_THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }

  // ============ CANDIDATES ============
  function getCandidates() {
    return read(KEY_CANDIDATES, []);
  }

  function getCandidateById(id) {
    return getCandidates().find((c) => c.id === id) || null;
  }

  function getCandidateByEmail(email) {
    return getCandidates().find((c) => c.email.toLowerCase() === email.toLowerCase()) || null;
  }

  // ============ WALIS ============
  function getWalis() {
    return read(KEY_WALIS, []);
  }

  function getWaliById(id) {
    return getWalis().find((w) => w.id === id) || null;
  }

  function getWaliByEmail(email) {
    return getWalis().find((w) => w.email.toLowerCase() === email.toLowerCase()) || null;
  }

  // ============ MATCHES ============
  function getMatches() {
    return read(KEY_MATCHES, []);
  }

  function getMatchById(id) {
    return getMatches().find((m) => m.id === id) || null;
  }

  function getMatchesForWali(waliId) {
    return getMatches().filter((m) => m.waliId === waliId);
  }

  function getMatchesForCandidate(candidateId) {
    return getMatches().filter((m) => m.candidateA === candidateId || m.candidateB === candidateId);
  }

  function setOmega(matchId, omega) {
    const matches = getMatches();
    const m = matches.find((x) => x.id === matchId);
    if (!m) return null;
    m.omega = Math.max(0, Math.min(100, Number(omega) || 0));
    m.status = 'approved';
    write(KEY_MATCHES, matches);
    return m;
  }

  function setMatchStatus(matchId, status) {
    const matches = getMatches();
    const m = matches.find((x) => x.id === matchId);
    if (!m) return null;
    m.status = status;
    write(KEY_MATCHES, matches);
    return m;
  }

  // ============ PROFILES (per-candidate journey state) ============
  function getProfile(candidateId) {
    const all = read(KEY_PROFILES, {});
    return all[candidateId] || {
      phase1: { ekyc: false, selfie: false, marital: false, signature: '' },
      psyAnswers: [],
      spiAnswers: [],
      deltaTiles: [],
      epsilonTiles: []
    };
  }

  function saveProfile(candidateId, patch) {
    const all = read(KEY_PROFILES, {});
    const existing = all[candidateId] || getProfile(candidateId);
    all[candidateId] = { ...existing, ...patch };
    write(KEY_PROFILES, all);
    return all[candidateId];
  }

  function savePhase1(candidateId, phase1) {
    return saveProfile(candidateId, { phase1: { ...getProfile(candidateId).phase1, ...phase1 } });
  }

  function savePsy(candidateId, index, value) {
    const p = getProfile(candidateId);
    const arr = p.psyAnswers.slice();
    arr[index] = value;
    return saveProfile(candidateId, { psyAnswers: arr });
  }

  function saveSpi(candidateId, index, value) {
    const p = getProfile(candidateId);
    const arr = p.spiAnswers.slice();
    arr[index] = value;
    return saveProfile(candidateId, { spiAnswers: arr });
  }

  function saveDeltaEpsilon(candidateId, deltaTiles, epsilonTiles) {
    return saveProfile(candidateId, { deltaTiles, epsilonTiles });
  }

  // ============ STATS (admin) ============
  function getStats() {
    const candidates = getCandidates();
    const matches = getMatches();
    return {
      verifiedCandidates: candidates.length,
      activeWalis: getWalis().length,
      approvedMatches: matches.filter((m) => m.status === 'approved').length,
      pendingMatches: matches.filter((m) => m.status === 'pending').length,
      reviewingMatches: matches.filter((m) => m.status === 'reviewing').length
    };
  }

  // ============ EXPOSE ============
  root.MDM = root.MDM || {};
  root.MDM.store = {
    initSeed, clearAll,
    getCurrentUser, setCurrentUser,
    getTheme, setTheme,
    getCandidates, getCandidateById, getCandidateByEmail,
    getWalis, getWaliById, getWaliByEmail,
    getMatches, getMatchById, getMatchesForWali, getMatchesForCandidate,
    setOmega, setMatchStatus,
    getProfile, saveProfile, savePhase1, savePsy, saveSpi, saveDeltaEpsilon,
    getStats
  };

  // Auto-init seed on script load (idempotent)
  if (document.readyState !== 'loading') {
    initSeed();
  } else {
    document.addEventListener('DOMContentLoaded', () => initSeed());
  }
})(window);
