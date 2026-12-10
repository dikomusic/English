import { h } from '../../utils/dom.js';

export function ProgressBar({ current = 0, total = 5 }) {
  const labelEl = h('span', {});
  const statusEl = h('span', {});
  const fillEl = h('div', { class: 'progress__fill' });

  const root = h(
    'div',
    { class: 'progress', role: 'status', 'aria-live': 'polite' },
    h('div', { class: 'progress__row' }, labelEl, statusEl),
    h('div', { class: 'progress__track' }, fillEl)
  );

  function update(count) {
    const pct = Math.min(100, Math.round((count / total) * 100));
    labelEl.textContent = `🔑 ${count}/${total} Keys Unlocked`;
    statusEl.textContent = count >= total ? 'All units mastered! 🏆' : `${pct}%`;
    fillEl.style.width = `${pct}%`;
  }

  update(current);
  root.update = update;
  return root;
}
