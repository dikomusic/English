import { h } from '../../utils/dom.js';
import { Icon } from '../atoms/index.js';
import { getUnlockedKeys } from '../../utils/store.js';

export function BottomNav({ units, onSelect }) {
  const buttons = units.map(unit =>
    h(
      'button',
      {
        type: 'button',
        class: 'nav-tab',
        dataset: { unitId: unit.id },
        onclick: () => onSelect(unit.id)
      },
      h('span', { class: 'nav-tab__check', 'aria-hidden': 'true' }, Icon('key', { size: 11 })),
      h('span', { class: 'nav-tab__icon', 'aria-hidden': 'true' }, Icon(unit.icon, { size: 21 })),
      h('span', {}, unit.tab)
    )
  );

  const nav = h(
    'nav',
    { class: 'bottom-nav', 'aria-label': 'Magazine units navigation' },
    h('div', { class: 'bottom-nav__inner' }, buttons)
  );

  function setActive(activeId) {
    buttons.forEach(btn => {
      if (btn.dataset.unitId === activeId) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function syncKeys(unlockedList = getUnlockedKeys()) {
    buttons.forEach(btn => {
      btn.classList.toggle('is-unlocked', unlockedList.includes(btn.dataset.unitId));
    });
  }

  syncKeys();
  nav.setActive = setActive;
  nav.syncKeys = syncKeys;
  return nav;
}
