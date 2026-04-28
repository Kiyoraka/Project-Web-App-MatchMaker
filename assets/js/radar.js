/* MyDeenMate — radar.js
 * Pure-SVG radar chart. Accepts two trait sets and renders overlapping polygons.
 */
(function (root) {
  'use strict';

  /**
   * Render a radar chart into a host element.
   * @param {HTMLElement} host
   * @param {Object} opts
   * @param {string[]} opts.axes       Axis labels (any count).
   * @param {number[]} opts.userA      Values 0..100 for User A.
   * @param {number[]} opts.userB      Values 0..100 for User B.
   * @param {number} [opts.size]       Diameter (default 360).
   * @param {string} [opts.labelA]     Legend label A.
   * @param {string} [opts.labelB]     Legend label B.
   */
  function renderRadar(host, opts) {
    const { axes, userA, userB } = opts;
    const size = opts.size || 360;
    const labelA = opts.labelA || 'You';
    const labelB = opts.labelB || 'Match';

    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.36;
    const labelRadius = size * 0.45;
    const n = axes.length;
    const ringSteps = 4;

    const angleFor = (i) => -Math.PI / 2 + (2 * Math.PI * i) / n;

    function pointAt(value, i) {
      const a = angleFor(i);
      const r = (value / 100) * radius;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }

    function polygonPoints(values) {
      return values.map((v, i) => pointAt(v, i).join(',')).join(' ');
    }

    // Background grid rings
    const rings = [];
    for (let s = 1; s <= ringSteps; s++) {
      const r = (radius * s) / ringSteps;
      rings.push(`<circle cx="${cx}" cy="${cy}" r="${r}" class="radar-grid"/>`);
    }

    // Axis spokes + labels
    const spokes = [];
    const labels = [];
    for (let i = 0; i < n; i++) {
      const a = angleFor(i);
      const x2 = cx + radius * Math.cos(a);
      const y2 = cy + radius * Math.sin(a);
      spokes.push(`<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" class="radar-spoke"/>`);

      const lx = cx + labelRadius * Math.cos(a);
      const ly = cy + labelRadius * Math.sin(a);
      const anchor = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
      labels.push(`<text x="${lx}" y="${ly}" class="radar-label" text-anchor="${anchor}" dominant-baseline="middle">${axes[i]}</text>`);
    }

    host.innerHTML = `
      <svg class="radar-svg" viewBox="0 0 ${size} ${size}" width="100%" height="100%">
        <g class="radar-grid-group">${rings.join('')}${spokes.join('')}</g>
        <polygon points="${polygonPoints(userB)}" class="radar-poly radar-poly-b"/>
        <polygon points="${polygonPoints(userA)}" class="radar-poly radar-poly-a"/>
        ${userA.map((v, i) => { const [x, y] = pointAt(v, i); return `<circle cx="${x}" cy="${y}" r="4" class="radar-dot radar-dot-a"/>`; }).join('')}
        ${userB.map((v, i) => { const [x, y] = pointAt(v, i); return `<circle cx="${x}" cy="${y}" r="4" class="radar-dot radar-dot-b"/>`; }).join('')}
        <g class="radar-labels">${labels.join('')}</g>
      </svg>
      <div class="radar-legend">
        <span class="radar-key radar-key-a">${labelA}</span>
        <span class="radar-key radar-key-b">${labelB}</span>
      </div>
    `;
  }

  root.MDM = root.MDM || {};
  root.MDM.radar = { renderRadar };
})(window);
