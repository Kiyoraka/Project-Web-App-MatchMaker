/* MyDeenMate — formula.js (DEMO MOCK)
 *
 * NOTE: The real Success Coefficient algorithm is IP-protected and lives in the
 * production backend. This file is a placeholder that returns plausible-looking
 * scores for the click-through demo only. It does NOT implement the actual
 * matchmaking math.
 */
(function (root) {
  'use strict';

  /**
   * computeMockSC
   * Returns a 0..100 score based on a simple weighted blend of inputs.
   * Inputs are clamped and combined; do NOT treat this as the production formula.
   *
   * @param {Object} params
   * @param {number} params.k       0 or 1 — integrity gate (e-KYC pass)
   * @param {number} params.psy     0..100 averaged psychometric input
   * @param {number} params.spi     0..100 averaged spiritual input
   * @param {number} params.delta   non-negotiable mismatch count (0..n)
   * @param {number} params.epsilon negotiable friction count (0..n)
   * @param {number|null} params.omega Wali confidence (0..100), null when unset
   * @returns {{ sc:number, raw:number, waliBoost:number, breakdown:object }}
   */
  function computeMockSC(params) {
    const {
      k = 1,
      psy = 0,
      spi = 0,
      delta = 0,
      epsilon = 0,
      omega = null
    } = params || {};

    if (!k) {
      return {
        sc: 0,
        raw: 0,
        waliBoost: 0,
        breakdown: { reason: 'integrity_gate_failed' }
      };
    }

    // Mocked baseline — simple weighted average with friction subtraction.
    const psyW = clamp(Number(psy) || 0, 0, 100);
    const spiW = clamp(Number(spi) || 0, 0, 100);
    const baseline = 0.5 * psyW + 0.5 * spiW;

    const friction = Math.min(40, (Number(delta) || 0) * 6 + (Number(epsilon) || 0) * 1.5);
    const raw = clamp(baseline - friction, 0, 100);

    // Wali boost — fake a smooth 0..15% nudge based on confidence.
    let waliBoost = 0;
    if (omega !== null && omega !== undefined) {
      waliBoost = (clamp(Number(omega) || 0, 0, 100) / 100) * 15;
    }

    const sc = clamp(raw + waliBoost, 0, 100);

    return {
      sc: Math.round(sc * 10) / 10,
      raw: Math.round(raw * 10) / 10,
      waliBoost: Math.round(waliBoost * 10) / 10,
      breakdown: {
        k,
        psy: psyW,
        spi: spiW,
        delta,
        epsilon,
        omega,
        baseline: Math.round(baseline * 10) / 10,
        friction: Math.round(friction * 10) / 10,
        note: 'mock-only — production formula is IP-protected'
      }
    };
  }

  function avg(values) {
    if (!Array.isArray(values) || values.length === 0) return 0;
    let s = 0, n = 0;
    for (const v of values) {
      const num = Number(v);
      if (!Number.isNaN(num)) { s += num; n += 1; }
    }
    return n ? s / n : 0;
  }

  function computeForMatch(match, overrideOmega) {
    if (!match) return null;
    return computeMockSC({
      k: 1,
      psy: match.psy,
      spi: match.spi,
      delta: match.delta,
      epsilon: match.epsilon,
      omega: overrideOmega !== undefined ? overrideOmega : match.omega
    });
  }

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(hi, n));
  }

  root.MDM = root.MDM || {};
  // Public name kept generic. Implementation is mock — see header note.
  root.MDM.formula = {
    computeSC: computeMockSC,   // alias for legacy callsites
    computeMockSC,
    computeForMatch,
    avg,
    isMock: true
  };
})(window);
