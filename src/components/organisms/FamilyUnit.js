import { h, highlightText } from '../../utils/dom.js';
import { Badge, Button } from '../atoms/index.js';
import { Card, SpeechBox, GrammarTip } from '../molecules/index.js';
import { familyData } from '../../data/family.data.js';
import { speak } from '../../utils/speech.js';

export function FamilyUnit({ setActiveAudio }) {
  let activeMember = familyData.members[0];

  const speechBox = SpeechBox({ onSpeakNotify: setActiveAudio, syncOnInit: true });
  const breakdownEl = h('div', { class: 'family-sections' });

  const avatarButtons = familyData.members.map(member =>
    h(
      'button',
      {
        type: 'button',
        class: 'avatar-btn',
        'aria-pressed': String(member.id === activeMember.id),
        onclick: () => selectMember(member)
      },
      h('span', { class: 'avatar-btn__emoji', 'aria-hidden': 'true' }, member.avatar),
      h('span', {}, member.chip.split(' ')[1])
    )
  );

  function selectMember(member) {
    activeMember = member;
    avatarButtons.forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', String(familyData.members[idx].id === member.id));
    });

    const fullStory = `${member.routine} ${member.chores} ${member.freeTime}`;
    speechBox.update({
      text: fullStory,
      highlights: member.highlights,
      meta: [
        Badge(`${member.avatar} ${member.name}`),
        Badge(member.role, 'lavender')
      ]
    });

    breakdownEl.replaceChildren(
      h(
        'div',
        { class: 'family-pill-row' },
        h('span', { class: 'family-pill-row__label' }, '⏰ Daily Routine'),
        h('p', {}, ...highlightText(member.routine, member.highlights))
      ),
      h(
        'div',
        { class: 'family-pill-row' },
        h('span', { class: 'family-pill-row__label' }, '🧹 Household Chores'),
        h('p', {}, ...highlightText(member.chores, member.highlights))
      ),
      h(
        'div',
        { class: 'family-pill-row' },
        h('span', { class: 'family-pill-row__label' }, '🎵 Free Time'),
        h('p', {}, ...highlightText(member.freeTime, member.highlights))
      )
    );
  }

  selectMember(activeMember);

  const explorerCard = Card({
    title: 'Meet My Family',
    subtitle: 'Tap a family member to see routines, chores & free time',
    children: [
      h('div', { class: 'family-avatars', role: 'group', 'aria-label': 'Family members' }, avatarButtons),
      speechBox,
      breakdownEl
    ]
  });

  const dinnerBanner = h(
    'div',
    { class: 'dinner-banner' },
    h('span', {}, `🍽️ ${familyData.dinnerBanner}`),
    Button({
      label: '🔊',
      variant: 'ghost',
      size: 'sm',
      ariaLabel: 'Listen to dinner sentence',
      onClick: () => {
        setActiveAudio(familyData.dinnerBanner);
        speak(familyData.dinnerBanner);
      }
    })
  );

  return [explorerCard, dinnerBanner, GrammarTip(familyData.grammarTip)];
}
