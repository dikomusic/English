import { h } from '../../utils/dom.js';

export function GrammarTip({ title, items }) {
  return h(
    'details',
    { class: 'grammar-tip' },
    h('summary', {}, `💡 ${title}`),
    h(
      'ul',
      { class: 'grammar-tip__list' },
      items.map(line => h('li', {}, line))
    )
  );
}
