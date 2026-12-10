import { h } from '../../utils/dom.js';
import { Icon } from '../atoms/index.js';
import { Card } from './Card.js';

export function PageViewer({ pages, onOpenPage }) {
  return Card({
    title: 'Original Magazine Pages',
    subtitle: 'Tap any page to view fullscreen',
    children: [
      h(
        'div',
        { class: 'page-preview-grid' },
        pages.map(pageNum =>
          h(
            'button',
            {
              type: 'button',
              class: 'page-thumb',
              onclick: () => onOpenPage(pageNum)
            },
            h('img', {
              src: `assets/img/page${pageNum}.jpg`,
              alt: `UNLOCKED Magazine page ${pageNum}`,
              loading: 'lazy'
            }),
            h(
              'span',
              { class: 'page-thumb__cap inline-icon-text' },
              Icon('search', { size: 14 }),
              h('span', {}, `View Page ${pageNum}`)
            )
          )
        )
      )
    ]
  });
}
