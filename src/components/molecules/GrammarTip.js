import { h } from '../../utils/dom.js';
import { Icon } from '../atoms/index.js';

export function GrammarTip({ title, items }) {
  return h(
    'details',
    { class: 'grammar-tip' },
    h(
      'summary',
      {},
      h('span', { class: 'inline-icon-text' }, Icon('sparkles', { size: 16 }), h('span', {}, title))
    ),
    h(
      'ul',
      { class: 'grammar-tip__list' },
      items.map(line => h('li', {}, line))
    )
  );
}
