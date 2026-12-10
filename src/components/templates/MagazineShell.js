import { h } from '../../utils/dom.js';

export function MagazineShell({ header, main, footer, audioBar, bottomNav }) {
  return h(
    'div',
    { class: 'magazine-shell' },
    header,
    main,
    footer,
    audioBar,
    bottomNav
  );
}
