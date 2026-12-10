import { h } from '../../utils/dom.js';
import { Icon } from '../atoms/index.js';

export function Card({ title, titleIcon = '', subtitle = '', subtitleIcon = '', badge = null, tinted = false, className = '', children = [] }) {
  const header = title || badge
    ? h(
        'div',
        { class: 'card__header' },
        h(
          'div',
          {},
          title
            ? h(
                'h3',
                { class: titleIcon ? 'inline-icon-heading' : '' },
                titleIcon ? Icon(titleIcon, { size: 22 }) : null,
                h('span', {}, title)
              )
            : null,
          subtitle
            ? h(
                'p',
                { class: ['card__sub', subtitleIcon ? 'inline-icon-text' : ''] },
                subtitleIcon ? Icon(subtitleIcon, { size: 15 }) : null,
                h('span', {}, subtitle)
              )
            : null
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
