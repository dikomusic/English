import { h } from '../../utils/dom.js';
import { Icon } from './Icon.js';

export function Badge(text, variant = 'accent', icon = '') {
  const cls = variant === 'dark' ? 'badge badge--dark' : variant === 'lavender' ? 'badge badge--lavender' : 'badge';
  return h(
    'span',
    { class: cls },
    icon ? Icon(icon, { size: 14 }) : null,
    h('span', {}, text)
  );
}
