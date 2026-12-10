import { h } from '../../utils/dom.js';
import { Icon } from './Icon.js';

export function ProgressBar({ current = 0, total = 5 }) {
  const labelEl = h('span', { class: 'inline-icon-text' });
  const statusEl = h('span', { class: 'inline-icon-text' });
  const fillEl = h('div', { class: 'progress__fill' });

  const root = h(
    'div',
    { class: 'progress', role: 'status', 'aria-live': 'polite' },
    h('div', { class: 'progress__row' }, labelEl, statusEl),
    h('div', { class: 'progress__track' }, fillEl)
  );

  function update(count) {
    const pct = Math.min(100, Math.round((count / total) * 100));
    labelEl.replaceChildren(Icon('key', { size: 14 }), h('span', {}, `${count}/${total} Keys Unlocked`));
    if (count >= total) {
      statusEl.replaceChildren(Icon('award', { size: 14 }), h('span', {}, 'All units mastered'));
    } else {
      statusEl.replaceChildren(h('span', {}, `${pct}%`));
    }
    fillEl.style.width = `${pct}%`;
  }

  update(current);
  root.update = update;
  return root;
}
