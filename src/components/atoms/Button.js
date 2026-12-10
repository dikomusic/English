import { h } from '../../utils/dom.js';
import { Icon } from './Icon.js';

export function Button({ label = '', icon = '', iconSize = 17, onClick, variant = 'primary', size = '', className = '', ariaLabel, children }) {
  const classes = ['btn'];
  if (variant === 'secondary') classes.push('btn--secondary');
  if (variant === 'ghost') classes.push('btn--ghost');
  if (size === 'sm') classes.push('btn--sm');
  if (size === 'icon') classes.push('btn--icon');
  if (className) classes.push(className);

  const content = children || [
    icon ? Icon(icon, { size: iconSize }) : null,
    label ? h('span', {}, label) : null
  ];

  return h(
    'button',
    {
      type: 'button',
      class: classes,
      onclick: onClick,
      'aria-label': ariaLabel || undefined
    },
    content
  );
}
