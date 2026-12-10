import { h } from '../../utils/dom.js';

export function Card({ title, subtitle = '', badge = null, tinted = false, className = '', children = [] }) {
  const header = title || badge
    ? h(
        'div',
        { class: 'card__header' },
        h(
          'div',
          {},
          title ? h('h3', {}, title) : null,
          subtitle ? h('p', { class: 'card__sub' }, subtitle) : null
        ),
        badge || null
      )
    : null;

  return h(
    'section',
    { class: ['card', tinted ? 'card--tinted' : '', className] },
    header,
    ...children
  );
}
