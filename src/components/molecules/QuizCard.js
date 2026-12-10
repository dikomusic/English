import { h } from '../../utils/dom.js';
import { Card } from './Card.js';
import { Badge, Icon } from '../atoms/index.js';
import { isKeyUnlocked, unlockKey } from '../../utils/store.js';

export function QuizCard({ unitId, question, options, answer, explanation }) {
  const unlockedInitially = isKeyUnlocked(unitId);
  const badgeEl = Badge(
    unlockedInitially ? 'Key Unlocked' : 'Unit Challenge',
    'accent',
    unlockedInitially ? 'key' : 'lock'
  );
  const feedbackEl = h('p', { class: 'quiz-feedback', 'aria-live': 'polite' });

  const optionBtns = options.map(opt => {
    const btn = h(
      'button',
      {
        type: 'button',
        class: ['chip', 'quiz-opt', unlockedInitially && opt === answer ? 'is-correct' : ''],
        onclick: () => handlePick(opt, btn)
      },
      opt
    );
    return btn;
  });

  if (unlockedInitially) {
    feedbackEl.replaceChildren(
      Icon('checkCircle', { size: 16 }),
      h('span', {}, `Already unlocked. ${explanation}`)
    );
    feedbackEl.className = 'quiz-feedback is-visible is-ok';
  }

  function handlePick(choice, clickedBtn) {
    optionBtns.forEach(b => b.classList.remove('is-correct', 'is-wrong'));

    if (choice === answer) {
      clickedBtn.classList.add('is-correct');
      badgeEl.replaceChildren(Icon('key', { size: 14 }), h('span', {}, 'Key Unlocked'));
      feedbackEl.replaceChildren(
        Icon('checkCircle', { size: 16 }),
        h('span', {}, `Correct! ${explanation}`)
      );
      feedbackEl.className = 'quiz-feedback is-visible is-ok';
      unlockKey(unitId);
    } else {
      clickedBtn.classList.add('is-wrong');
      feedbackEl.textContent = 'Not quite yet — read the article above and try again.';
      feedbackEl.className = 'quiz-feedback is-visible is-err';
    }
  }

  return Card({
    title: 'Unlock this Unit Key',
    subtitle: 'Test your English from this article',
    badge: badgeEl,
    className: 'quiz-card',
    children: [
      h('p', { class: 'quiz-card__question' }, question),
      h('div', { class: 'quiz-card__options' }, optionBtns),
      feedbackEl
    ]
  });
}
