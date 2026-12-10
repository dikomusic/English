import { h } from '../../utils/dom.js';
import { Icon } from './Icon.js';

export function Chip({ label, icon = '', onClick, pressed = false, swatch = null, swatchBorder = null, className = '' }) {
  return h(
    'button',
    {
      type: 'button',
      class: ['chip', className],
      'aria-pressed': String(Boolean(pressed)),
      onclick: onClick
    },
    swatch
      ? h('span', {
          class: 'chip__swatch',
          style: {
            backgroundColor: swatch,
            border: swatchBorder ? `1.5px solid ${swatchBorder}` : 'none'
          }
        })
      : null,
    icon ? Icon(icon, { size: 16 }) : null,
    h('span', {}, label)
  );
}
