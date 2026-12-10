import { h } from '../../utils/dom.js';
import { Badge, Button, ProgressBar } from '../atoms/index.js';
import { teamData } from '../../data/team.data.js';
import { getUnlockedKeys } from '../../utils/store.js';

export function Header({ totalUnits = 5, onOpenCover }) {
  const progress = ProgressBar({ current: getUnlockedKeys().length, total: totalUnits });

  const root = h(
    'header',
    { class: 'mag-header' },
    h(
      'div',
      { class: 'mag-header__top' },
      h(
        'div',
        { class: 'mag-header__brand' },
        h('h1', {}, 'UNLOCKED'),
        h('p', { class: 'mag-header__slogan' }, teamData.slogan)
      ),
      Button({
        label: 'Magazine',
        icon: 'bookOpen',
        iconSize: 16,
        variant: 'ghost',
        size: 'sm',
        ariaLabel: 'Open full magazine cover and pages',
        onClick: onOpenCover
      })
    ),
    h(
      'div',
      { class: 'mag-header__badges' },
      Badge('Audio in English', 'dark', 'volume'),
      Badge('Units 5–9 · Top Notch', 'dark')
    ),
    progress
  );

  root.updateProgress = count => progress.update(count);
  return root;
}
