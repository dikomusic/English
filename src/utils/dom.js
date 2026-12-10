/**
 * Lightweight hyperscript helper for creating DOM nodes cleanly.
 */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);

  for (const [key, value] of Object.entries(props || {})) {
    if (value === null || value === undefined || value === false) continue;

    if (key === 'style' && typeof value === 'object') {
      Object.assign(el.style, value);
    } else if (key === 'dataset' && typeof value === 'object') {
      Object.assign(el.dataset, value);
    } else if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === 'className' || key === 'class') {
      el.className = Array.isArray(value) ? value.filter(Boolean).join(' ') : String(value);
    } else if (key === 'html') {
      el.innerHTML = value;
    } else if (value === true) {
      el.setAttribute(key, '');
    } else {
      el.setAttribute(key, String(value));
    }
  }

  appendChildren(el, children);
  return el;
}

function appendChildren(parent, items) {
  for (const item of items) {
    if (item === null || item === undefined || item === false) continue;
    if (Array.isArray(item)) {
      appendChildren(parent, item);
    } else if (item instanceof Node) {
      parent.appendChild(item);
    } else {
      parent.appendChild(document.createTextNode(String(item)));
    }
  }
}

/**
 * Safely renders text with highlighted English grammar phrases using <mark>.
 * @param {string} text
 * @param {string[]} highlights
 */
export function highlightText(text, highlights = []) {
  if (!highlights.length) return [text];

  const escaped = highlights
    .slice()
    .sort((a, b) => b.length - a.length)
    .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

  const regex = new RegExp(`(\\b(?:${escaped.join('|')})\\b)`, 'gi');
  const parts = text.split(regex);

  return parts.map(part => {
    if (!part) return '';
    const isMatch = highlights.some(hWord => hWord.toLowerCase() === part.toLowerCase());
    return isMatch ? h('mark', { class: 'grammar-mark' }, part) : part;
  });
}
