import { h } from '../../utils/dom.js';
import { Button } from '../atoms/index.js';
import { MAGAZINE_PAGES } from '../../config/units.config.js';

/**
 * Fullscreen interactive lightbox for viewing the physical magazine cover and pages.
 */
export function openMagazineModal(initialPage = 1) {
  let index = Math.max(0, MAGAZINE_PAGES.findIndex(p => p.page === initialPage));

  const titleEl = h('span', { class: 'modal__title' });
  const imgEl = h('img', { alt: 'UNLOCKED magazine page' });
  const counterEl = h('span', { class: 'badge badge--dark' });

  const prevBtn = Button({
    label: '← Prev',
    variant: 'ghost',
    size: 'sm',
    onClick: () => go(index - 1)
  });

  const nextBtn = Button({
    label: 'Next →',
    variant: 'ghost',
    size: 'sm',
    onClick: () => go(index + 1)
  });

  const closeBtn = Button({
    label: '✕ Close',
    variant: 'ghost',
    size: 'sm',
    onClick: close
  });

  const modal = h(
    'div',
    { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Magazine page viewer' },
    h('div', { class: 'modal__bar' }, titleEl, closeBtn),
    h('div', { class: 'modal__body', onclick: e => { if (e.target === e.currentTarget) close(); } }, imgEl),
    h('div', { class: 'modal__pager' }, prevBtn, counterEl, nextBtn)
  );

  function go(nextIdx) {
    index = (nextIdx + MAGAZINE_PAGES.length) % MAGAZINE_PAGES.length;
    const item = MAGAZINE_PAGES[index];
    titleEl.textContent = item.label;
    imgEl.src = item.src;
    imgEl.alt = item.label;
    counterEl.textContent = `Page ${item.page} / ${MAGAZINE_PAGES.length}`;
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  }

  function close() {
    window.removeEventListener('keydown', onKeyDown);
    modal.remove();
  }

  window.addEventListener('keydown', onKeyDown);
  go(index);
  document.body.appendChild(modal);
}
