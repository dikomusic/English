import { h } from '../../utils/dom.js';
import { teamData } from '../../data/team.data.js';

export function Footer() {
  return h(
    'footer',
    { class: 'mag-footer' },
    h(
      'div',
      {},
      h('h3', {}, 'Editorial Team'),
      h('p', { class: 'mag-footer__sub' }, teamData.project)
    ),
    h(
      'div',
      { class: 'team-grid' },
      teamData.members.map(member =>
        h(
          'div',
          { class: 'team-card' },
          h('div', { class: 'team-card__avatar', 'aria-hidden': 'true' }, member.initials),
          h('span', { class: 'team-card__name' }, member.name),
          h('span', { class: 'team-card__role' }, member.role)
        )
      )
    ),
    h('p', { class: 'mag-footer__sub' }, `“${teamData.slogan}” — ${teamData.subtitle}`)
  );
}
