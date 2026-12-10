import { h } from '../../utils/dom.js';

export function Badge(text, variant = 'accent') {
  const cls = variant === 'dark' ? 'badge badge--dark' : variant === 'lavender' ? 'badge badge--lavender' : 'badge';
  return h('span', { class: cls }, text);
}
