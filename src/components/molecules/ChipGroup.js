import { h } from '../../utils/dom.js';
import { Chip } from '../atoms/index.js';

/**
 * Group of selectable chips with optional label and color swatches.
 * @param {object} opts
 * @param {string} [opts.label]
 * @param {Array<string|{label:string, swatch?:string, border?:string}>} opts.options
 * @param {(item: any, index: number) => void} opts.onSelect
 * @param {number} [opts.initialIndex=0]
 */
export function ChipGroup({ label = '', options, onSelect, initialIndex = 0, className = '' }) {
  const buttons = options.map((opt, idx) => {
    const isObj = typeof opt === 'object' && opt !== null;
    return Chip({
      label: isObj ? opt.label : String(opt),
      swatch: isObj ? opt.hex || opt.swatch : null,
      swatchBorder: isObj ? opt.border : null,
      pressed: idx === initialIndex,
      onClick: () => select(idx)
    });
  });

  function select(index, emit = true) {
    buttons.forEach((btn, idx) => btn.setAttribute('aria-pressed', String(idx === index)));
    if (emit) onSelect(options[index], index);
  }

  const root = h(
    'div',
    { class: ['chip-group', className] },
    label ? h('span', { class: 'chip-group__label' }, label) : null,
    h('div', { class: 'chips' }, buttons)
  );

  root.select = select;
  select(initialIndex, true);
  return root;
}
