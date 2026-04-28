/* MyDeenMate — dial.js
 * Animated SVG ring dial for the Success Coefficient.
 * Pure SVG, no canvas, no library.
 */
(function (root) {
  'use strict';

  /**
   * Render a ring dial into a host element.
   * @param {HTMLElement} host  Target wrapper (will be cleared).
   * @param {Object} opts
   * @param {number} opts.size       Diameter in px (default 220).
   * @param {number} opts.stroke     Stroke width (default 14).
   * @param {string} opts.label      Bottom caption (e.g. "Success Coefficient").
   * @returns {{ animateTo: Function, setValue: Function, value: number }}
   */
  function createDial(host, opts = {}) {
    const size = opts.size || 220;
    const stroke = opts.stroke || 14;
    const label = opts.label || 'Success Coefficient';

    const r = (size - stroke) / 2;
    const cx = size / 2;
    const cy = size / 2;
    const circumference = 2 * Math.PI * r;

    host.classList.add('dial-wrapper');
    host.style.width = size + 'px';
    host.style.height = size + 'px';

    host.innerHTML = `
      <svg class="dial-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
        <defs>
          <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--color-emerald-500)" />
            <stop offset="100%" stop-color="var(--color-gold-500)" />
          </linearGradient>
        </defs>
        <circle class="dial-track" cx="${cx}" cy="${cy}" r="${r}" />
        <circle class="dial-fill"
          cx="${cx}" cy="${cy}" r="${r}"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${circumference}" />
      </svg>
      <div class="dial-value">
        <div>
          <span data-dial-num>0</span><span style="font-size: 0.5em">%</span>
          <span class="dial-label">${label}</span>
        </div>
      </div>
    `;

    const fillEl = host.querySelector('.dial-fill');
    const numEl = host.querySelector('[data-dial-num]');

    let current = 0;

    function setValue(pct) {
      const v = Math.max(0, Math.min(100, Number(pct) || 0));
      current = v;
      const offset = circumference - (circumference * v) / 100;
      fillEl.style.strokeDashoffset = String(offset);
      numEl.textContent = String(Math.round(v));
    }

    function animateTo(targetPct, durationMs = 1200) {
      const target = Math.max(0, Math.min(100, Number(targetPct) || 0));
      const start = current;
      const diff = target - start;
      const t0 = performance.now();
      function step(now) {
        const elapsed = now - t0;
        const t = Math.min(1, elapsed / durationMs);
        const eased = elasticOut(t);
        const v = start + diff * eased;
        setValue(v);
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function elasticOut(t) {
      // elastic ease-out for satisfying "settle" feel
      const c4 = (2 * Math.PI) / 3;
      return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    }

    return { animateTo, setValue, get value() { return current; } };
  }

  root.MDM = root.MDM || {};
  root.MDM.dial = { createDial };
})(window);
