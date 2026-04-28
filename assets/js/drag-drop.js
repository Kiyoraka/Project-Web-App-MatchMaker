/* MyDeenMate — drag-drop.js
 * HTML5 native drag-and-drop helpers for tile sorting (Phase 3 Sorting Desk).
 * Pure vanilla, keyboard-accessible, fires custom events on assignment changes.
 */
(function (root) {
  'use strict';

  const ZONE_ATTR = 'data-zone';        // values: bank | delta | epsilon
  const TILE_ATTR = 'data-tile-id';

  /**
   * Initialize drag-drop on a container and zones.
   * @param {Object} opts
   * @param {HTMLElement} opts.bank      Source pool element
   * @param {HTMLElement} opts.delta     Dealbreaker drop zone
   * @param {HTMLElement} opts.epsilon   Preferences drop zone
   * @param {Function} [opts.onChange]   Called with ({deltaIds, epsilonIds, bankIds}) after each move
   */
  function init(opts) {
    const { bank, delta, epsilon, onChange } = opts;
    if (!bank || !delta || !epsilon) {
      console.warn('[drag-drop] missing zone references');
      return;
    }

    bank.setAttribute(ZONE_ATTR, 'bank');
    delta.setAttribute(ZONE_ATTR, 'delta');
    epsilon.setAttribute(ZONE_ATTR, 'epsilon');

    [bank, delta, epsilon].forEach((zone) => bindZone(zone));
    bindAllTiles();

    function bindZone(zone) {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-active');
      });
      zone.addEventListener('dragleave', (e) => {
        if (e.target === zone) zone.classList.remove('is-active');
      });
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-active');
        const tileId = e.dataTransfer.getData('text/plain');
        const tile = document.querySelector(`[${TILE_ATTR}="${tileId}"]`);
        if (tile) {
          zone.appendChild(tile);
          tile.classList.remove('is-dragging');
          fireChange();
        }
      });
    }

    function bindAllTiles() {
      document.querySelectorAll(`[${TILE_ATTR}]`).forEach((tile) => {
        tile.setAttribute('draggable', 'true');
        tile.setAttribute('tabindex', '0');
        tile.setAttribute('role', 'button');
        tile.setAttribute('aria-grabbed', 'false');

        tile.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', tile.getAttribute(TILE_ATTR));
          e.dataTransfer.effectAllowed = 'move';
          tile.classList.add('is-dragging');
          tile.setAttribute('aria-grabbed', 'true');
        });
        tile.addEventListener('dragend', () => {
          tile.classList.remove('is-dragging');
          tile.setAttribute('aria-grabbed', 'false');
        });

        // Keyboard support: 1=delta, 2=epsilon, 0=bank
        tile.addEventListener('keydown', (e) => {
          if (e.key === '1') { delta.appendChild(tile); fireChange(); e.preventDefault(); }
          else if (e.key === '2') { epsilon.appendChild(tile); fireChange(); e.preventDefault(); }
          else if (e.key === '0') { bank.appendChild(tile); fireChange(); e.preventDefault(); }
        });

        // Click cycles through zones bank -> delta -> epsilon -> bank
        tile.addEventListener('click', () => {
          const z = tile.parentElement.getAttribute(ZONE_ATTR);
          if (z === 'bank') delta.appendChild(tile);
          else if (z === 'delta') epsilon.appendChild(tile);
          else bank.appendChild(tile);
          fireChange();
        });
      });
    }

    function fireChange() {
      const state = readState();
      if (typeof onChange === 'function') onChange(state);
      const event = new CustomEvent('mdm:dnd-change', { detail: state });
      bank.dispatchEvent(event);
    }

    function readState() {
      const collect = (zone) => Array.from(zone.querySelectorAll(`[${TILE_ATTR}]`)).map((t) => t.getAttribute(TILE_ATTR));
      return {
        bankIds: collect(bank),
        deltaIds: collect(delta),
        epsilonIds: collect(epsilon)
      };
    }

    return { readState, bindAllTiles };
  }

  root.MDM = root.MDM || {};
  root.MDM.dnd = { init };
})(window);
