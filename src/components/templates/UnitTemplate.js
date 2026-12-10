import { h } from '../../utils/dom.js';
import { Badge, Button } from '../atoms/index.js';
import { QuizCard, PageViewer } from '../molecules/index.js';
import { speak } from '../../utils/speech.js';

export function UnitTemplate({ unit, introText, contentNodes, onOpenPage, setActiveAudio }) {
  const hero = h(
    'article',
    { class: 'unit-hero' },
    h(
      'div',
      { class: 'unit-hero__media' },
      h('img', { src: unit.hero, alt: `${unit.number}: ${unit.title}` }),
      h(
        'div',
        { class: 'unit-hero__overlay' },
        h('div', {}, Badge(unit.number, 'dark', unit.icon)),
        h('h2', {}, unit.title),
        h('p', { class: 'unit-hero__sub' }, unit.subtitle)
      )
    ),
    h(
      'div',
      { class: 'unit-hero__intro' },
      h('p', {}, introText),
      Button({
        icon: 'volume',
        iconSize: 17,
        variant: 'secondary',
        size: 'sm',
        ariaLabel: `Listen to ${unit.title} introduction`,
        onClick: () => {
          setActiveAudio(introText);
          speak(introText);
        }
      })
    )
  );

  return h(
    'div',
    { class: 'animate-unit', style: { display: 'grid', gap: '16px' } },
    hero,
    ...contentNodes,
    QuizCard({
      unitId: unit.id,
      question: unit.quiz.question,
      options: unit.quiz.options,
      answer: unit.quiz.answer,
      explanation: unit.quiz.explanation
    }),
    PageViewer({ pages: unit.pages, onOpenPage })
  );
}
