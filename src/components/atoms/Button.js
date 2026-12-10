import { h } from '../../utils/dom.js';

export function Button({ label, onClick, variant = 'primary', size = '', className = '', ariaLabel, children }) {
  const classes = ['btn'];
  if (variant === 'secondary') classes.push('btn--secondary');
  if (variant === 'ghost') classes.push('btn--ghost');
  if (size === 'sm') classes.push('btn--sm');
  if (size === 'icon') classes.push('btn--icon');
  if (className) classes.push(className);

  return h(
    'button',
    {
      type: 'button',
      class: classes,
      onclick: onClick,
      'aria-label': ariaLabel || undefined
    },
    children || label
  );
}
